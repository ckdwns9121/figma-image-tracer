# 아키텍처와 그래픽스 원리

이 문서는 Figma Image Tracer가 어떤 구조로 동작하는지, 그리고 이미지가 SVG path로 변환되는 그래픽스 원리를 설명합니다.

## 전체 구조

플러그인은 크게 두 영역으로 나뉩니다.

```txt
Figma main thread
  src/code.ts
  - Figma 선택 레이어 읽기
  - 선택 레이어를 PNG로 export
  - UI로 이미지 bytes 전달
  - UI가 만든 SVG를 Figma 벡터 노드로 삽입

Plugin UI thread
  src/ui.html
  src/ui.ts
  - Canvas로 이미지 디코딩
  - blur, threshold, edge cleanup 전처리
  - Potrace 또는 imagetracerjs로 SVG path 생성
  - 원본 이미지 위에 path preview 렌더링
  - insert 요청을 main thread로 전달
```

Figma 플러그인에서는 DOM과 Figma API를 같은 곳에서 자유롭게 쓸 수 없습니다. 그래서 역할을 분리합니다.

- `src/code.ts`: Figma API를 직접 호출할 수 있는 main thread
- `src/ui.ts`: 브라우저 DOM, Canvas, 이미지 처리 코드를 실행하는 UI thread

두 영역은 `postMessage`로 통신합니다.

## 데이터 흐름

기본 trace 흐름은 다음과 같습니다.

```txt
1. 사용자가 Figma 캔버스에서 이미지 레이어 선택
2. UI가 main thread에 선택 레이어 요청
3. main thread가 selectedNode.exportAsync({ format: "PNG" }) 실행
4. PNG bytes를 UI thread로 전달
5. UI thread가 createImageBitmap으로 이미지 디코딩
6. Canvas에 이미지를 그림
7. Canvas pixel data를 ImageData로 읽음
8. 전처리 수행
9. tracing engine이 SVG path 생성
10. UI에 path overlay preview 표시
11. 사용자가 Insert vector(s) 클릭
12. UI가 SVG 문자열을 main thread로 전달
13. main thread가 figma.createNodeFromSvg(svg)로 벡터 삽입
```

## 왜 PNG로 export하나

Figma 내부의 이미지 fill, group, frame, imported image는 서로 구조가 다를 수 있습니다. 하지만 `exportAsync({ format: "PNG" })`를 사용하면 선택한 레이어를 하나의 래스터 이미지로 정규화할 수 있습니다.

이 방식의 장점:

- 이미지 레이어뿐 아니라 frame/group도 처리할 수 있습니다.
- Figma 내부 fill 구조를 직접 분석하지 않아도 됩니다.
- Canvas에서 동일한 방식으로 픽셀을 읽을 수 있습니다.

단점:

- 큰 레이어를 export하면 느릴 수 있습니다.
- 원본이 이미 SVG여도 한 번 bitmap으로 변환된 뒤 다시 vector화됩니다.
- 너무 낮은 해상도로 export하면 trace 품질이 떨어집니다.

현재 구현은 더 좋은 trace 품질을 위해 4x scale로 PNG를 export합니다.

## Raster와 Vector의 차이

래스터 이미지는 픽셀 격자입니다.

```txt
검은 픽셀, 흰 픽셀, 회색 픽셀 ...
```

확대하면 픽셀 계단이 보입니다.

벡터 이미지는 수학적 path입니다.

```svg
<path d="M 10 10 C 20 5, 30 5, 40 10 ..." />
```

확대해도 path를 다시 렌더링하므로 더 선명하게 보입니다.

Image tracing은 픽셀 격자에서 의미 있는 경계를 찾아 SVG path로 근사하는 작업입니다.

## 전처리 단계

trace 품질은 알고리즘만으로 결정되지 않습니다. 입력 픽셀이 얼마나 깨끗한지가 매우 중요합니다.

### Blur

`Blur`는 픽셀 경계의 작은 요철을 흐리게 만듭니다.

장점:

- 계단진 외곽선이 덜 튑니다.
- 스캔 이미지나 저해상도 이미지의 작은 노이즈가 줄어듭니다.

단점:

- 너무 높이면 얇은 선이 뭉개집니다.
- 작은 홈이나 모서리 디테일이 사라질 수 있습니다.

### Threshold

`Threshold`는 픽셀을 검정 또는 배경으로 나누는 기준입니다.

```txt
luminance < threshold  => ink
luminance >= threshold => background
```

luminance는 RGB를 사람 눈의 밝기 인식에 맞게 합친 값입니다.

```txt
luminance = 0.299 * R + 0.587 * G + 0.114 * B
```

Threshold가 낮으면 진짜 어두운 부분만 선으로 잡힙니다. Threshold가 높으면 회색 영역도 선으로 잡힙니다.

### Invert

`Invert image`는 밝은 부분을 선으로, 어두운 부분을 배경으로 볼 때 사용합니다.

예:

- 검정 선 + 흰 배경: invert off
- 흰 선 + 검정 배경: invert on

### Edge cleanup

`Edge cleanup`은 threshold 이후의 흑백 픽셀 마스크를 정리합니다.

현재 구현은 각 픽셀 주변 3 x 3 영역을 보고, 주변에 ink 픽셀이 충분히 많으면 ink로 유지합니다.

```txt
주변 9칸 중 ink가 5개 이상 => ink
그보다 적으면 background
```

이 과정은 작은 튀는 점과 울퉁불퉁한 경계를 줄이는 데 도움이 됩니다.

단점은 얇은 선이나 작은 디테일도 같이 사라질 수 있다는 점입니다.

## Potrace 기반 흑백 trace

`Black & white` 모드에서는 Potrace 계열 알고리즘을 사용합니다.

Potrace는 흑백 bitmap을 SVG path로 바꾸는 데 특화된 알고리즘입니다.

대략적인 과정:

```txt
1. 흑백 bitmap에서 검은 영역을 찾음
2. 검은 영역의 외곽선을 따라감
3. 외곽선 점들을 polygon으로 구성
4. polygon을 직선과 Bezier curve로 근사
5. 작은 노이즈 path 제거
6. SVG path 생성
```

이 방식은 검정 라인 아이콘, 로고, 도장, 사인처럼 단색 경계가 중요한 이미지에 적합합니다.

### Smoothness

UI의 `Smoothness`는 Potrace의 `alphamax` 옵션에 연결됩니다.

값을 올리면 곡선으로 더 부드럽게 근사합니다.

효과:

- 외곽선이 덜 각져 보입니다.
- 픽셀 계단이 줄어듭니다.

주의:

- 너무 높이면 박스 모서리 같은 각진 형태가 둥글게 무너질 수 있습니다.

### Curve optimisation

`Curve optimisation`은 Potrace의 curve optimization tolerance에 연결됩니다.

값을 올리면 path를 더 단순하게 만들고, 작은 요철을 무시하려고 합니다.

효과:

- path point 수가 줄어듭니다.
- 선이 더 매끄럽게 보일 수 있습니다.

주의:

- 너무 높이면 원본과 다른 형태가 됩니다.

### Ignore less than

`Ignore less than`은 작은 면적의 path를 제거하는 옵션입니다.

효과:

- 먼지, 작은 점, 불필요한 노이즈 제거

주의:

- 작은 아이콘 디테일도 같이 사라질 수 있습니다.

## imagetracerjs 기반 컬러 trace

`Black & white`를 끄면 `imagetracerjs`를 사용합니다.

Potrace는 흑백 bitmap에 강하지만, 여러 색상을 각각의 영역으로 나누는 데는 적합하지 않습니다. 반대로 `imagetracerjs`는 색상 수를 줄이고 색상 덩어리별로 path를 만드는 방식에 가깝습니다.

적합한 경우:

- 단색이 아닌 아이콘
- 포스터라이즈된 이미지
- 여러 색상 영역을 SVG로 나누고 싶은 경우

한계:

- 검정 선 아이콘에서는 픽셀 계단을 더 정직하게 따라갈 수 있습니다.
- Potrace보다 선화 외곽선이 덜 매끄러울 수 있습니다.

## Split grid 구조

아이콘 시트는 여러 아이콘이 하나의 이미지 안에 들어있는 형태입니다.

```txt
[icon][icon][icon][icon]
[icon][icon][icon][icon]
[icon][icon][icon][icon]
[icon][icon][icon][icon]
```

`Split grid`를 켜면 전체 이미지를 `Columns x Rows` 개수로 나눕니다.

예:

```txt
Columns = 4
Rows = 4
=> 16개 cell
```

각 cell마다 다음 과정을 반복합니다.

```txt
1. 전체 ImageData에서 cell 영역 crop
2. crop된 ImageData를 Potrace로 trace
3. cell 크기에 맞는 SVG 생성
4. 원본 오른쪽에 같은 grid 위치로 삽입
```

현재 방식은 균등한 격자를 가정합니다. 아이콘 간격이 불규칙하거나 아이콘 크기가 제각각이면 자동 분리는 정확하지 않을 수 있습니다.

## Figma 삽입 방식

UI에서 만든 SVG 문자열은 main thread로 전달됩니다.

main thread는 다음 API를 사용합니다.

```ts
figma.createNodeFromSvg(svg)
```

Figma는 SVG를 가져올 때 보통 Frame 안에 벡터 child를 생성합니다. 이 프로젝트는 결과가 레이어 패널에서 더 자연스럽게 보이도록, child가 하나인 경우에는 임시 Frame을 벗기고 내부 Vector만 페이지에 남깁니다.

```txt
createNodeFromSvg 결과
Frame
  Vector

정리 후
Vector
```

## 성능 고려사항

이미지 trace는 CPU와 메모리를 많이 사용합니다.

비용이 큰 작업:

- 큰 Figma 레이어를 PNG로 export
- 4x scale 이미지 디코딩
- Canvas 전체 픽셀을 `getImageData`로 읽기
- threshold/cleanup 루프
- Potrace path 계산
- Split grid 사용 시 각 cell마다 반복 trace

향후 개선할 수 있는 부분:

- 선택 레이어 크기에 따라 export scale 자동 조정
- preview용 저해상도 trace와 insert용 고해상도 trace 분리
- slider input debounce 적용
- Web Worker로 trace 작업 분리
- grid cell이 빈 칸이면 trace 생략

## 현재 한계

- 큰 이미지에서는 UI가 멈출 수 있습니다.
- `Split grid`는 균등 격자에만 잘 맞습니다.
- 컬러 trace 품질은 흑백 Potrace 모드보다 일관성이 낮습니다.
- trace 결과는 원본 디자인을 재구성하는 것이 아니라 픽셀 경계를 근사한 것입니다.
- 완벽한 아이콘 리디자인 도구가 아니라, bitmap을 editable vector로 옮기는 도구에 가깝습니다.
