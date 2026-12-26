import { jsx, jsxs } from 'react/jsx-runtime';
import { View } from '@ps5-react/core';
import { qrMatrix, qrRuns } from '../state/qr.js';

  // A QR the phone can scan off the TV: dark runs of modules on a white quiet zone.
  function QrCode({ value, size = 440 }) {
    if (!value) return null;
    const matrix = qrMatrix(value);
    const quiet = 4;
    const dim = matrix.size + quiet * 2;
    const cell = Math.max(4, Math.floor(size / dim));
    const px = cell * dim;
    const runs = qrRuns(matrix);
    return /* @__PURE__ */ (0, jsx)(View, { style: { width: px, height: px, backgroundColor: "#ffffff", position: "relative" }, children: runs.flatMap((row, y) => row.map((run) => /* @__PURE__ */ (0, jsx)(View, { style: {
      position: "absolute",
      left: (run.x + quiet) * cell,
      top: (y + quiet) * cell,
      width: run.w * cell,
      height: cell,
      backgroundColor: "#000000"
    } }, `${y}:${run.x}`))) });
  }

export { QrCode };
