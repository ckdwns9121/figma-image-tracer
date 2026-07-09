# Image Tracer Figma Plugin

Selected Figma image layer to editable SVG/vector path plugin for local Figma development.

## Use in Figma

1. Run `npm run build`.
2. Open Figma Desktop.
3. Go to `Plugins` > `Development` > `Import plugin from manifest...`.
4. Select `manifest.json` in this folder.
5. Select a raster icon, image, frame, or group on the Figma canvas.
6. Run `Image Tracer` from `Plugins` > `Development`.
7. Adjust the overlay preview, then click `Insert vector`.

## Development

```bash
npm run typecheck
npm run build
npm run watch
```

The plugin exports the selected Figma layer as PNG bytes, traces the pixels in the plugin UI, previews red paths over the original image, then inserts the generated SVG through `figma.createNodeFromSvg`.

Black & white tracing uses a Potrace-based path engine with 4x Figma export and high-resolution canvas tracing for smoother icon outlines. Disable `Black & white` only when you need multi-color image tracing.
