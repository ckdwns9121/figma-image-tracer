figma.showUI(__html__, { width: 720, height: 640, themeColors: true });

type SelectedImagePayload = {
  name: string;
  bytes: Uint8Array;
  width: number;
  height: number;
};

type RequestSelectedImageMessage = {
  type: "request-selected-image";
};

type InsertSvgMessage = {
  type: "insert-svg";
  svg: string;
  name: string;
};

type InsertSvgsMessage = {
  type: "insert-svgs";
  svgs: Array<{
    svg: string;
    name: string;
    x: number;
    y: number;
  }>;
};

type ResizeMessage = {
  type: "resize";
  width: number;
  height: number;
};

type PluginMessage = InsertSvgMessage | InsertSvgsMessage | ResizeMessage | RequestSelectedImageMessage;

type ImportedSvgNode = FrameNode | GroupNode | VectorNode | BooleanOperationNode;

async function sendSelectedImage(): Promise<void> {
  const selectedNode = figma.currentPage.selection[0];

  if (!selectedNode) {
    figma.ui.postMessage({
      type: "selection-error",
      message: "Select an image, frame, group, or layer first.",
    });
    return;
  }

  if (!("exportAsync" in selectedNode)) {
    figma.ui.postMessage({
      type: "selection-error",
      message: "The selected layer cannot be exported as an image.",
    });
    return;
  }

  try {
    const bytes = await selectedNode.exportAsync({
      format: "PNG",
      constraint: { type: "SCALE", value: 4 },
    });

    const width = "width" in selectedNode ? selectedNode.width : 0;
    const height = "height" in selectedNode ? selectedNode.height : 0;

    figma.ui.postMessage({
      type: "selected-image",
      name: selectedNode.name,
      bytes,
      width,
      height,
    } satisfies SelectedImagePayload & { type: "selected-image" });
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown export error";
    figma.ui.postMessage({
      type: "selection-error",
      message: `Could not export the selected layer: ${reason}`,
    });
  }
}

figma.on("selectionchange", () => {
  const selectedNode = figma.currentPage.selection[0];
  figma.ui.postMessage({
    type: "selection-changed",
    name: selectedNode?.name ?? "",
    count: figma.currentPage.selection.length,
  });
});

figma.ui.onmessage = async (message: PluginMessage) => {
  if (message.type === "resize") {
    figma.ui.resize(message.width, message.height);
    return;
  }

  if (message.type === "request-selected-image") {
    await sendSelectedImage();
    return;
  }

  if (message.type !== "insert-svg" && message.type !== "insert-svgs") {
    return;
  }

  try {
    const selectedNode = figma.currentPage.selection[0];
    let x = 0;
    let y = 0;

    if (selectedNode && "x" in selectedNode && "width" in selectedNode && "y" in selectedNode) {
      x = selectedNode.x + selectedNode.width + 24;
      y = selectedNode.y;
    } else {
      const viewportCenter = figma.viewport.center;
      x = viewportCenter.x;
      y = viewportCenter.y;
    }

    if (message.type === "insert-svg") {
      const node = insertSvgNode(message.svg, message.name || "Traced icon", x, y);
      figma.currentPage.selection = [node];
      figma.viewport.scrollAndZoomIntoView([node]);
      figma.notify("Vector inserted");
      return;
    }

    const nodes = message.svgs.map((item) => insertSvgNode(item.svg, item.name, x + item.x, y + item.y));
    figma.currentPage.selection = nodes;
    figma.viewport.scrollAndZoomIntoView(nodes);
    figma.notify(`${nodes.length} vectors inserted`);
  } catch (error) {
    const reason = error instanceof Error ? error.message : "Unknown SVG import error";
    figma.notify(`Could not insert SVG: ${reason}`, { error: true });
  }
};

function insertSvgNode(svg: string, name: string, x: number, y: number): ImportedSvgNode {
  const importedFrame = figma.createNodeFromSvg(svg);
  importedFrame.name = name;
  importedFrame.x = x;
  importedFrame.y = y;
  figma.currentPage.appendChild(importedFrame);
  return unwrapSingleSvgChild(importedFrame, name);
}

function unwrapSingleSvgChild(frame: FrameNode, name: string): ImportedSvgNode {
  if (frame.children.length !== 1) {
    return frame;
  }

  const child = frame.children[0] as ImportedSvgNode;
  const childX = frame.x + child.x;
  const childY = frame.y + child.y;

  figma.currentPage.appendChild(child);
  child.x = childX;
  child.y = childY;
  child.name = name;
  frame.remove();

  return child;
}
