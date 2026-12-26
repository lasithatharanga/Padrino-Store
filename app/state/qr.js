// Byte-mode QR codes for a LAN URL the phone scans off the TV. Versions 1–10 and
// error correction M are enough for `http://<ipv4>:<port>/<64 hex>/`. No native
// encoder: the matrix is drawn as Views (ui/QrCode.jsx).

  var EXP = new Array(512);
  var LOG = new Array(256);
  (function tables() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255];
  })();

  var mul = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);

  // ECC M, versions 1–10: [ecc per block, group1 blocks, group1 data, group2 blocks, group2 data]
  var ECC_M = [
    null,
    [10, 1, 16, 0, 0],
    [16, 1, 28, 0, 0],
    [26, 1, 44, 0, 0],
    [18, 2, 32, 0, 0],
    [24, 2, 43, 0, 0],
    [16, 4, 27, 0, 0],
    [18, 4, 31, 0, 0],
    [22, 2, 38, 2, 39],
    [22, 3, 36, 2, 37],
    [26, 4, 43, 1, 44]
  ];

  var ALIGN = [
    [],
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34],
    [6, 22, 38],
    [6, 24, 42],
    [6, 26, 46],
    [6, 28, 50]
  ];

  var REMAINDER = [0, 0, 7, 7, 7, 7, 7, 0, 0, 0, 0];

  function dataCodewords(version) {
    const row = ECC_M[version];
    return row[1] * row[2] + row[3] * row[4];
  }

  function byteCapacity(version) {
    const bits = dataCodewords(version) * 8;
    const countBits = version < 10 ? 8 : 16;
    return Math.floor((bits - 4 - countBits) / 8);
  }

  function chooseVersion(length) {
    for (let version = 1; version <= 10; version++) {
      if (length <= byteCapacity(version)) return version;
    }
    throw new Error("That text is too long for a QR code.");
  }

  function generator(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= mul(poly[j], EXP[i]);
      }
      poly = next;
    }
    return poly;
  }

  function ecc(data, degree) {
    const gen = generator(degree);
    const out = new Array(degree).fill(0);
    for (const value of data) {
      const factor = value ^ out[0];
      out.copyWithin(0, 1);
      out[degree - 1] = 0;
      if (!factor) continue;
      for (let i = 0; i < degree; i++) out[i] ^= mul(gen[i + 1], factor);
    }
    return out;
  }

  function encodeBytes(bytes, version) {
    const capacity = dataCodewords(version);
    const bits = [];
    const push = (value, width) => {
      for (let i = width - 1; i >= 0; i--) bits.push((value >>> i) & 1);
    };
    push(0b0100, 4);
    push(bytes.length, version < 10 ? 8 : 16);
    for (const value of bytes) push(value, 8);
    const maxBits = capacity * 8;
    const term = Math.min(4, maxBits - bits.length);
    for (let i = 0; i < term; i++) bits.push(0);
    while (bits.length % 8) bits.push(0);
    const data = [];
    for (let i = 0; i < bits.length; i += 8) {
      let value = 0;
      for (let j = 0; j < 8; j++) value = (value << 1) | bits[i + j];
      data.push(value);
    }
    const pads = [0xec, 0x11];
    let pad = 0;
    while (data.length < capacity) data.push(pads[pad++ % 2]);

    const row = ECC_M[version];
    const blocks = [];
    let offset = 0;
    for (let i = 0; i < row[1]; i++) {
      const slice = data.slice(offset, offset + row[2]);
      offset += row[2];
      blocks.push({ data: slice, ecc: ecc(slice, row[0]) });
    }
    for (let i = 0; i < row[3]; i++) {
      const slice = data.slice(offset, offset + row[4]);
      offset += row[4];
      blocks.push({ data: slice, ecc: ecc(slice, row[0]) });
    }
    const interleaved = [];
    const maxData = Math.max(row[2], row[4] || 0);
    for (let i = 0; i < maxData; i++) {
      for (const block of blocks) if (i < block.data.length) interleaved.push(block.data[i]);
    }
    for (let i = 0; i < row[0]; i++) {
      for (const block of blocks) interleaved.push(block.ecc[i]);
    }
    return interleaved;
  }

  function sizeOf(version) {
    return version * 4 + 17;
  }

  function blank(size) {
    return {
      modules: Array.from({ length: size }, () => Array(size).fill(false)),
      reserved: Array.from({ length: size }, () => Array(size).fill(false))
    };
  }

  function set(grid, row, col, dark, reserve = true) {
    grid.modules[row][col] = dark;
    if (reserve) grid.reserved[row][col] = true;
  }

  function finder(grid, row, col) {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = row + r;
        const cc = col + c;
        if (rr < 0 || cc < 0 || rr >= grid.modules.length || cc >= grid.modules.length) continue;
        const inside = r >= 0 && r <= 6 && c >= 0 && c <= 6;
        const dark = inside && (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        set(grid, rr, cc, dark);
      }
    }
  }

  function alignment(grid, row, col) {
    for (let r = -2; r <= 2; r++) {
      for (let c = -2; c <= 2; c++) {
        const dark = Math.max(Math.abs(r), Math.abs(c)) !== 1;
        set(grid, row + r, col + c, dark);
      }
    }
  }

  function placeFixed(grid, version) {
    const size = grid.modules.length;
    finder(grid, 0, 0);
    finder(grid, 0, size - 7);
    finder(grid, size - 7, 0);
    for (let i = 8; i < size - 8; i++) {
      set(grid, 6, i, i % 2 === 0);
      set(grid, i, 6, i % 2 === 0);
    }
    const positions = ALIGN[version];
    for (const row of positions) {
      for (const col of positions) {
        if ((row === 6 && col === 6) || (row === 6 && col === size - 7) || (row === size - 7 && col === 6)) continue;
        alignment(grid, row, col);
      }
    }
    set(grid, size - 8, 8, true);
    for (let i = 0; i < 9; i++) {
      if (i !== 6) {
        grid.reserved[8][i] = true;
        grid.reserved[i][8] = true;
      }
    }
    for (let i = 0; i < 8; i++) {
      grid.reserved[8][size - 1 - i] = true;
      grid.reserved[size - 1 - i][8] = true;
    }
    if (version >= 7) {
      for (let i = 0; i < 6; i++) {
        for (let j = 0; j < 3; j++) {
          grid.reserved[i][size - 11 + j] = true;
          grid.reserved[size - 11 + j][i] = true;
        }
      }
    }
  }

  function placeData(grid, codewords, version) {
    const size = grid.modules.length;
    const bits = [];
    for (const value of codewords) {
      for (let i = 7; i >= 0; i--) bits.push((value >>> i) & 1);
    }
    for (let i = 0; i < REMAINDER[version]; i++) bits.push(0);
    let at = 0;
    let upward = true;
    for (let col = size - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      for (let i = 0; i < size; i++) {
        const row = upward ? size - 1 - i : i;
        for (const c of [col, col - 1]) {
          if (grid.reserved[row][c]) continue;
          grid.modules[row][c] = Boolean(bits[at++]);
        }
      }
      upward = !upward;
    }
  }

  function maskBit(mask, row, col) {
    switch (mask) {
      case 0: return (row + col) % 2 === 0;
      case 1: return row % 2 === 0;
      case 2: return col % 3 === 0;
      case 3: return (row + col) % 3 === 0;
      case 4: return (Math.floor(row / 2) + Math.floor(col / 3)) % 2 === 0;
      case 5: return (row * col) % 2 + (row * col) % 3 === 0;
      case 6: return ((row * col) % 2 + (row * col) % 3) % 2 === 0;
      default: return ((row + col) % 2 + (row * col) % 3) % 2 === 0;
    }
  }

  function applyMask(grid, mask) {
    const size = grid.modules.length;
    for (let row = 0; row < size; row++) {
      for (let col = 0; col < size; col++) {
        if (!grid.reserved[row][col] && maskBit(mask, row, col)) grid.modules[row][col] = !grid.modules[row][col];
      }
    }
  }

  function formatBits(mask) {
    // ECC M is 00; five data bits, BCH, XOR 0x5412.
    let data = (0b00 << 3) | mask;
    let bits = data << 10;
    for (let i = 14; i >= 10; i--) {
      if ((bits >>> i) & 1) bits ^= 0x537 << (i - 10);
    }
    return ((data << 10) | bits) ^ 0x5412;
  }

  function versionBits(version) {
    let bits = version << 12;
    for (let i = 17; i >= 12; i--) {
      if ((bits >>> i) & 1) bits ^= 0x1f25 << (i - 12);
    }
    return (version << 12) | bits;
  }

  function placeFormat(grid, mask) {
    const size = grid.modules.length;
    const bits = formatBits(mask);
    const get = (i) => ((bits >>> i) & 1) === 1;
    // Bit 0 is the least significant bit of the 15-bit format word.
    for (let i = 0; i < 15; i++) {
      const dark = get(i);
      if (i < 6) set(grid, i, 8, dark);
      else if (i < 8) set(grid, i + 1, 8, dark);
      else set(grid, size - 15 + i, 8, dark);
    }
    for (let i = 0; i < 15; i++) {
      const dark = get(i);
      if (i < 8) set(grid, 8, size - i - 1, dark);
      else if (i < 9) set(grid, 8, 15 - i - 1 + 1, dark);
      else set(grid, 8, 15 - i - 1, dark);
    }
    set(grid, size - 8, 8, true);
  }

  function placeVersion(grid, version) {
    if (version < 7) return;
    const size = grid.modules.length;
    const bits = versionBits(version);
    for (let i = 0; i < 18; i++) {
      const dark = ((bits >>> i) & 1) === 1;
      const a = Math.floor(i / 3);
      const b = i % 3;
      set(grid, a, size - 11 + b, dark);
      set(grid, size - 11 + b, a, dark);
    }
  }

  function penalty(modules) {
    const size = modules.length;
    let score = 0;
    const runScore = (line) => {
      let run = 1;
      let last = line[0];
      let total = 0;
      for (let i = 1; i < line.length; i++) {
        if (line[i] === last) run++;
        else {
          if (run >= 5) total += run - 2;
          last = line[i];
          run = 1;
        }
      }
      if (run >= 5) total += run - 2;
      return total;
    };
    for (let i = 0; i < size; i++) {
      score += runScore(modules[i]);
      score += runScore(modules.map((row) => row[i]));
    }
    for (let row = 0; row < size - 1; row++) {
      for (let col = 0; col < size - 1; col++) {
        const dark = modules[row][col];
        if (dark === modules[row][col + 1] && dark === modules[row + 1][col] && dark === modules[row + 1][col + 1]) score += 3;
      }
    }
    const finderLike = [true, false, true, true, true, false, true, false, false, false, false];
    const finderLikeRev = [false, false, false, false, true, false, true, true, true, false, true];
    const has = (line, pattern, at) => pattern.every((value, i) => line[at + i] === value);
    for (let i = 0; i < size; i++) {
      const row = modules[i];
      const col = modules.map((line) => line[i]);
      for (let at = 0; at <= size - 11; at++) {
        if (has(row, finderLike, at) || has(row, finderLikeRev, at)) score += 40;
        if (has(col, finderLike, at) || has(col, finderLikeRev, at)) score += 40;
      }
    }
    let dark = 0;
    for (const row of modules) for (const cell of row) if (cell) dark++;
    const percent = (dark * 100) / (size * size);
    score += Math.floor(Math.abs(percent - 50) / 5) * 10;
    return score;
  }

  function cloneModules(modules) {
    return modules.map((row) => row.slice());
  }

  function utf8(text) {
    const out = [];
    for (const char of String(text)) {
      const code = char.codePointAt(0);
      if (code < 0x80) out.push(code);
      else if (code < 0x800) out.push(0xc0 | (code >> 6), 0x80 | (code & 0x3f));
      else if (code < 0x10000) out.push(0xe0 | (code >> 12), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
      else out.push(0xf0 | (code >> 18), 0x80 | ((code >> 12) & 0x3f), 0x80 | ((code >> 6) & 0x3f), 0x80 | (code & 0x3f));
    }
    return out;
  }

  // The QR matrix for `text`: `{size, modules}` with `modules[row][col]` true for a dark square.
  // Quiet zone is left to the drawer.
  function qrMatrix(text) {
    const bytes = utf8(text);
    const version = chooseVersion(bytes.length);
    const grid = blank(sizeOf(version));
    placeFixed(grid, version);
    placeData(grid, encodeBytes(bytes, version), version);
    let best = null;
    let bestScore = Infinity;
    for (let mask = 0; mask < 8; mask++) {
      const trial = { modules: cloneModules(grid.modules), reserved: grid.reserved };
      applyMask(trial, mask);
      placeFormat(trial, mask);
      placeVersion(trial, version);
      const score = penalty(trial.modules);
      if (score < bestScore) {
        bestScore = score;
        best = trial.modules;
      }
    }
    return { size: best.length, version, modules: best };
  }

  // Dark runs in each row, so a drawer can emit one View per run instead of one per module.
  function qrRuns(matrix) {
    return matrix.modules.map((row) => {
      const runs = [];
      let start = -1;
      for (let col = 0; col <= row.length; col++) {
        const dark = col < row.length && row[col];
        if (dark && start < 0) start = col;
        if (!dark && start >= 0) {
          runs.push({ x: start, w: col - start });
          start = -1;
        }
      }
      return runs;
    });
  }

export { qrMatrix, qrRuns };
