import ImageTracer from "imagetracerjs";
import { getSVG, imageDataToBitmap, traceBitmap } from "@cadit-app/potrace-ts";

type ImageTracerOptions = {
  ltres: number;
  qtres: number;
  pathomit: number;
  numberofcolors: number;
  colorquantcycles: number;
  scale: number;
  strokewidth: number;
  blurradius: number;
  blurdelta: number;
  colorsampling: number;
  pal?: Array<{ r: number; g: number; b: number; a: number }>;
};

type PluginMessage =
  | {
      type: "selected-image";
      name: string;
      bytes: Uint8Array;
      width: number;
      height: number;
    }
  | {
      type: "selection-error";
      message: string;
    }
  | {
      type: "selection-changed";
      name: string;
      count: number;
    };

function requireElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) {
    throw new Error(`Missing required UI element: ${selector}`);
  }

  return element;
}

const selectionName = requireElement<HTMLElement>("#selection-name");
const statusText = requireElement<HTMLElement>("#status");
const loadButton = requireElement<HTMLButtonElement>("#load-button");
const sourceCanvas = requireElement<HTMLCanvasElement>("#source-canvas");
const previewWrap = requireElement<HTMLElement>("#preview-wrap");
const svgPreview = requireElement<HTMLDivElement>("#svg-preview");
const resetButton = requireElement<HTMLButtonElement>("#reset-button");
const traceButton = requireElement<HTMLButtonElement>("#trace-button");
const insertButton = requireElement<HTMLButtonElement>("#insert-button");
const showPathInput = requireElement<HTMLInputElement>("#show-path");
const showPointsInput = requireElement<HTMLInputElement>("#show-points");
const fadeImageInput = requireElement<HTMLInputElement>("#fade-image");
const invertImageInput = requireElement<HTMLInputElement>("#invert-image");
const blurInput = requireElement<HTMLInputElement>("#blur");
const cleanupInput = requireElement<HTMLInputElement>("#cleanup");
const thresholdInput = requireElement<HTMLInputElement>("#threshold");
const ignoreInput = requireElement<HTMLInputElement>("#ignore");
const smoothnessInput = requireElement<HTMLInputElement>("#smoothness");
const curveInput = requireElement<HTMLInputElement>("#curve");
const monochromeInput = requireElement<HTMLInputElement>("#monochrome");
const splitGridInput = requireElement<HTMLInputElement>("#split-grid");
const gridColsInput = requireElement<HTMLInputElement>("#grid-cols");
const gridRowsInput = requireElement<HTMLInputElement>("#grid-rows");

let loadedLayerName = "Traced icon";
let currentSvg = "";
let hasImage = false;
let sourceBitmap: ImageBitmap | null = null;
let selectedLayerWidth = 0;
let selectedLayerHeight = 0;

const css = `
  :root {
    color-scheme: light dark;
    font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    background: var(--figma-color-bg);
    color: var(--figma-color-text);
  }

  * { box-sizing: border-box; }
  body { margin: 0; }

  .shell {
    display: grid;
    grid-template-columns: 272px minmax(0, 1fr);
    grid-template-rows: auto auto 1fr auto;
    grid-template-areas:
      "header preview"
      "selection preview"
      "controls preview"
      "controls footer";
    gap: 16px;
    min-height: 100vh;
    padding: 18px;
  }

  header { grid-area: header; }
  .selection-panel { grid-area: selection; }
  .controls { grid-area: controls; }
  .preview-wrap { grid-area: preview; }
  footer { grid-area: footer; }

  header h1 {
    margin: 0 0 6px;
    font-size: 18px;
    line-height: 24px;
    letter-spacing: 0;
  }

  header p,
  #status {
    margin: 0;
    color: var(--figma-color-text-secondary);
    font-size: 12px;
    line-height: 18px;
  }

  .selection-panel {
    display: grid;
    gap: 8px;
    padding: 12px;
    border: 1px solid var(--figma-color-border);
    border-radius: 8px;
    background: var(--figma-color-bg-secondary);
  }

  .selection-panel strong {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 13px;
    line-height: 18px;
  }

  .preview-wrap {
    border: 1px solid var(--figma-color-border);
    border-radius: 8px;
    overflow: hidden;
    align-self: stretch;
  }

  .preview-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 8px 10px;
    border-bottom: 1px solid var(--figma-color-border);
  }

  .label {
    color: var(--figma-color-text-secondary);
    font-size: 11px;
    background: var(--figma-color-bg);
    width: fit-content;
    padding: 2px 5px;
    border-radius: 4px;
  }

  .overlay-preview {
    position: relative;
    display: grid;
    place-items: center;
    min-height: 420px;
    padding: 12px;
    background:
      linear-gradient(45deg, var(--figma-color-bg-secondary) 25%, transparent 25%),
      linear-gradient(-45deg, var(--figma-color-bg-secondary) 25%, transparent 25%),
      linear-gradient(45deg, transparent 75%, var(--figma-color-bg-secondary) 75%),
      linear-gradient(-45deg, transparent 75%, var(--figma-color-bg-secondary) 75%);
    background-size: 16px 16px;
    background-position: 0 0, 0 8px, 8px -8px, -8px 0;
  }

  canvas {
    display: block;
    width: 100%;
    height: 420px;
    object-fit: contain;
  }

  .svg-preview {
    position: absolute;
    inset: 12px;
    display: grid;
    place-items: center;
    pointer-events: none;
  }

  .svg-preview svg {
    display: block;
    width: 100%;
    height: 420px;
    overflow: visible;
  }

  .svg-preview path {
    fill: none !important;
    stroke: #ff1f1f !important;
    stroke-width: 1.6 !important;
    vector-effect: non-scaling-stroke;
  }

  .trace-point {
    fill: #315cff;
    stroke: #ffffff;
    stroke-width: 0.8;
    vector-effect: non-scaling-stroke;
  }

  .controls {
    display: grid;
    gap: 12px;
  }

  .controls label {
    display: grid;
    gap: 6px;
    color: var(--figma-color-text-secondary);
    font-size: 12px;
  }

  input[type="range"] {
    width: 100%;
    accent-color: var(--figma-color-bg-brand);
  }

  input[type="number"] {
    width: 100%;
    height: 30px;
    border: 1px solid var(--figma-color-border);
    border-radius: 6px;
    color: var(--figma-color-text);
    background: var(--figma-color-bg);
    padding: 0 8px;
    font: inherit;
    font-size: 12px;
  }

  .grid-controls {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .checkbox {
    display: flex !important;
    grid-template-columns: none;
    flex-direction: row;
    align-items: center;
    color: var(--figma-color-text);
  }

  .checkbox input {
    margin: 0;
  }

  footer {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  button {
    height: 34px;
    border: 1px solid var(--figma-color-border);
    border-radius: 6px;
    color: var(--figma-color-text);
    background: var(--figma-color-bg);
    font: inherit;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }

  button:disabled {
    color: var(--figma-color-text-disabled);
    cursor: default;
  }

  #reset-button {
    height: auto;
    border: 0;
    color: var(--figma-color-text-brand);
    background: transparent;
    padding: 0;
  }

  #load-button,
  #insert-button:not(:disabled) {
    color: var(--figma-color-text-onbrand);
    border-color: var(--figma-color-bg-brand);
    background: var(--figma-color-bg-brand);
  }

  @media (max-width: 560px) {
    .shell {
      display: flex;
      flex-direction: column;
    }

    .overlay-preview {
      min-height: 240px;
    }

    canvas,
    .svg-preview svg {
      height: 240px;
    }
  }
`;

document.head.appendChild(Object.assign(document.createElement("style"), { textContent: css }));

function getOptions(): ImageTracerOptions {
  const smoothness = Number(smoothnessInput.value);
  const curve = Number(curveInput.value);
  const monochrome = monochromeInput.checked;

  return {
    ltres: Math.max(0.1, smoothness / 10),
    qtres: Math.max(0.1, curve),
    pathomit: Number(ignoreInput.value),
    numberofcolors: monochrome ? 2 : 8,
    colorquantcycles: 3,
    scale: 1,
    strokewidth: 0,
    blurradius: 0,
    blurdelta: 20,
    colorsampling: 2,
    pal: monochrome
      ? [
          { r: 0, g: 0, b: 0, a: 255 },
          { r: 255, g: 255, b: 255, a: 0 },
        ]
      : undefined,
  };
}

function setStatus(message: string): void {
  statusText.textContent = message;
}

function requestSelectedLayer(): void {
  loadButton.disabled = true;
  setStatus("Loading selected layer...");
  parent.postMessage({ pluginMessage: { type: "request-selected-image" } }, "*");
}

async function loadSelectedImage(message: Extract<PluginMessage, { type: "selected-image" }>): Promise<void> {
  loadedLayerName = `${message.name} vector`;
  selectedLayerWidth = message.width;
  selectedLayerHeight = message.height;

  const bytes = message.bytes.slice();
  const blob = new Blob([bytes], { type: "image/png" });
  sourceBitmap = await createImageBitmap(blob);
  const maxSide = 2048;
  const scale = Math.min(1, maxSide / Math.max(sourceBitmap.width, sourceBitmap.height));

  sourceCanvas.width = Math.max(1, Math.round(sourceBitmap.width * scale));
  sourceCanvas.height = Math.max(1, Math.round(sourceBitmap.height * scale));

  previewWrap.hidden = false;
  hasImage = true;
  currentSvg = "";
  svgPreview.innerHTML = "";
  traceButton.disabled = false;
  insertButton.disabled = true;
  loadButton.disabled = false;
  setStatus(`Loaded ${Math.round(message.width)} x ${Math.round(message.height)} layer.`);
  traceCurrentImage();
}

function drawSourceForTrace(): ImageData {
  if (!sourceBitmap) {
    throw new Error("No selected layer loaded.");
  }

  const context = sourceCanvas.getContext("2d", { willReadFrequently: true });
  if (!context) {
    throw new Error("Could not read selected layer pixels.");
  }

  context.save();
  context.clearRect(0, 0, sourceCanvas.width, sourceCanvas.height);
  context.filter = Number(blurInput.value) > 0 ? `blur(${blurInput.value}px)` : "none";
  context.drawImage(sourceBitmap, 0, 0, sourceCanvas.width, sourceCanvas.height);
  context.restore();

  const imageData = context.getImageData(0, 0, sourceCanvas.width, sourceCanvas.height);
  const threshold = Number(thresholdInput.value);
  const invert = invertImageInput.checked;

  if (monochromeInput.checked || invert) {
    for (let index = 0; index < imageData.data.length; index += 4) {
      const red = imageData.data[index];
      const green = imageData.data[index + 1];
      const blue = imageData.data[index + 2];
      const alpha = imageData.data[index + 3];
      const luminance = 0.299 * red + 0.587 * green + 0.114 * blue;
      const isInk = invert ? luminance > threshold : luminance < threshold;
      imageData.data[index] = isInk ? 0 : 255;
      imageData.data[index + 1] = isInk ? 0 : 255;
      imageData.data[index + 2] = isInk ? 0 : 255;
      imageData.data[index + 3] = isInk ? alpha : 0;
    }

    cleanBinaryImageData(imageData, Number(cleanupInput.value));
    context.putImageData(imageData, 0, 0);
  }

  sourceCanvas.style.opacity = fadeImageInput.checked ? "0.28" : "1";
  return imageData;
}

function cleanBinaryImageData(imageData: ImageData, iterations: number): void {
  const width = imageData.width;
  const height = imageData.height;
  const pixelCount = width * height;
  let mask = new Uint8Array(pixelCount);

  for (let pixel = 0; pixel < pixelCount; pixel += 1) {
    const offset = pixel * 4;
    mask[pixel] = imageData.data[offset + 3] > 0 && imageData.data[offset] < 128 ? 1 : 0;
  }

  for (let pass = 0; pass < iterations; pass += 1) {
    const next = new Uint8Array(pixelCount);

    for (let y = 0; y < height; y += 1) {
      for (let x = 0; x < width; x += 1) {
        let inkNeighbors = 0;

        for (let ny = -1; ny <= 1; ny += 1) {
          for (let nx = -1; nx <= 1; nx += 1) {
            const px = x + nx;
            const py = y + ny;
            if (px < 0 || px >= width || py < 0 || py >= height) {
              continue;
            }

            inkNeighbors += mask[py * width + px];
          }
        }

        next[y * width + x] = inkNeighbors >= 5 ? 1 : 0;
      }
    }

    mask = next;
  }

  for (let pixel = 0; pixel < pixelCount; pixel += 1) {
    const offset = pixel * 4;
    const ink = mask[pixel] === 1;
    imageData.data[offset] = ink ? 0 : 255;
    imageData.data[offset + 1] = ink ? 0 : 255;
    imageData.data[offset + 2] = ink ? 0 : 255;
    imageData.data[offset + 3] = ink ? 255 : 0;
  }
}

function extractPoints(svg: string): string {
  if (!showPointsInput.checked) {
    return "";
  }

  const points: string[] = [];
  const pathRegex = /<path[^>]* d="([^"]+)"/g;
  let match: RegExpExecArray | null;

  while ((match = pathRegex.exec(svg))) {
    const numbers = match[1].match(/-?\d*\.?\d+(?:e[-+]?\d+)?/gi)?.map(Number) ?? [];
    for (let index = 0; index < numbers.length - 1; index += 2) {
      points.push(`<circle class="trace-point" cx="${numbers[index]}" cy="${numbers[index + 1]}" r="1.7" />`);
    }
  }

  return points.join("");
}

function renderOverlay(svg: string): void {
  if (!showPathInput.checked && !showPointsInput.checked) {
    svgPreview.innerHTML = "";
    return;
  }

  const parser = new DOMParser();
  const documentSvg = parser.parseFromString(svg, "image/svg+xml").documentElement;
  const viewBox =
    documentSvg.getAttribute("viewBox") ??
    `0 0 ${documentSvg.getAttribute("width") ?? sourceCanvas.width} ${documentSvg.getAttribute("height") ?? sourceCanvas.height}`;
  const points = extractPoints(svg);
  const pathMarkup = showPathInput.checked ? svg.replace(/<svg[^>]*>|<\/svg>/g, "") : "";

  svgPreview.innerHTML = `<svg viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${pathMarkup}${points}</svg>`;
}

function buildPotraceSvg(imageData: ImageData, mode: "preview" | "insert"): string {
  return buildPotraceSvgFromImageData(
    imageData,
    mode === "insert" ? Math.max(1, selectedLayerWidth) : sourceCanvas.width,
    mode === "insert" ? Math.max(1, selectedLayerHeight) : sourceCanvas.height,
  );
}

function buildPotraceSvgFromImageData(imageData: ImageData, width: number, height: number): string {
  const threshold = Number(thresholdInput.value);
  const bitmap = imageDataToBitmap(imageData, threshold, !invertImageInput.checked);
  const paths = traceBitmap(bitmap, {
    turnpolicy: "minority",
    turdsize: Number(ignoreInput.value),
    optcurve: true,
    alphamax: Number(smoothnessInput.value) / 10,
    opttolerance: Number(curveInput.value),
  });
  const tracedSvg = getSVG(paths, 1, "fill");
  const path = tracedSvg.match(/<path[^>]* d="([^"]+)"/)?.[1] ?? "";

  return `<svg width="${width}" height="${height}" viewBox="0 0 ${imageData.width} ${imageData.height}" xmlns="http://www.w3.org/2000/svg"><path d="${path}" fill="black" fill-rule="evenodd"/></svg>`;
}

function traceCurrentImage(): void {
  if (!hasImage) {
    return;
  }

  const imageData = drawSourceForTrace();
  if (monochromeInput.checked) {
    const previewSvg = buildPotraceSvg(imageData, "preview");
    currentSvg = buildPotraceSvg(imageData, "insert");
    renderOverlay(previewSvg);
  } else {
    currentSvg = ImageTracer.imagedataToSVG(imageData, getOptions());
    renderOverlay(currentSvg);
  }
  insertButton.disabled = false;
  setStatus("Trace ready.");
}

function insertSvg(): void {
  if (!currentSvg) {
    return;
  }

  if (splitGridInput.checked && monochromeInput.checked) {
    const splitSvgs = buildSplitGridSvgs();
    parent.postMessage(
      {
        pluginMessage: {
          type: "insert-svgs",
          svgs: splitSvgs,
        },
      },
      "*",
    );
    return;
  }

  parent.postMessage(
    {
      pluginMessage: {
        type: "insert-svg",
        svg: currentSvg,
        name: loadedLayerName,
      },
    },
    "*",
  );
}

function buildSplitGridSvgs(): Array<{ svg: string; name: string; x: number; y: number }> {
  const cols = clampInteger(Number(gridColsInput.value), 1, 12);
  const rows = clampInteger(Number(gridRowsInput.value), 1, 12);
  const imageData = drawSourceForTrace();
  const cellWidth = Math.floor(imageData.width / cols);
  const cellHeight = Math.floor(imageData.height / rows);
  const layerCellWidth = Math.max(1, selectedLayerWidth / cols);
  const layerCellHeight = Math.max(1, selectedLayerHeight / rows);
  const svgs: Array<{ svg: string; name: string; x: number; y: number }> = [];

  for (let row = 0; row < rows; row += 1) {
    for (let col = 0; col < cols; col += 1) {
      const x = col * cellWidth;
      const y = row * cellHeight;
      const width = col === cols - 1 ? imageData.width - x : cellWidth;
      const height = row === rows - 1 ? imageData.height - y : cellHeight;
      const crop = cropImageData(imageData, x, y, width, height);

      svgs.push({
        svg: buildPotraceSvgFromImageData(crop, layerCellWidth, layerCellHeight),
        name: `${loadedLayerName} ${row + 1}-${col + 1}`,
        x: col * layerCellWidth,
        y: row * layerCellHeight,
      });
    }
  }

  return svgs;
}

function cropImageData(imageData: ImageData, x: number, y: number, width: number, height: number): ImageData {
  const crop = new ImageData(width, height);

  for (let row = 0; row < height; row += 1) {
    const sourceStart = ((y + row) * imageData.width + x) * 4;
    const sourceEnd = sourceStart + width * 4;
    const targetStart = row * width * 4;
    crop.data.set(imageData.data.slice(sourceStart, sourceEnd), targetStart);
  }

  return crop;
}

function clampInteger(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) {
    return min;
  }

  return Math.max(min, Math.min(max, Math.round(value)));
}

window.onmessage = (event: MessageEvent<{ pluginMessage?: PluginMessage }>) => {
  const message = event.data.pluginMessage;
  if (!message) {
    return;
  }

  if (message.type === "selection-changed") {
    selectionName.textContent =
      message.count === 0 ? "No layer selected" : message.count === 1 ? message.name : `${message.count} layers selected`;
    return;
  }

  if (message.type === "selection-error") {
    loadButton.disabled = false;
    setStatus(message.message);
    return;
  }

  loadSelectedImage(message).catch((error) => {
    loadButton.disabled = false;
    const reason = error instanceof Error ? error.message : "Selected layer load failed.";
    setStatus(reason);
  });
};

loadButton.addEventListener("click", requestSelectedLayer);
resetButton.addEventListener("click", () => {
  showPathInput.checked = true;
  showPointsInput.checked = false;
  fadeImageInput.checked = false;
  invertImageInput.checked = false;
  blurInput.value = "1";
  cleanupInput.value = "1";
  thresholdInput.value = "128";
  ignoreInput.value = "2";
  smoothnessInput.value = "6";
  curveInput.value = "0.6";
  monochromeInput.checked = true;
  splitGridInput.checked = false;
  gridColsInput.value = "4";
  gridRowsInput.value = "4";
  if (hasImage) {
    traceCurrentImage();
  }
});
traceButton.addEventListener("click", traceCurrentImage);
insertButton.addEventListener("click", insertSvg);

for (const input of [
  showPathInput,
  showPointsInput,
  fadeImageInput,
  invertImageInput,
  blurInput,
  cleanupInput,
  thresholdInput,
  ignoreInput,
  smoothnessInput,
  curveInput,
  monochromeInput,
  splitGridInput,
  gridColsInput,
  gridRowsInput,
]) {
  input.addEventListener("input", () => {
    if (hasImage) {
      traceCurrentImage();
    }
  });
}

requestSelectedLayer();
