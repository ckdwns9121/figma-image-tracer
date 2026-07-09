# Figma Image Tracer

A local Figma plugin that traces selected raster image layers into editable SVG vectors.

It is built for icon sheets and black-and-white line icons. Select an image in Figma, preview the traced paths over the original bitmap, tune the tracing options, then insert the result as vector layers.

## Features

- Trace the currently selected Figma image, frame, group, or layer.
- Preview red vector paths directly over the source image.
- Use Potrace-based black-and-white tracing for smoother icon outlines.
- Fall back to color tracing with `imagetracerjs` when `Black & white` is disabled.
- Tune `Blur`, `Edge cleanup`, `Threshold`, `Smoothness`, and `Curve optimisation`.
- Split icon sheets into separate vectors with `Split grid`.
- Insert traced output into the Figma canvas through `figma.createNodeFromSvg`.

## Use in Figma

1. Run `npm run build`.
2. Open Figma Desktop.
3. Go to `Plugins` > `Development` > `Import plugin from manifest...`.
4. Select `manifest.json` in this folder.
5. Select a raster icon, image, frame, or group on the Figma canvas.
6. Run `Image Tracer` from `Plugins` > `Development`.
7. Adjust the overlay preview, then click `Insert vector(s)`.

## Splitting Icon Sheets

If one selected image contains multiple icons, enable `Split grid`.

For example, a 4 by 4 icon sheet:

```txt
Columns: 4
Rows: 4
```

Click `Insert vector(s)` and the plugin will crop each grid cell, trace it separately, and insert the resulting vectors in the same grid layout next to the source image.

## Recommended Settings

For black line icons:

```txt
Black & white: on
Blur: 1
Edge cleanup: 1-2
Threshold: 120-150
Ignore less than: 2-5
Smoothness: 6-8
Curve optimisation: 0.5-0.9
```

Increase `Smoothness` for softer curves. Lower it when small corners or notches are getting lost.

## Development

```bash
npm install
npm run typecheck
npm run build
npm run watch
```

The plugin exports the selected Figma layer as PNG bytes, traces the pixels in the plugin UI, previews red paths over the original image, then inserts the generated SVG through `figma.createNodeFromSvg`.

Black & white tracing uses a Potrace-based path engine with 4x Figma export and high-resolution canvas tracing for smoother icon outlines. Disable `Black & white` only when you need multi-color image tracing.

## Project Structure

```txt
manifest.json       Figma plugin manifest
src/code.ts         Figma plugin main thread
src/ui.html         Plugin UI shell
src/ui.ts           Canvas preprocessing, tracing, preview, and insert messages
scripts/build.mjs   esbuild bundling and UI HTML generation
dist/               Built plugin files loaded by Figma
```

## Notes

- Very large selected frames can be slow because the plugin exports and traces raster pixels.
- `Split grid` assumes icons are laid out in evenly sized cells.
- Potrace is best for monochrome silhouettes and line icons. Multi-color images usually need different tracing settings.
