declare module "imagetracerjs" {
  type ImageTracerImageData = {
    width: number;
    height: number;
    data: Uint8ClampedArray;
  };

  const ImageTracer: {
    imagedataToSVG(imageData: ImageTracerImageData, options?: Record<string, unknown>): string;
  };

  export default ImageTracer;
}
