"use strict";
(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };

  // src/code.ts
  var require_code = __commonJS({
    "src/code.ts"() {
      figma.showUI(__html__, { width: 720, height: 640, themeColors: true });
      async function sendSelectedImage() {
        const selectedNode = figma.currentPage.selection[0];
        if (!selectedNode) {
          figma.ui.postMessage({
            type: "selection-error",
            message: "Select an image, frame, group, or layer first."
          });
          return;
        }
        if (!("exportAsync" in selectedNode)) {
          figma.ui.postMessage({
            type: "selection-error",
            message: "The selected layer cannot be exported as an image."
          });
          return;
        }
        try {
          const bytes = await selectedNode.exportAsync({
            format: "PNG",
            constraint: { type: "SCALE", value: 4 }
          });
          const width = "width" in selectedNode ? selectedNode.width : 0;
          const height = "height" in selectedNode ? selectedNode.height : 0;
          figma.ui.postMessage({
            type: "selected-image",
            name: selectedNode.name,
            bytes,
            width,
            height
          });
        } catch (error) {
          const reason = error instanceof Error ? error.message : "Unknown export error";
          figma.ui.postMessage({
            type: "selection-error",
            message: `Could not export the selected layer: ${reason}`
          });
        }
      }
      figma.on("selectionchange", () => {
        const selectedNode = figma.currentPage.selection[0];
        figma.ui.postMessage({
          type: "selection-changed",
          name: selectedNode?.name ?? "",
          count: figma.currentPage.selection.length
        });
      });
      figma.ui.onmessage = async (message) => {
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
      function insertSvgNode(svg, name, x, y) {
        const importedFrame = figma.createNodeFromSvg(svg);
        importedFrame.name = name;
        importedFrame.x = x;
        importedFrame.y = y;
        figma.currentPage.appendChild(importedFrame);
        return unwrapSingleSvgChild(importedFrame, name);
      }
      function unwrapSingleSvgChild(frame, name) {
        if (frame.children.length !== 1) {
          return frame;
        }
        const child = frame.children[0];
        const childX = frame.x + child.x;
        const childY = frame.y + child.y;
        figma.currentPage.appendChild(child);
        child.x = childX;
        child.y = childY;
        child.name = name;
        frame.remove();
        return child;
      }
    }
  });
  require_code();
})();
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vc3JjL2NvZGUudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImZpZ21hLnNob3dVSShfX2h0bWxfXywgeyB3aWR0aDogNzIwLCBoZWlnaHQ6IDY0MCwgdGhlbWVDb2xvcnM6IHRydWUgfSk7XG5cbnR5cGUgU2VsZWN0ZWRJbWFnZVBheWxvYWQgPSB7XG4gIG5hbWU6IHN0cmluZztcbiAgYnl0ZXM6IFVpbnQ4QXJyYXk7XG4gIHdpZHRoOiBudW1iZXI7XG4gIGhlaWdodDogbnVtYmVyO1xufTtcblxudHlwZSBSZXF1ZXN0U2VsZWN0ZWRJbWFnZU1lc3NhZ2UgPSB7XG4gIHR5cGU6IFwicmVxdWVzdC1zZWxlY3RlZC1pbWFnZVwiO1xufTtcblxudHlwZSBJbnNlcnRTdmdNZXNzYWdlID0ge1xuICB0eXBlOiBcImluc2VydC1zdmdcIjtcbiAgc3ZnOiBzdHJpbmc7XG4gIG5hbWU6IHN0cmluZztcbn07XG5cbnR5cGUgSW5zZXJ0U3Znc01lc3NhZ2UgPSB7XG4gIHR5cGU6IFwiaW5zZXJ0LXN2Z3NcIjtcbiAgc3ZnczogQXJyYXk8e1xuICAgIHN2Zzogc3RyaW5nO1xuICAgIG5hbWU6IHN0cmluZztcbiAgICB4OiBudW1iZXI7XG4gICAgeTogbnVtYmVyO1xuICB9Pjtcbn07XG5cbnR5cGUgUmVzaXplTWVzc2FnZSA9IHtcbiAgdHlwZTogXCJyZXNpemVcIjtcbiAgd2lkdGg6IG51bWJlcjtcbiAgaGVpZ2h0OiBudW1iZXI7XG59O1xuXG50eXBlIFBsdWdpbk1lc3NhZ2UgPSBJbnNlcnRTdmdNZXNzYWdlIHwgSW5zZXJ0U3Znc01lc3NhZ2UgfCBSZXNpemVNZXNzYWdlIHwgUmVxdWVzdFNlbGVjdGVkSW1hZ2VNZXNzYWdlO1xuXG50eXBlIEltcG9ydGVkU3ZnTm9kZSA9IEZyYW1lTm9kZSB8IEdyb3VwTm9kZSB8IFZlY3Rvck5vZGUgfCBCb29sZWFuT3BlcmF0aW9uTm9kZTtcblxuYXN5bmMgZnVuY3Rpb24gc2VuZFNlbGVjdGVkSW1hZ2UoKTogUHJvbWlzZTx2b2lkPiB7XG4gIGNvbnN0IHNlbGVjdGVkTm9kZSA9IGZpZ21hLmN1cnJlbnRQYWdlLnNlbGVjdGlvblswXTtcblxuICBpZiAoIXNlbGVjdGVkTm9kZSkge1xuICAgIGZpZ21hLnVpLnBvc3RNZXNzYWdlKHtcbiAgICAgIHR5cGU6IFwic2VsZWN0aW9uLWVycm9yXCIsXG4gICAgICBtZXNzYWdlOiBcIlNlbGVjdCBhbiBpbWFnZSwgZnJhbWUsIGdyb3VwLCBvciBsYXllciBmaXJzdC5cIixcbiAgICB9KTtcbiAgICByZXR1cm47XG4gIH1cblxuICBpZiAoIShcImV4cG9ydEFzeW5jXCIgaW4gc2VsZWN0ZWROb2RlKSkge1xuICAgIGZpZ21hLnVpLnBvc3RNZXNzYWdlKHtcbiAgICAgIHR5cGU6IFwic2VsZWN0aW9uLWVycm9yXCIsXG4gICAgICBtZXNzYWdlOiBcIlRoZSBzZWxlY3RlZCBsYXllciBjYW5ub3QgYmUgZXhwb3J0ZWQgYXMgYW4gaW1hZ2UuXCIsXG4gICAgfSk7XG4gICAgcmV0dXJuO1xuICB9XG5cbiAgdHJ5IHtcbiAgICBjb25zdCBieXRlcyA9IGF3YWl0IHNlbGVjdGVkTm9kZS5leHBvcnRBc3luYyh7XG4gICAgICBmb3JtYXQ6IFwiUE5HXCIsXG4gICAgICBjb25zdHJhaW50OiB7IHR5cGU6IFwiU0NBTEVcIiwgdmFsdWU6IDQgfSxcbiAgICB9KTtcblxuICAgIGNvbnN0IHdpZHRoID0gXCJ3aWR0aFwiIGluIHNlbGVjdGVkTm9kZSA/IHNlbGVjdGVkTm9kZS53aWR0aCA6IDA7XG4gICAgY29uc3QgaGVpZ2h0ID0gXCJoZWlnaHRcIiBpbiBzZWxlY3RlZE5vZGUgPyBzZWxlY3RlZE5vZGUuaGVpZ2h0IDogMDtcblxuICAgIGZpZ21hLnVpLnBvc3RNZXNzYWdlKHtcbiAgICAgIHR5cGU6IFwic2VsZWN0ZWQtaW1hZ2VcIixcbiAgICAgIG5hbWU6IHNlbGVjdGVkTm9kZS5uYW1lLFxuICAgICAgYnl0ZXMsXG4gICAgICB3aWR0aCxcbiAgICAgIGhlaWdodCxcbiAgICB9IHNhdGlzZmllcyBTZWxlY3RlZEltYWdlUGF5bG9hZCAmIHsgdHlwZTogXCJzZWxlY3RlZC1pbWFnZVwiIH0pO1xuICB9IGNhdGNoIChlcnJvcikge1xuICAgIGNvbnN0IHJlYXNvbiA9IGVycm9yIGluc3RhbmNlb2YgRXJyb3IgPyBlcnJvci5tZXNzYWdlIDogXCJVbmtub3duIGV4cG9ydCBlcnJvclwiO1xuICAgIGZpZ21hLnVpLnBvc3RNZXNzYWdlKHtcbiAgICAgIHR5cGU6IFwic2VsZWN0aW9uLWVycm9yXCIsXG4gICAgICBtZXNzYWdlOiBgQ291bGQgbm90IGV4cG9ydCB0aGUgc2VsZWN0ZWQgbGF5ZXI6ICR7cmVhc29ufWAsXG4gICAgfSk7XG4gIH1cbn1cblxuZmlnbWEub24oXCJzZWxlY3Rpb25jaGFuZ2VcIiwgKCkgPT4ge1xuICBjb25zdCBzZWxlY3RlZE5vZGUgPSBmaWdtYS5jdXJyZW50UGFnZS5zZWxlY3Rpb25bMF07XG4gIGZpZ21hLnVpLnBvc3RNZXNzYWdlKHtcbiAgICB0eXBlOiBcInNlbGVjdGlvbi1jaGFuZ2VkXCIsXG4gICAgbmFtZTogc2VsZWN0ZWROb2RlPy5uYW1lID8/IFwiXCIsXG4gICAgY291bnQ6IGZpZ21hLmN1cnJlbnRQYWdlLnNlbGVjdGlvbi5sZW5ndGgsXG4gIH0pO1xufSk7XG5cbmZpZ21hLnVpLm9ubWVzc2FnZSA9IGFzeW5jIChtZXNzYWdlOiBQbHVnaW5NZXNzYWdlKSA9PiB7XG4gIGlmIChtZXNzYWdlLnR5cGUgPT09IFwicmVzaXplXCIpIHtcbiAgICBmaWdtYS51aS5yZXNpemUobWVzc2FnZS53aWR0aCwgbWVzc2FnZS5oZWlnaHQpO1xuICAgIHJldHVybjtcbiAgfVxuXG4gIGlmIChtZXNzYWdlLnR5cGUgPT09IFwicmVxdWVzdC1zZWxlY3RlZC1pbWFnZVwiKSB7XG4gICAgYXdhaXQgc2VuZFNlbGVjdGVkSW1hZ2UoKTtcbiAgICByZXR1cm47XG4gIH1cblxuICBpZiAobWVzc2FnZS50eXBlICE9PSBcImluc2VydC1zdmdcIiAmJiBtZXNzYWdlLnR5cGUgIT09IFwiaW5zZXJ0LXN2Z3NcIikge1xuICAgIHJldHVybjtcbiAgfVxuXG4gIHRyeSB7XG4gICAgY29uc3Qgc2VsZWN0ZWROb2RlID0gZmlnbWEuY3VycmVudFBhZ2Uuc2VsZWN0aW9uWzBdO1xuICAgIGxldCB4ID0gMDtcbiAgICBsZXQgeSA9IDA7XG5cbiAgICBpZiAoc2VsZWN0ZWROb2RlICYmIFwieFwiIGluIHNlbGVjdGVkTm9kZSAmJiBcIndpZHRoXCIgaW4gc2VsZWN0ZWROb2RlICYmIFwieVwiIGluIHNlbGVjdGVkTm9kZSkge1xuICAgICAgeCA9IHNlbGVjdGVkTm9kZS54ICsgc2VsZWN0ZWROb2RlLndpZHRoICsgMjQ7XG4gICAgICB5ID0gc2VsZWN0ZWROb2RlLnk7XG4gICAgfSBlbHNlIHtcbiAgICAgIGNvbnN0IHZpZXdwb3J0Q2VudGVyID0gZmlnbWEudmlld3BvcnQuY2VudGVyO1xuICAgICAgeCA9IHZpZXdwb3J0Q2VudGVyLng7XG4gICAgICB5ID0gdmlld3BvcnRDZW50ZXIueTtcbiAgICB9XG5cbiAgICBpZiAobWVzc2FnZS50eXBlID09PSBcImluc2VydC1zdmdcIikge1xuICAgICAgY29uc3Qgbm9kZSA9IGluc2VydFN2Z05vZGUobWVzc2FnZS5zdmcsIG1lc3NhZ2UubmFtZSB8fCBcIlRyYWNlZCBpY29uXCIsIHgsIHkpO1xuICAgICAgZmlnbWEuY3VycmVudFBhZ2Uuc2VsZWN0aW9uID0gW25vZGVdO1xuICAgICAgZmlnbWEudmlld3BvcnQuc2Nyb2xsQW5kWm9vbUludG9WaWV3KFtub2RlXSk7XG4gICAgICBmaWdtYS5ub3RpZnkoXCJWZWN0b3IgaW5zZXJ0ZWRcIik7XG4gICAgICByZXR1cm47XG4gICAgfVxuXG4gICAgY29uc3Qgbm9kZXMgPSBtZXNzYWdlLnN2Z3MubWFwKChpdGVtKSA9PiBpbnNlcnRTdmdOb2RlKGl0ZW0uc3ZnLCBpdGVtLm5hbWUsIHggKyBpdGVtLngsIHkgKyBpdGVtLnkpKTtcbiAgICBmaWdtYS5jdXJyZW50UGFnZS5zZWxlY3Rpb24gPSBub2RlcztcbiAgICBmaWdtYS52aWV3cG9ydC5zY3JvbGxBbmRab29tSW50b1ZpZXcobm9kZXMpO1xuICAgIGZpZ21hLm5vdGlmeShgJHtub2Rlcy5sZW5ndGh9IHZlY3RvcnMgaW5zZXJ0ZWRgKTtcbiAgfSBjYXRjaCAoZXJyb3IpIHtcbiAgICBjb25zdCByZWFzb24gPSBlcnJvciBpbnN0YW5jZW9mIEVycm9yID8gZXJyb3IubWVzc2FnZSA6IFwiVW5rbm93biBTVkcgaW1wb3J0IGVycm9yXCI7XG4gICAgZmlnbWEubm90aWZ5KGBDb3VsZCBub3QgaW5zZXJ0IFNWRzogJHtyZWFzb259YCwgeyBlcnJvcjogdHJ1ZSB9KTtcbiAgfVxufTtcblxuZnVuY3Rpb24gaW5zZXJ0U3ZnTm9kZShzdmc6IHN0cmluZywgbmFtZTogc3RyaW5nLCB4OiBudW1iZXIsIHk6IG51bWJlcik6IEltcG9ydGVkU3ZnTm9kZSB7XG4gIGNvbnN0IGltcG9ydGVkRnJhbWUgPSBmaWdtYS5jcmVhdGVOb2RlRnJvbVN2ZyhzdmcpO1xuICBpbXBvcnRlZEZyYW1lLm5hbWUgPSBuYW1lO1xuICBpbXBvcnRlZEZyYW1lLnggPSB4O1xuICBpbXBvcnRlZEZyYW1lLnkgPSB5O1xuICBmaWdtYS5jdXJyZW50UGFnZS5hcHBlbmRDaGlsZChpbXBvcnRlZEZyYW1lKTtcbiAgcmV0dXJuIHVud3JhcFNpbmdsZVN2Z0NoaWxkKGltcG9ydGVkRnJhbWUsIG5hbWUpO1xufVxuXG5mdW5jdGlvbiB1bndyYXBTaW5nbGVTdmdDaGlsZChmcmFtZTogRnJhbWVOb2RlLCBuYW1lOiBzdHJpbmcpOiBJbXBvcnRlZFN2Z05vZGUge1xuICBpZiAoZnJhbWUuY2hpbGRyZW4ubGVuZ3RoICE9PSAxKSB7XG4gICAgcmV0dXJuIGZyYW1lO1xuICB9XG5cbiAgY29uc3QgY2hpbGQgPSBmcmFtZS5jaGlsZHJlblswXSBhcyBJbXBvcnRlZFN2Z05vZGU7XG4gIGNvbnN0IGNoaWxkWCA9IGZyYW1lLnggKyBjaGlsZC54O1xuICBjb25zdCBjaGlsZFkgPSBmcmFtZS55ICsgY2hpbGQueTtcblxuICBmaWdtYS5jdXJyZW50UGFnZS5hcHBlbmRDaGlsZChjaGlsZCk7XG4gIGNoaWxkLnggPSBjaGlsZFg7XG4gIGNoaWxkLnkgPSBjaGlsZFk7XG4gIGNoaWxkLm5hbWUgPSBuYW1lO1xuICBmcmFtZS5yZW1vdmUoKTtcblxuICByZXR1cm4gY2hpbGQ7XG59XG4iXSwKICAibWFwcGluZ3MiOiAiOzs7Ozs7Ozs7Ozs7QUFBQTtBQUFBO0FBQUEsWUFBTSxPQUFPLFVBQVUsRUFBRSxPQUFPLEtBQUssUUFBUSxLQUFLLGFBQWEsS0FBSyxDQUFDO0FBdUNyRSxxQkFBZSxvQkFBbUM7QUFDaEQsY0FBTSxlQUFlLE1BQU0sWUFBWSxVQUFVLENBQUM7QUFFbEQsWUFBSSxDQUFDLGNBQWM7QUFDakIsZ0JBQU0sR0FBRyxZQUFZO0FBQUEsWUFDbkIsTUFBTTtBQUFBLFlBQ04sU0FBUztBQUFBLFVBQ1gsQ0FBQztBQUNEO0FBQUEsUUFDRjtBQUVBLFlBQUksRUFBRSxpQkFBaUIsZUFBZTtBQUNwQyxnQkFBTSxHQUFHLFlBQVk7QUFBQSxZQUNuQixNQUFNO0FBQUEsWUFDTixTQUFTO0FBQUEsVUFDWCxDQUFDO0FBQ0Q7QUFBQSxRQUNGO0FBRUEsWUFBSTtBQUNGLGdCQUFNLFFBQVEsTUFBTSxhQUFhLFlBQVk7QUFBQSxZQUMzQyxRQUFRO0FBQUEsWUFDUixZQUFZLEVBQUUsTUFBTSxTQUFTLE9BQU8sRUFBRTtBQUFBLFVBQ3hDLENBQUM7QUFFRCxnQkFBTSxRQUFRLFdBQVcsZUFBZSxhQUFhLFFBQVE7QUFDN0QsZ0JBQU0sU0FBUyxZQUFZLGVBQWUsYUFBYSxTQUFTO0FBRWhFLGdCQUFNLEdBQUcsWUFBWTtBQUFBLFlBQ25CLE1BQU07QUFBQSxZQUNOLE1BQU0sYUFBYTtBQUFBLFlBQ25CO0FBQUEsWUFDQTtBQUFBLFlBQ0E7QUFBQSxVQUNGLENBQTZEO0FBQUEsUUFDL0QsU0FBUyxPQUFPO0FBQ2QsZ0JBQU0sU0FBUyxpQkFBaUIsUUFBUSxNQUFNLFVBQVU7QUFDeEQsZ0JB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
