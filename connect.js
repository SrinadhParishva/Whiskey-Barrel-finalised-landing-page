/**
 * Whiskey Barrel — Digital Connect Page Configuration & QR Code Generator
 *
 * Permanent deployment configuration:
 * Keep `qrTargetUrl` locked to the stable production URL so printed QR codes
 * never break or point to localhost/staging URLs.
 */
const WHISKEY_BARREL_CONNECT_CONFIG = {
  qrTargetUrl: "https://whiskeybarrel.store/connect.html",
  instagramUrl: "https://www.instagram.com/whiskeybarrelusa?stkn=MTczeDAzcjF1Z2FpdA==",
  facebookUrl: "https://www.facebook.com/profile.php?id=61596083529437",
  tiktokUrl: "https://www.tiktok.com/@whiskey.barrel0",
  websiteUrl: "https://whiskeybarrel.store",
  googleMapsUrl:
    "https://www.google.com/maps/place/Whiskey+Barrel/@39.0143816,-94.7279887,15z/data=!4m15!1m8!3m7!1s0x87c0ed9157f883f7:0xc38d104d634d33ed!2sWhiskey+Barrel!8m2!3d39.0141541!4d-94.727787!10e5!16s%2Fg%2F11spn4_7qy!3m5!1s0x87c0ed9157f883f7:0xc38d104d634d33ed!8m2!3d39.0141541!4d-94.727787!16s%2Fg%2F11spn4_7qy",
  // No separate g.page/r/.../review or writereview URL exists in the codebase;
  // defaults to the verified Google Business Profile on Google Maps until a direct review link is supplied.
  googleReviewUrl:
    "https://www.google.com/maps/place/Whiskey+Barrel/@39.0143816,-94.7279887,15z/data=!4m15!1m8!3m7!1s0x87c0ed9157f883f7:0xc38d104d634d33ed!2sWhiskey+Barrel!8m2!3d39.0141541!4d-94.727787!10e5!16s%2Fg%2F11spn4_7qy!3m5!1s0x87c0ed9157f883f7:0xc38d104d634d33ed!8m2!3d39.0141541!4d-94.727787!16s%2Fg%2F11spn4_7qy",
  whatsappUrl: "https://wa.me/19134002339",
  qrDownloadFilename: "whiskey-barrel-connect-qr.png"
};

/**
 * Self-contained ISO/IEC 18004 QR Code Generator (Byte mode, ECC Level M, Versions 1-10)
 * Produces an exact, scannable N x N boolean matrix without external CDN dependencies.
 */
const QRGenerator = (() => {
  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  }

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeEC(data, ecCount) {
    const gen = rsGeneratorPoly(ecCount);
    const res = new Uint8Array(data.length + ecCount);
    res.set(data);
    for (let i = 0; i < data.length; i++) {
      const coef = res[i];
      if (coef !== 0) {
        for (let j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // Level M block specifications for Versions 1-10:
  // [totalDataBytes, ecBytesPerBlock, group1Blocks, group1DataBytes, group2Blocks, group2DataBytes]
  const VERSION_M_SPECS = [
    null,
    [16, 10, 1, 16, 0, 0],   // V1 (21x21)
    [28, 16, 1, 28, 0, 0],   // V2 (25x25)
    [44, 26, 1, 44, 0, 0],   // V3 (29x29)
    [64, 18, 2, 32, 0, 0],   // V4 (33x33)
    [86, 24, 2, 43, 0, 0],   // V5 (37x37)
    [108, 16, 4, 27, 0, 0],  // V6 (41x41)
    [124, 18, 4, 31, 0, 0],  // V7 (45x45)
    [154, 22, 2, 38, 2, 39], // V8 (49x49)
    [182, 22, 3, 36, 2, 37], // V9 (53x53)
    [216, 26, 4, 43, 1, 44]  // V10 (57x57)
  ];

  const ALIGNMENT_COORDS = [
    null,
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

  function encodeDataBytes(text) {
    const bytes = new TextEncoder().encode(text);
    let version = -1;
    for (let v = 1; v < VERSION_M_SPECS.length; v++) {
      const capBits = VERSION_M_SPECS[v][0] * 8;
      const countBits = v >= 10 ? 16 : 8;
      if (4 + countBits + bytes.length * 8 <= capBits) {
        version = v;
        break;
      }
    }
    if (version === -1) {
      throw new Error("URL exceeds supported QR length (max ~213 bytes).");
    }

    const spec = VERSION_M_SPECS[version];
    const totalDataBytes = spec[0];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    pushBits(0b0100, 4); // Byte mode
    pushBits(bytes.length, version >= 10 ? 16 : 8);
    for (const b of bytes) pushBits(b, 8);

    const maxBits = totalDataBytes * 8;
    const terminator = Math.min(4, maxBits - bits.length);
    pushBits(0, terminator);
    while (bits.length % 8 !== 0) bits.push(0);

    const codewords = [];
    for (let i = 0; i < bits.length; i += 8) {
      let byte = 0;
      for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
      codewords.push(byte);
    }

    const padBytes = [0xec, 0x11];
    let padIdx = 0;
    while (codewords.length < totalDataBytes) {
      codewords.push(padBytes[padIdx % 2]);
      padIdx++;
    }

    // Split into RS blocks & interleave data + EC codewords
    const [, ecPerBlock, g1Count, g1Size, g2Count, g2Size] = spec;
    const dataBlocks = [];
    const ecBlocks = [];
    let offset = 0;
    for (let i = 0; i < g1Count; i++) {
      const blk = codewords.slice(offset, offset + g1Size);
      offset += g1Size;
      dataBlocks.push(blk);
      ecBlocks.push(rsComputeEC(blk, ecPerBlock));
    }
    for (let i = 0; i < g2Count; i++) {
      const blk = codewords.slice(offset, offset + g2Size);
      offset += g2Size;
      dataBlocks.push(blk);
      ecBlocks.push(rsComputeEC(blk, ecPerBlock));
    }

    const interleaved = [];
    const maxDataLen = Math.max(g1Size, g2Size);
    for (let i = 0; i < maxDataLen; i++) {
      for (const blk of dataBlocks) {
        if (i < blk.length) interleaved.push(blk[i]);
      }
    }
    for (let i = 0; i < ecPerBlock; i++) {
      for (const ec of ecBlocks) interleaved.push(ec[i]);
    }

    const stream = [];
    for (const cw of interleaved) {
      for (let b = 7; b >= 0; b--) stream.push((cw >>> b) & 1);
    }
    return { version, stream };
  }

  function createMatrix(version) {
    const size = version * 4 + 17;
    const grid = Array.from({ length: size }, () => new Int8Array(size).fill(-1));
    const reserved = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, val) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        grid[r][c] = val ? 1 : 0;
        reserved[r][c] = 1;
      }
    };

    const drawFinder = (top, left) => {
      for (let r = -1; r <= 7; r++) {
        for (let c = -1; c <= 7; c++) {
          const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
          const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          const isSeparator = r === -1 || r === 7 || c === -1 || c === 7;
          setFunc(top + r, left + c, !isSeparator && (isOuter || isInner));
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    const coords = ALIGNMENT_COORDS[version];
    for (const rCenter of coords) {
      for (const cCenter of coords) {
        if (reserved[rCenter][cCenter]) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            const dist = Math.max(Math.abs(dr), Math.abs(dc));
            setFunc(rCenter + dr, cCenter + dc, dist === 0 || dist === 2);
          }
        }
      }
    }

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      const bit = i % 2 === 0;
      if (!reserved[6][i]) setFunc(6, i, bit);
      if (!reserved[i][6]) setFunc(i, 6, bit);
    }

    // Dark module + reserve format info strips
    setFunc(size - 8, 8, true);
    for (let i = 0; i < 9; i++) {
      if (!reserved[8][i]) reserved[8][i] = 1;
      if (!reserved[i][8]) reserved[i][8] = 1;
    }
    for (let i = 0; i < 8; i++) {
      if (!reserved[8][size - 1 - i]) reserved[8][size - 1 - i] = 1;
      if (!reserved[size - 1 - i][8]) reserved[size - 1 - i][8] = 1;
    }

    // Reserve & draw version info for version >= 7
    if (version >= 7) {
      let rem = version;
      for (let i = 0; i < 12; i++) {
        rem = (rem << 1) ^ (((rem >>> 11) & 1) * 0x1f25);
      }
      const bits18 = (version << 12) | rem;
      for (let i = 0; i < 18; i++) {
        const bit = ((bits18 >>> i) & 1) === 1;
        const a = Math.floor(i / 3);
        const b = size - 11 + (i % 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    return { size, grid, reserved };
  }

  function placeData(size, grid, reserved, stream) {
    let idx = 0;
    let upward = true;
    for (let col = size - 1; col >= 1; col -= 2) {
      if (col === 6) col--;
      for (let step = 0; step < size; step++) {
        const row = upward ? size - 1 - step : step;
        for (let dc = 0; dc < 2; dc++) {
          const c = col - dc;
          if (!reserved[row][c]) {
            grid[row][c] = idx < stream.length ? stream[idx++] : 0;
          }
        }
      }
      upward = !upward;
    }
  }

  function applyFormatInfo(grid, size, maskId) {
    // ECC Level M = 00
    const data = (0b00 << 3) | maskId;
    let rem = data;
    for (let i = 0; i < 10; i++) {
      rem = (rem << 1) ^ (((rem >>> 9) & 1) * 0x537);
    }
    const formatBits = ((data << 10) | rem) ^ 0x5412;

    for (let i = 0; i <= 5; i++) grid[8][i] = (formatBits >>> (14 - i)) & 1;
    grid[8][7] = (formatBits >>> 8) & 1;
    grid[8][8] = (formatBits >>> 7) & 1;
    grid[7][8] = (formatBits >>> 6) & 1;
    for (let i = 9; i < 15; i++) grid[14 - i][8] = (formatBits >>> (14 - i)) & 1;

    for (let i = 0; i < 8; i++) grid[8][size - 1 - i] = (formatBits >>> i) & 1;
    for (let i = 0; i < 7; i++) grid[size - 7 + i][8] = (formatBits >>> (14 - i)) & 1;
  }

  function maskCondition(maskId, r, c) {
    switch (maskId) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function evaluatePenalty(grid, size) {
    let penalty = 0;
    // Rule 1: 5+ consecutive same-color modules
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c < size; c++) {
        if (grid[r][c] === grid[r][c - 1]) {
          run++;
          if (run === 5) penalty += 3;
          else if (run > 5) penalty += 1;
        } else {
          run = 1;
        }
      }
    }
    for (let c = 0; c < size; c++) {
      let run = 1;
      for (let r = 1; r < size; r++) {
        if (grid[r][c] === grid[r - 1][c]) {
          run++;
          if (run === 5) penalty += 3;
          else if (run > 5) penalty += 1;
        } else {
          run = 1;
        }
      }
    }
    // Rule 2: 2x2 blocks
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = grid[r][c];
        if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
          penalty += 3;
        }
      }
    }
    // Rule 3: Finder-like pattern 1011101 with 4 light modules on either side
    const checkLine = (getBit) => {
      for (let i = 0; i <= size - 11; i++) {
        const p1 = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0];
        const p2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
        let m1 = true, m2 = true;
        for (let k = 0; k < 11; k++) {
          const b = getBit(i + k);
          if (b !== p1[k]) m1 = false;
          if (b !== p2[k]) m2 = false;
          if (!m1 && !m2) break;
        }
        if (m1) penalty += 40;
        if (m2) penalty += 40;
      }
    };
    for (let r = 0; r < size; r++) checkLine((c) => grid[r][c]);
    for (let c = 0; c < size; c++) checkLine((r) => grid[r][c]);

    // Rule 4: Dark ratio deviation from 50%
    let dark = 0;
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (grid[r][c] === 1) dark++;
      }
    }
    const pct = (dark * 100) / (size * size);
    const k = Math.min(Math.abs(Math.floor(pct / 5) * 5 - 50), Math.abs(Math.ceil(pct / 5) * 5 - 50)) / 5;
    penalty += k * 10;
    return penalty;
  }

  function generate(text) {
    const { version, stream } = encodeDataBytes(text);
    const { size, grid, reserved } = createMatrix(version);
    placeData(size, grid, reserved, stream);

    let bestGrid = null;
    let bestScore = Infinity;

    for (let maskId = 0; maskId < 8; maskId++) {
      const candidate = grid.map((row, r) =>
        row.map((val, c) => (reserved[r][c] ? val : val ^ (maskCondition(maskId, r, c) ? 1 : 0)))
      );
      applyFormatInfo(candidate, size, maskId);
      const score = evaluatePenalty(candidate, size);
      if (score < bestScore) {
        bestScore = score;
        bestGrid = candidate;
      }
    }

    return { version, size, modules: bestGrid };
  }

  function drawToCanvas(canvas, qrData, pixelSize) {
    const quiet = 4;
    const totalModules = qrData.size + quiet * 2;
    const scale = Math.max(1, Math.floor(pixelSize / totalModules));
    const exactSize = totalModules * scale;

    canvas.width = exactSize;
    canvas.height = exactSize;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, exactSize, exactSize);
    ctx.fillStyle = "#000000";

    for (let r = 0; r < qrData.size; r++) {
      for (let c = 0; c < qrData.size; c++) {
        if (qrData.modules[r][c] === 1) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
  }

  return { generate, drawToCanvas };
})();

function initConnectPage() {
  const linkMappings = [
    ["link-instagram", WHISKEY_BARREL_CONNECT_CONFIG.instagramUrl],
    ["link-facebook", WHISKEY_BARREL_CONNECT_CONFIG.facebookUrl],
    ["link-tiktok", WHISKEY_BARREL_CONNECT_CONFIG.tiktokUrl],
    ["link-website", WHISKEY_BARREL_CONNECT_CONFIG.websiteUrl],
    ["link-google-maps", WHISKEY_BARREL_CONNECT_CONFIG.googleMapsUrl],
    ["link-google-review", WHISKEY_BARREL_CONNECT_CONFIG.googleReviewUrl],
    ["link-whatsapp", WHISKEY_BARREL_CONNECT_CONFIG.whatsappUrl]
  ];

  for (const [id, url] of linkMappings) {
    const el = document.getElementById(id);
    if (el && url) el.href = url;
  }

  const targetUrl = WHISKEY_BARREL_CONNECT_CONFIG.qrTargetUrl;
  const urlDisplay = document.getElementById("qr-url-display");
  if (urlDisplay) urlDisplay.textContent = targetUrl;

  const qrData = QRGenerator.generate(targetUrl);
  const dpr = Math.min(window.devicePixelRatio || 1, 3);

  const homeCanvas = document.getElementById("home-qr-canvas");
  if (homeCanvas) {
    QRGenerator.drawToCanvas(homeCanvas, qrData, Math.round(116 * dpr));
  }

  const canvas = document.getElementById("connect-qr-canvas") || document.getElementById("qr-canvas");
  if (!canvas) return;

  QRGenerator.drawToCanvas(canvas, qrData, canvas.id === "connect-qr-canvas" ? 560 : Math.round(220 * dpr));

  const downloadBtn = document.getElementById("download-qr-btn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      const exportCanvas = document.createElement("canvas");
      QRGenerator.drawToCanvas(exportCanvas, qrData, 1024);
      const link = document.createElement("a");
      link.download = WHISKEY_BARREL_CONNECT_CONFIG.qrDownloadFilename;
      link.href = exportCanvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      link.remove();
    });
  }
}

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initConnectPage);
  } else {
    initConnectPage();
  }
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = { WHISKEY_BARREL_CONNECT_CONFIG, QRGenerator };
}
