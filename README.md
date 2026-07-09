# Figma Image Tracer

Figma에서 선택한 래스터 이미지 레이어를 SVG 벡터로 변환하는 로컬 개발용 플러그인입니다.

아이콘 시트, 흑백 라인 아이콘, 단색 실루엣 이미지를 대상으로 만들었습니다. Figma 캔버스에서 이미지를 선택하고, 원본 이미지 위에 빨간색 path 미리보기를 보면서 옵션을 조절한 뒤, 결과를 편집 가능한 벡터 레이어로 삽입할 수 있습니다.

## 주요 기능

- Figma에서 현재 선택한 이미지, 프레임, 그룹, 레이어를 trace합니다.
- 원본 이미지 위에 추출된 SVG path를 빨간색으로 오버레이해서 보여줍니다.
- `Black & white` 모드에서는 Potrace 기반 엔진으로 흑백 아이콘 외곽선을 더 부드럽게 추출합니다.
- `Black & white`를 끄면 `imagetracerjs` 기반 컬러 trace를 사용합니다.
- `Blur`, `Edge cleanup`, `Threshold`, `Smoothness`, `Curve optimisation` 값을 조절할 수 있습니다.
- 여러 아이콘이 한 이미지에 들어있는 경우 `Split grid`로 각각의 벡터로 분리할 수 있습니다.
- 최종 결과는 Figma의 `figma.createNodeFromSvg` API를 통해 캔버스에 삽입됩니다.

## Figma에서 사용하기

1. 의존성을 설치합니다.

```bash
npm install
```

2. 플러그인을 빌드합니다.

```bash
npm run build
```

3. Figma Desktop을 엽니다.
4. `Plugins` > `Development` > `Import plugin from manifest...`를 선택합니다.
5. 이 프로젝트의 `manifest.json`을 선택합니다.
6. Figma 캔버스에서 래스터 아이콘 이미지, 프레임, 그룹, 레이어를 선택합니다.
7. `Plugins` > `Development` > `Image Tracer`를 실행합니다.
8. 미리보기와 옵션을 조절한 뒤 `Insert vector(s)`를 누릅니다.

## 아이콘 시트 분리하기

한 이미지 안에 여러 아이콘이 격자로 들어있다면 `Split grid`를 켭니다.

예를 들어 4 x 4 아이콘 시트라면 다음처럼 설정합니다.

```txt
Columns: 4
Rows: 4
```

`Insert vector(s)`를 누르면 플러그인이 각 칸을 잘라서 별도로 trace하고, 원본 이미지 오른쪽에 같은 격자 배치로 벡터들을 삽입합니다.

## 추천 설정

검은 선으로 된 아이콘에는 아래 값부터 시작하는 것을 권장합니다.

```txt
Black & white: on
Blur: 1
Edge cleanup: 1-2
Threshold: 120-150
Ignore less than: 2-5
Smoothness: 6-8
Curve optimisation: 0.5-0.9
```

`Smoothness`를 올리면 곡선이 더 부드러워집니다. 다만 너무 올리면 작은 모서리, 홈, 꺾임 같은 디테일이 사라질 수 있습니다.

`Edge cleanup`은 흑백화된 픽셀 경계를 정리합니다. 값이 높을수록 거친 외곽선은 줄지만, 얇은 선이나 작은 디테일이 뭉개질 수 있습니다.

## 개발 명령어

```bash
npm run typecheck
npm run build
npm run watch
```

`npm run build`는 `src/code.ts`와 `src/ui.ts`를 번들링하고, Figma가 읽는 `dist/code.js`, `dist/ui.html`을 생성합니다.

## 프로젝트 구조

```txt
manifest.json       Figma 플러그인 매니페스트
src/code.ts         Figma plugin main thread 코드
src/ui.html         플러그인 UI HTML
src/ui.ts           Canvas 전처리, trace, preview, insert 메시지 처리
scripts/build.mjs   esbuild 번들링 및 ui.html 생성 스크립트
dist/               Figma가 실제로 로드하는 빌드 결과물
docs/               설계와 그래픽스 원리 문서
```

## 설계 문서

- [아키텍처와 그래픽스 원리](docs/architecture.md)

## 주의사항

- 매우 큰 프레임이나 이미지를 선택하면 PNG export와 trace 과정이 느려질 수 있습니다.
- `Split grid`는 아이콘들이 동일한 크기의 격자에 배치되어 있다는 가정을 사용합니다.
- Potrace는 흑백 실루엣과 라인 아이콘에 강합니다. 복잡한 컬러 이미지는 기대한 품질이 나오지 않을 수 있습니다.
