<div align="center">
  <h1>Figma Image Tracer</h1>
  <p>
    Figma에서 선택한 래스터 이미지 레이어를<br />
    편집 가능한 SVG 벡터로 변환하는 로컬 개발용 플러그인
  </p>
  <p>
    <img alt="Figma Plugin" src="https://img.shields.io/badge/Figma-Plugin-18A0FB?style=flat-square&logo=figma&logoColor=white" />
    <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-6.x-3178C6?style=flat-square&logo=typescript&logoColor=white" />
    <img alt="Potrace" src="https://img.shields.io/badge/Tracing-Potrace-111827?style=flat-square" />
    <img alt="License" src="https://img.shields.io/badge/License-ISC-green?style=flat-square" />
  </p>
</div>

> 아이콘 시트, 흑백 라인 아이콘, 단색 실루엣 이미지를 대상으로 만들었습니다.<br />
> Figma 캔버스에서 이미지를 선택하고, 원본 이미지 위에 빨간색 path 미리보기를 보면서 옵션을 조절한 뒤, 결과를 벡터 레이어로 삽입할 수 있습니다.

<p align="center">
  <a href="./docs/diagrams/tracing-pipeline.html">
    <img
      src="./docs/diagrams/tracing-pipeline.svg"
      alt="Figma Image Tracer architecture diagram showing selected layer export, canvas preprocessing, tracing engines, preview overlay, and vector insertion"
      width="100%"
    />
  </a>
  <br />
  <sub>선택한 Figma 레이어를 PNG로 정규화하고, Canvas 전처리와 tracing engine을 거쳐 SVG 벡터로 삽입하는 흐름</sub>
</p>

## 주요 기능

| 기능 | 설명 |
| --- | --- |
| 선택 레이어 trace | Figma에서 현재 선택한 이미지, 프레임, 그룹, 레이어를 trace합니다. |
| Overlay preview | 원본 이미지 위에 추출된 SVG path를 빨간색으로 오버레이합니다. |
| Potrace 기반 흑백 trace | `Black & white` 모드에서 흑백 아이콘 외곽선을 더 부드럽게 추출합니다. |
| 컬러 trace fallback | `Black & white`를 끄면 `imagetracerjs` 기반 컬러 trace를 사용합니다. |
| 전처리 옵션 | `Blur`, `Edge cleanup`, `Threshold`, `Smoothness`, `Curve optimisation` 값을 조절합니다. |
| Split grid | 여러 아이콘이 한 이미지에 들어있는 경우 각각의 벡터로 분리합니다. |
| Figma vector insert | `figma.createNodeFromSvg` API로 결과를 캔버스에 삽입합니다. |

## Figma에서 사용하기

### 1. 설치와 빌드

```bash
npm install
npm run build
```

### 2. Figma에 플러그인 등록

1. Figma Desktop을 엽니다.
2. `Plugins` > `Development` > `Import plugin from manifest...`를 선택합니다.
3. 이 프로젝트의 `manifest.json`을 선택합니다.

### 3. 이미지 trace

1. Figma 캔버스에서 래스터 아이콘 이미지, 프레임, 그룹, 레이어를 선택합니다.
2. `Plugins` > `Development` > `Image Tracer`를 실행합니다.
3. 미리보기와 옵션을 조절합니다.
4. `Insert vector(s)`를 눌러 벡터를 삽입합니다.

## 아이콘 시트 분리하기

한 이미지 안에 여러 아이콘이 격자로 들어있다면 `Split grid`를 켭니다.

예를 들어 4 x 4 아이콘 시트라면 다음처럼 설정합니다.

```txt
Columns: 4
Rows: 4
```

`Insert vector(s)`를 누르면 각 칸을 잘라서 별도로 trace하고, 원본 이미지 오른쪽에 같은 격자 배치로 벡터들을 삽입합니다.

## 추천 설정

검은 선으로 된 아이콘에는 아래 값부터 시작하는 것을 권장합니다.

| 옵션 | 추천값 | 의미 |
| --- | --- | --- |
| `Black & white` | `on` | Potrace 기반 흑백 trace 사용 |
| `Blur` | `1` | 픽셀 경계의 작은 요철 완화 |
| `Edge cleanup` | `1-2` | 흑백화된 경계 정리 |
| `Threshold` | `120-150` | 선과 배경을 나누는 밝기 기준 |
| `Ignore less than` | `2-5` | 작은 노이즈 path 제거 |
| `Smoothness` | `6-8` | 곡선 근사 강도 |
| `Curve optimisation` | `0.5-0.9` | path 단순화와 곡선 최적화 |

`Smoothness`를 올리면 곡선이 더 부드러워집니다. 다만 너무 올리면 작은 모서리, 홈, 꺾임 같은 디테일이 사라질 수 있습니다.

`Edge cleanup`은 흑백화된 픽셀 경계를 정리합니다. 값이 높을수록 거친 외곽선은 줄지만, 얇은 선이나 작은 디테일이 뭉개질 수 있습니다.

## 개발 명령어

| 목적 | 명령 |
| --- | --- |
| 타입 검사 | `npm run typecheck` |
| 플러그인 빌드 | `npm run build` |
| 개발 watch | `npm run watch` |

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

## 문서

| 문서 | 설명 |
| --- | --- |
| [아키텍처와 그래픽스 원리](docs/architecture.md) | Figma main/UI thread 구조, Canvas 전처리, Potrace 원리, 성능 고려사항 |
| [Tracing pipeline diagram](docs/diagrams/tracing-pipeline.html) | README 상단에 표시되는 플러그인 데이터 흐름 다이어그램 |

## 주의사항

- 매우 큰 프레임이나 이미지를 선택하면 PNG export와 trace 과정이 느려질 수 있습니다.
- `Split grid`는 아이콘들이 동일한 크기의 격자에 배치되어 있다는 가정을 사용합니다.
- Potrace는 흑백 실루엣과 라인 아이콘에 강합니다. 복잡한 컬러 이미지는 기대한 품질이 나오지 않을 수 있습니다.
