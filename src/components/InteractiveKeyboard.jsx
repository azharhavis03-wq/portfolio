import React, { useEffect, useRef } from "react";

/**
 * ============================================================================
 * 1. THREE.JS CDN LOADER (Singleton Promise)
 *    Loads Three.js r128 once so this component runs standalone anywhere.
 * ============================================================================
 */
let threeLoadPromise = null;

function loadThree() {
  if (typeof window !== "undefined" && window.THREE) {
    return Promise.resolve(window.THREE);
  }
  if (!threeLoadPromise) {
    threeLoadPromise = new Promise((resolve, reject) => {
      const existing = document.querySelector('script[data-three-cdn="r128"]');
      if (existing) {
        existing.addEventListener("load", () => resolve(window.THREE));
        existing.addEventListener("error", reject);
        return;
      }
      const script = document.createElement("script");
      script.src =
        "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
      script.async = true;
      script.dataset.threeCdn = "r128";
      script.onload = () => resolve(window.THREE);
      script.onerror = (err) => reject(err);
      document.head.appendChild(script);
    });
  }
  return threeLoadPromise;
}

/**
 * ============================================================================
 * 2. 20 MECHANICAL KEYCAPS CONFIGURATION (4 Rows x 5 Columns)
 *    Authentic Brand Colors + Pure White Vector Logos
 *    Physical Key Bindings:
 *      Row 1: 1, 2, 3, 4, 5
 *      Row 2: Q, W, E, R, T
 *      Row 3: A, S, D, F, G
 *      Row 4: Z, X, C, V, B
 * ============================================================================
 */
const KEYCAPS_DATA = [
  // Row 1 (Keys 1-5)
  {
    id: "javascript",
    key: "1",
    row: 0,
    col: 0,
    name: "JavaScript",
    category: "Language",
    color: "#F97316",
    pitch: 0.94,
    iconType: "javascript",
  },
  {
    id: "python",
    key: "2",
    row: 0,
    col: 1,
    name: "Python",
    category: "Language",
    color: "#3776AB",
    pitch: 0.98,
    iconType: "python",
  },
  {
    id: "dart",
    key: "3",
    row: 0,
    col: 2,
    name: "Dart",
    category: "Language",
    color: "#0175C2",
    pitch: 1.02,
    iconType: "dart",
  },
  {
    id: "html5",
    key: "4",
    row: 0,
    col: 3,
    name: "HTML5",
    category: "Markup",
    color: "#E34F26",
    pitch: 1.06,
    iconType: "html5",
  },
  {
    id: "css3",
    key: "5",
    row: 0,
    col: 4,
    name: "CSS3",
    category: "Styling",
    color: "#663399",
    pitch: 1.1,
    iconType: "css3",
  },

  // Row 2 (Keys Q-T)
  {
    id: "react",
    key: "Q",
    row: 1,
    col: 0,
    name: "React",
    category: "Framework",
    color: "#06B6D4",
    pitch: 0.92,
    iconType: "react",
  },
  {
    id: "express",
    key: "W",
    row: 1,
    col: 1,
    name: "Express JS",
    category: "Backend",
    color: "#18181B",
    pitch: 0.96,
    iconType: "express",
  },
  {
    id: "flutter",
    key: "E",
    row: 1,
    col: 2,
    name: "Flutter",
    category: "Framework",
    color: "#027DFD",
    pitch: 1.0,
    iconType: "flutter",
  },
  {
    id: "nodejs",
    key: "R",
    row: 1,
    col: 3,
    name: "Node.js",
    category: "Runtime",
    color: "#339933",
    pitch: 1.04,
    iconType: "nodejs",
  },
  {
    id: "fastapi",
    key: "T",
    row: 1,
    col: 4,
    name: "FastAPI",
    category: "Backend",
    color: "#009688",
    pitch: 1.08,
    iconType: "fastapi",
  },

  // Row 3 (Keys A-G)
  {
    id: "postgresql",
    key: "A",
    row: 2,
    col: 0,
    name: "PostgreSQL",
    category: "Database",
    color: "#336791",
    pitch: 0.91,
    iconType: "postgresql",
  },
  {
    id: "mysql",
    key: "S",
    row: 2,
    col: 1,
    name: "MySQL",
    category: "Database",
    color: "#00758F",
    pitch: 0.95,
    iconType: "mysql",
  },
  {
    id: "supabase",
    key: "D",
    row: 2,
    col: 2,
    name: "Supabase",
    category: "Backend",
    color: "#24B47E",
    pitch: 0.99,
    iconType: "supabase",
  },
  {
    id: "git",
    key: "F",
    row: 2,
    col: 3,
    name: "Git",
    category: "Tool",
    color: "#F05032",
    pitch: 1.03,
    iconType: "git",
  },
  {
    id: "github",
    key: "G",
    row: 2,
    col: 4,
    name: "GitHub",
    category: "Tool",
    color: "#171717",
    pitch: 1.07,
    iconType: "github",
  },

  // Row 4 (Keys Z-B)
  {
    id: "vscode",
    key: "Z",
    row: 3,
    col: 0,
    name: "VS Code",
    category: "Tool",
    color: "#007ACC",
    pitch: 0.9,
    iconType: "vscode",
  },
  {
    id: "colab",
    key: "X",
    row: 3,
    col: 1,
    name: "Google Colab",
    category: "AI Tool",
    color: "#E8710A",
    pitch: 0.94,
    iconType: "colab",
  },
  {
    id: "gemini",
    key: "C",
    row: 3,
    col: 2,
    name: "Gemini",
    category: "AI",
    color: "#4E75FF",
    pitch: 0.98,
    iconType: "gemini",
  },
  {
    id: "chatgpt",
    key: "V",
    row: 3,
    col: 3,
    name: "ChatGPT",
    category: "AI",
    color: "#10A37F",
    pitch: 1.04,
    iconType: "chatgpt",
  },
  {
    id: "claude",
    key: "B",
    row: 3,
    col: 4,
    name: "Claude Code",
    category: "AI",
    color: "#D97757",
    pitch: 1.09,
    iconType: "claude",
  },
];

/**
 * Helper to create a centered 2D rounded rectangle THREE.Shape
 */
function createRoundedRectShape(THREE, width, height, radius) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

/**
 * Web Audio API mechanical "thock" synthesizer (zero external audio files)
 */
function createThockPlayer() {
  let audioCtx = null;

  return (pitch = 1.0, intensity = 1.0) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioCtx) audioCtx = new AudioCtx();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const jitter = pitch * (0.97 + Math.random() * 0.06);

      // Deep PBT keycap bottom-out thock
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(195 * jitter, now);
      osc.frequency.exponentialRampToValueAtTime(54 * jitter, now + 0.05);

      gain.gain.setValueAtTime(0.24 * intensity, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.058);

      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + 0.062);

      // Tactile switch transient click
      const bufLen = Math.floor(audioCtx.sampleRate * 0.018);
      const buf = audioCtx.createBuffer(1, bufLen, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufLen; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufLen * 0.28));
      }

      const noise = audioCtx.createBufferSource();
      noise.buffer = buf;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(2200 * jitter, now);
      filter.Q.setValueAtTime(1.5, now);

      const nGain = audioCtx.createGain();
      nGain.gain.setValueAtTime(0.15 * intensity, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.02);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(audioCtx.destination);
      noise.start(now);
    } catch {
      // Ignore audio errors prior to user gesture
    }
  };
}

/**
 * Builds a realistic sculpted PBT mechanical keycap geometry:
 * tapered trapezoidal profile with rounded corners and smooth top bevels.
 */
function createSculptedKeycapGeometry(THREE) {
  const baseShape = createRoundedRectShape(THREE, 0.86, 0.86, 0.14);
  const geo = new THREE.ExtrudeGeometry(baseShape, {
    depth: 0.36,
    steps: 6,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.075,
    bevelSegments: 5,
    curveSegments: 14,
  });

  // Rotate so extrusion runs vertically along +Y (bottom near 0, top near 0.52)
  geo.rotateX(-Math.PI / 2);
  geo.computeBoundingBox();
  const minY = geo.boundingBox.min.y;
  const maxY = geo.boundingBox.max.y;
  const height = maxY - minY;

  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i) - minY; // Shift bottom to Y = 0
    const z = pos.getZ(i);
    const t = Math.max(0, Math.min(1, y / height));

    // Trapezoidal inward taper from sturdy base to ergonomic sculpted top
    const taper = 1 - 0.165 * Math.pow(t, 0.88);
    pos.setXYZ(i, x * taper, y, z * taper);
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  geo.computeBoundingBox();
  return { geometry: geo, topY: geo.boundingBox.max.y };
}

/**
 * Helper to draw an SVG path string normalized from a 24x24 viewBox
 * onto the 512x512 keycap CanvasTexture in pure solid white (#FFFFFF).
 */
function drawSvgPath24(ctx, d, scale = 12.2, offsetX = 0, offsetY = 0) {
  ctx.save();
  ctx.translate(256 + offsetX, 256 + offsetY);
  ctx.scale(scale, scale);
  ctx.translate(-12, -12);
  const p = new Path2D(d);
  ctx.fill(p);
  ctx.restore();
}

/**
 * Generates a high-resolution (512x512) transparent CanvasTexture for a keycap's
 * top face featuring an authentic, crisp pure white (#FFFFFF) official brand logo.
 */
function createKeycapTopTexture(THREE, skill) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");

  ctx.clearRect(0, 0, size, size);

  // Subtle sculpted concave keycap dish shading
  const dishGrad = ctx.createRadialGradient(
    size * 0.46,
    size * 0.42,
    size * 0.04,
    size * 0.5,
    size * 0.5,
    size * 0.48
  );
  dishGrad.addColorStop(0, "rgba(255, 255, 255, 0.10)");
  dishGrad.addColorStop(0.65, "rgba(255, 255, 255, 0.0)");
  dishGrad.addColorStop(1, "rgba(0, 0, 0, 0.12)");
  ctx.fillStyle = dishGrad;
  ctx.fillRect(0, 0, size, size);

  // Pure white ink for every official brand logo
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  switch (skill.iconType) {
    case "javascript": {
      // Official corner-aligned JS square badge in pure white
      ctx.save();
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.roundRect(102, 102, 308, 308, 30);
      ctx.stroke();
      ctx.font = '800 176px "Space Grotesk", "Inter", system-ui, sans-serif';
      ctx.textAlign = "right";
      ctx.textBaseline = "bottom";
      ctx.fillText("JS", 386, 396);
      ctx.restore();
      break;
    }

    case "python": {
      // Official interlocking two-snake Python logo in pure white
      const pythonPath =
        "M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85c.578 0 1.046.47 1.046 1.052 0 .581-.468 1.051-1.046 1.051-.579 0-1.046-.47-1.046-1.051 0-.582.467-1.052 1.046-1.052zm3.378 22.15c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121s3.9.445 3.9-5.735c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85c-.578 0-1.046-.47-1.046-1.052 0-.581.468-1.051 1.046-1.051.579 0 1.046.47 1.046 1.051 0 .582-.467 1.052-1.046 1.052z";
      drawSvgPath24(ctx, pythonPath, 13.0);
      break;
    }

    case "dart": {
      // Official folded Dart arrow/diamond logo in pure white
      ctx.save();
      ctx.translate(256, 256);
      ctx.scale(1.12, 1.12);

      // Upper-left folded wing
      ctx.beginPath();
      ctx.moveTo(-98, -98);
      ctx.lineTo(14, -98);
      ctx.lineTo(108, -4);
      ctx.lineTo(108, 22);
      ctx.lineTo(-10, -96);
      ctx.closePath();

      // Main upper diamond facet
      ctx.beginPath();
      ctx.moveTo(-92, -92);
      ctx.lineTo(28, -92);
      ctx.lineTo(112, -8);
      ctx.lineTo(112, 74);
      ctx.lineTo(44, 74);
      ctx.lineTo(-92, -62);
      ctx.closePath();
      ctx.fill();

      // Lower folded triangle facet
      ctx.beginPath();
      ctx.moveTo(-102, -74);
      ctx.lineTo(-102, 26);
      ctx.lineTo(-10, 116);
      ctx.lineTo(80, 116);
      ctx.lineTo(80, 88);
      ctx.lineTo(36, 88);
      ctx.closePath();
      ctx.fill();

      // Clean diagonal crease cutout to accentuate 3D fold
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(-110, -86);
      ctx.lineTo(44, 68);
      ctx.lineTo(120, 68);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case "html5": {
      // Official HTML5 shield with crisp '5' cutout in pure white
      const html5Path =
        "M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0zm7.031 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z";
      drawSvgPath24(ctx, html5Path, 13.4);
      break;
    }

    case "css3": {
      // Official CSS3 shield with crisp '3' cutout in pure white
      const css3Path =
        "M1.5 0h21l-1.91 21.563L11.977 24l-8.565-2.438L1.5 0zm17.09 4.413L5.41 4.41l.213 2.622 10.125.002-.255 2.716h-6.64l.24 2.573h6.182l-.366 3.523-2.91.804-2.956-.81-.188-2.11h-2.61l.29 3.855L12 19.288l5.373-1.53L18.59 4.414z";
      drawSvgPath24(ctx, css3Path, 13.4);
      break;
    }

    case "react": {
      // Official React 3-orbit atom + central nucleus in pure white
      ctx.save();
      ctx.translate(256, 256);
      ctx.lineWidth = 17;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.rotate((i * Math.PI) / 3);
        ctx.beginPath();
        ctx.ellipse(0, 0, 152, 58, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 29, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case "express": {
      // Official clean, sleek geometric 'ex' Express.js logotype in pure white
      ctx.save();
      ctx.translate(256, 256);
      ctx.font = '300 228px "Inter", "Space Grotesk", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("ex", -2, 8);
      ctx.restore();
      break;
    }

    case "flutter": {
      // Official Flutter double-chevron 'F' logo in pure white
      const flutterPath =
        "M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.37z";
      drawSvgPath24(ctx, flutterPath, 13.2);
      break;
    }

    case "nodejs": {
      // Official Node.js hexagon emblem with bold JS mark in pure white
      ctx.save();
      ctx.translate(256, 256);
      ctx.lineWidth = 22;
      ctx.beginPath();
      const r = 152;
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 2;
        const x = Math.cos(angle) * r;
        const y = Math.sin(angle) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();

      ctx.font = '800 118px "Space Grotesk", "Inter", system-ui, sans-serif';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("JS", 0, 8);
      ctx.restore();
      break;
    }

    case "fastapi": {
      // Official FastAPI solid white circle with crisp lightning bolt cutout
      const fastapiPath =
        "M12 0C5.375 0 0 5.375 0 12c0 6.627 5.375 12 12 12 6.626 0 12-5.373 12-12 0-6.625-5.374-12-12-12zm-.624 21.62v-7.528H7.19L13.203 2.38v7.528h4.029L11.376 21.62z";
      drawSvgPath24(ctx, fastapiPath, 13.2);
      break;
    }

    case "postgresql": {
      // Recognizable Slonik elephant head silhouette in pure white
      ctx.save();
      ctx.translate(256, 258);
      ctx.scale(1.06, 1.06);

      // Left & right sweeping ears + domed head
      ctx.beginPath();
      ctx.moveTo(0, -118);
      ctx.bezierCurveTo(66, -124, 132, -88, 134, -18);
      ctx.bezierCurveTo(136, 42, 92, 84, 52, 62);
      ctx.bezierCurveTo(42, 108, 30, 138, 6, 146);
      ctx.bezierCurveTo(-16, 152, -32, 136, -24, 118);
      ctx.bezierCurveTo(-18, 106, -4, 106, -4, 88);
      ctx.bezierCurveTo(-4, 68, -22, 64, -38, 72);
      ctx.bezierCurveTo(-86, 94, -134, 48, -134, -16);
      ctx.bezierCurveTo(-134, -88, -68, -124, 0, -118);
      ctx.closePath();
      ctx.fill();

      // Cutout eyes, forehead arch & tusks for instant Slonik recognition
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(-44, -22, 13, 0, Math.PI * 2);
      ctx.arc(44, -22, 13, 0, Math.PI * 2);
      ctx.fill();

      ctx.lineWidth = 11;
      // Ear separation creases
      ctx.beginPath();
      ctx.moveTo(-78, -56);
      ctx.quadraticCurveTo(-92, 6, -54, 44);
      ctx.moveTo(78, -56);
      ctx.quadraticCurveTo(92, 6, 54, 44);
      ctx.stroke();

      // Curved tusk accents
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(-30, 28);
      ctx.quadraticCurveTo(-52, 54, -28, 76);
      ctx.moveTo(30, 28);
      ctx.quadraticCurveTo(52, 54, 28, 76);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case "mysql": {
      // Iconic leaping MySQL dolphin silhouette in pure white
      ctx.save();
      ctx.translate(256, 260);
      ctx.scale(1.08, 1.08);
      ctx.beginPath();
      // Snout / beak
      ctx.moveTo(-128, 42);
      ctx.quadraticCurveTo(-104, 14, -78, 6);
      // Forehead & arched back
      ctx.bezierCurveTo(-68, -58, -14, -104, 54, -86);
      // Dorsal fin
      ctx.lineTo(86, -116);
      ctx.quadraticCurveTo(88, -76, 74, -56);
      // Tail arch
      ctx.bezierCurveTo(118, -28, 128, 34, 96, 84);
      // Tail flukes
      ctx.lineTo(132, 98);
      ctx.quadraticCurveTo(96, 114, 72, 98);
      ctx.lineTo(62, 128);
      ctx.quadraticCurveTo(46, 98, 60, 74);
      // Belly sweep
      ctx.bezierCurveTo(78, 32, 60, -18, 14, -26);
      // Pectoral fin
      ctx.lineTo(-10, 22);
      ctx.quadraticCurveTo(-24, -4, -18, -22);
      // Lower jaw
      ctx.bezierCurveTo(-52, -16, -86, 18, -106, 48);
      ctx.quadraticCurveTo(-120, 52, -128, 42);
      ctx.closePath();
      ctx.fill();

      // Eye cutout
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(-58, -18, 8.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    case "supabase": {
      // Official Supabase lightning bolt logo in pure white
      const supabasePath =
        "M21.362 9.354H12V.396a.396.396 0 0 0-.716-.233L2.203 12.424l-.401.562a1.04 1.04 0 0 0 .836 1.659H12v8.959a.396.396 0 0 0 .716.233l9.081-12.261.401-.562a1.04 1.04 0 0 0-.836-1.66z";
      drawSvgPath24(ctx, supabasePath, 13.4);
      break;
    }

    case "git": {
      // Official Git diamond with branching nodes cutout in pure white
      const gitPath =
        "M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.655 2.658c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.18.387-.316.605-.406V8.835c-.217-.091-.424-.222-.6-.401-.545-.545-.676-1.342-.396-2.009L7.636 3.7.45 10.881c-.6.605-.6 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.43-10.43c.605-.603.605-1.582 0-2.187";
      drawSvgPath24(ctx, gitPath, 13.2);
      break;
    }

    case "github": {
      // Official GitHub Octocat silhouette in pure white
      const githubPath =
        "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";
      drawSvgPath24(ctx, githubPath, 13.4);
      break;
    }

    case "vscode": {
      // Official VS Code folded infinity ribbon logo in pure white
      const vscodePath =
        "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z";
      drawSvgPath24(ctx, vscodePath, 13.2);
      break;
    }

    case "colab": {
      // Official Google Colab interlocking 'CO' infinity loop logo in pure white
      ctx.save();
      ctx.translate(256, 256);
      ctx.lineWidth = 34;

      // Left 'C' ring
      ctx.beginPath();
      ctx.arc(-64, 0, 74, 0.45, Math.PI * 2 - 0.45);
      ctx.stroke();

      // Right interlocking 'O/C' ring
      ctx.beginPath();
      ctx.arc(64, 0, 74, Math.PI + 0.45, Math.PI * 3 - 0.45);
      ctx.stroke();

      // Upper-right & lower-left woven connector arcs
      ctx.beginPath();
      ctx.arc(64, 0, 74, -0.45, 0.45);
      ctx.stroke();
      ctx.restore();
      break;
    }

    case "gemini": {
      // Official Gemini 4-pointed curved sparkle star logo in pure white
      const geminiPath =
        "M12 0C12 6.627 6.627 12 0 12c6.627 0 12 5.373 12 12 0-6.627 5.373-12 12-12-6.627 0-12-5.373-12-12z";
      drawSvgPath24(ctx, geminiPath, 13.8);
      break;
    }

    case "chatgpt": {
      // Official OpenAI / ChatGPT 6-petal hexagonal interlocking knot in pure white
      const openaiPath =
        "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z";
      drawSvgPath24(ctx, openaiPath, 13.4);
      break;
    }

    case "claude": {
      // Official Anthropic / Claude 12-ray starburst spark logo in pure white
      ctx.save();
      ctx.translate(256, 256);
      const rayAngles = [
        -90, -60, -28, 2, 32, 62, 92, 122, 152, 182, 212, 240,
      ];
      const rayLengths = [
        156, 138, 154, 134, 156, 140, 154, 136, 156, 138, 154, 134,
      ];
      for (let i = 0; i < rayAngles.length; i++) {
        ctx.save();
        ctx.rotate((rayAngles[i] * Math.PI) / 180);
        const len = rayLengths[i];
        ctx.beginPath();
        ctx.moveTo(0, -14);
        ctx.lineTo(len, -7);
        ctx.arc(len, 0, 7, -Math.PI / 2, Math.PI / 2);
        ctx.lineTo(0, 14);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
      // Solid rounded core connecting rays cleanly
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      break;
    }

    default:
      break;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a seamless repeating GTA VI Vice City sunset neon gradient texture
 * (magenta #ff2a85 -> sunset orange #ff7b00 -> synthwave purple #9d4edd -> Miami cyan #00f0ff)
 * for smooth LED rim & switch-plate cycling.
 */
function createViceCityGradientTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 64;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 512, 0);
  grad.addColorStop(0.0, "#ff2a85"); // Neon Magenta
  grad.addColorStop(0.25, "#ff7b00"); // Vice City Sunset Orange
  grad.addColorStop(0.5, "#9d4edd"); // Synthwave Purple
  grad.addColorStop(0.75, "#00f0ff"); // Miami Cyan
  grad.addColorStop(1.0, "#ff2a85"); // Seamless loop back to Magenta

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 64);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an understated RGB / Vice City sunset gradient texture for the
 * recessed inner switch-plate underglow rim.
 */
function createUnderglowTexture(THREE) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0.0, "#ff7e5f");
  grad.addColorStop(0.35, "#ec4899");
  grad.addColorStop(0.7, "#a855f7");
  grad.addColorStop(1.0, "#38bdf8");

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * ============================================================================
 * 5. REUSABLE STANDALONE 3D MECHANICAL KEYBOARD COMPONENT
 *    Props:
 *      - onKeyHover(skill | null) : Called whenever hovered keycap changes
 *      - onKeyPress(skill)        : Called on keycap click or physical keypress
 *      - className                : Optional CSS classes for wrapper div
 *      - style                    : Optional inline styles for wrapper div
 * ============================================================================
 */
export function Keyboard3D({
  onKeyHover,
  onKeyPress,
  className = "",
  style = {},
}) {
  const containerRef = useRef(null);
  const onKeyHoverRef = useRef(onKeyHover);
  const onKeyPressRef = useRef(onKeyPress);

  useEffect(() => {
    onKeyHoverRef.current = onKeyHover;
  }, [onKeyHover]);

  useEffect(() => {
    onKeyPressRef.current = onKeyPress;
  }, [onKeyPress]);

  useEffect(() => {
    let isDisposed = false;
    let cleanupFn = null;

    loadThree()
      .then((THREE) => {
        if (isDisposed || !containerRef.current) return;

        const container = containerRef.current;
        const playThock = createThockPlayer();

        // --------------------------------------------------------------------
        // A. SCENE, RESPONSIVE CAMERA & 100% TRANSPARENT WEBGL RENDERER
        // --------------------------------------------------------------------
        const getSize = () => ({
          width: container.clientWidth || window.innerWidth || 800,
          height: container.clientHeight || window.innerHeight || 600,
        });

        const { width: initW, height: initH } = getSize();
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(36, initW / initH, 0.1, 100);

        const updateCameraDistance = (w, h) => {
          const aspect = w / Math.max(1, h);
          camera.aspect = aspect;
          // Pull camera back gracefully on narrow / portrait viewports
          const dist = aspect < 0.85 ? 13.8 : aspect < 1.25 ? 11.4 : 9.8;
          camera.position.set(0, 0.35, dist);
          camera.lookAt(0, 0, 0);
          camera.updateProjectionMatrix();
        };
        updateCameraDistance(initW, initH);

        const renderer = new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
        renderer.setSize(initW, initH);
        renderer.setClearColor(0x000000, 0);
        renderer.domElement.style.display = "block";
        renderer.domElement.style.width = "100%";
        renderer.domElement.style.height = "100%";
        renderer.domElement.style.cursor = "default";
        renderer.domElement.style.touchAction = "pan-y";

        container.innerHTML = "";
        container.appendChild(renderer.domElement);

        // --------------------------------------------------------------------
        // B. STUDIO + SUBTLE GTA VI VICE CITY RIM LIGHTING
        //    Clean white overhead softbox keeps brand colors & white logos true
        // --------------------------------------------------------------------
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.42);
        scene.add(ambientLight);

        // Clean white overhead studio softbox
        const softboxLight = new THREE.DirectionalLight(0xffffff, 1.08);
        softboxLight.position.set(0.5, 11.0, 7.5);
        scene.add(softboxLight);

        const hemiLight = new THREE.HemisphereLight(0xffffff, 0x161224, 0.42);
        scene.add(hemiLight);

        // Subtle GTA VI left rim light (Vice City sunset orange + neon pink)
        const leftPinkRim = new THREE.PointLight(0xff2a85, 1.35, 18);
        leftPinkRim.position.set(-6.0, 2.0, -3.5);
        scene.add(leftPinkRim);

        const leftOrangeRim = new THREE.PointLight(0xff7b00, 1.0, 16);
        leftOrangeRim.position.set(-5.2, -1.8, 3.8);
        scene.add(leftOrangeRim);

        // Subtle GTA VI right rim light (Miami cyan + synthwave purple)
        const rightCyanRim = new THREE.PointLight(0x00f0ff, 1.2, 18);
        rightCyanRim.position.set(6.0, 2.2, -3.5);
        scene.add(rightCyanRim);

        const rightPurpleRim = new THREE.PointLight(0x9d4edd, 1.0, 16);
        rightPurpleRim.position.set(5.4, -2.0, 3.6);
        scene.add(rightPurpleRim);

        // --------------------------------------------------------------------
        // C. MATTE ANODIZED BLACK CHASSIS (#0c0c10) + GTA VI LED ACCENTS
        // --------------------------------------------------------------------
        const keyboardRoot = new THREE.Group();
        scene.add(keyboardRoot);

        // Dispose tracking
        const geometries = [];
        const materials = [];
        const textures = [];

        const cols = 5;
        const rows = 4;
        const pitchStep = 1.14; // Distance between keycap centers
        const chassisW = cols * pitchStep + 0.72;
        const chassisD = rows * pitchStep + 0.72;

        // 1. Matte Anodized Black Aluminum Case (#0c0c10) with Beveled Edges
        const baseShape = createRoundedRectShape(THREE, chassisW, chassisD, 0.36);
        const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
          depth: 0.46,
          bevelEnabled: true,
          bevelThickness: 0.09,
          bevelSize: 0.085,
          bevelSegments: 5,
          curveSegments: 16,
        });
        baseGeo.rotateX(Math.PI / 2);
        baseGeo.translate(0, 0.04, 0);
        geometries.push(baseGeo);

        const chassisMat = new THREE.MeshPhysicalMaterial({
          color: 0x0c0c10,
          metalness: 0.62,
          roughness: 0.42,
          clearcoat: 0.18,
          clearcoatRoughness: 0.48,
        });
        materials.push(chassisMat);

        const chassisMesh = new THREE.Mesh(baseGeo, chassisMat);
        keyboardRoot.add(chassisMesh);

        // 2. Flowing GTA VI Neon LED Light-Bar Strip along Chamfered Outer Rim
        const viceTex = createViceCityGradientTexture(THREE);
        textures.push(viceTex);

        const ledRimOuter = createRoundedRectShape(
          THREE,
          chassisW + 0.2,
          chassisD + 0.2,
          0.42
        );
        const ledRimHole = createRoundedRectShape(
          THREE,
          chassisW + 0.08,
          chassisD + 0.08,
          0.36
        );
        ledRimOuter.holes.push(ledRimHole);

        const ledRimGeo = new THREE.ExtrudeGeometry(ledRimOuter, {
          depth: 0.055,
          bevelEnabled: false,
          curveSegments: 16,
        });
        ledRimGeo.rotateX(Math.PI / 2);
        ledRimGeo.translate(0, -0.31, 0);
        // Normalize UVs across chassis width so the Vice City gradient wraps cleanly
        const rimUV = ledRimGeo.attributes.uv;
        for (let i = 0; i < rimUV.count; i++) {
          rimUV.setXY(
            i,
            (rimUV.getX(i) + chassisW / 2) / chassisW,
            (rimUV.getY(i) + chassisD / 2) / chassisD
          );
        }
        rimUV.needsUpdate = true;
        geometries.push(ledRimGeo);

        const ledRimMat = new THREE.MeshBasicMaterial({
          map: viceTex,
          transparent: true,
          opacity: 0.72,
        });
        materials.push(ledRimMat);

        const ledRimMesh = new THREE.Mesh(ledRimGeo, ledRimMat);
        keyboardRoot.add(ledRimMesh);

        // 3. Recessed Matte Black Switch Plate
        const plateShape = createRoundedRectShape(
          THREE,
          chassisW - 0.36,
          chassisD - 0.36,
          0.22
        );
        const plateGeo = new THREE.ExtrudeGeometry(plateShape, {
          depth: 0.06,
          bevelEnabled: false,
          curveSegments: 12,
        });
        plateGeo.rotateX(Math.PI / 2);
        plateGeo.translate(0, 0.145, 0);
        geometries.push(plateGeo);

        const plateMat = new THREE.MeshStandardMaterial({
          color: 0x07070a,
          metalness: 0.35,
          roughness: 0.78,
        });
        materials.push(plateMat);

        const plateMesh = new THREE.Mesh(plateGeo, plateMat);
        keyboardRoot.add(plateMesh);

        // 4. Faint Vice City Switch-Plate Illumination Peeking Between Keycap Gaps
        const switchGlowGeo = new THREE.PlaneGeometry(
          chassisW - 0.44,
          chassisD - 0.44
        );
        switchGlowGeo.rotateX(-Math.PI / 2);
        switchGlowGeo.translate(0, 0.151, 0);
        geometries.push(switchGlowGeo);

        const switchGlowMat = new THREE.MeshBasicMaterial({
          map: viceTex,
          transparent: true,
          opacity: 0.14,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        materials.push(switchGlowMat);

        const switchGlowMesh = new THREE.Mesh(switchGlowGeo, switchGlowMat);
        keyboardRoot.add(switchGlowMesh);

        // Thin chamfered top-inner neon accent frame around keycap bed
        const innerStripOuter = createRoundedRectShape(
          THREE,
          chassisW - 0.24,
          chassisD - 0.24,
          0.26
        );
        const innerStripHole = createRoundedRectShape(
          THREE,
          chassisW - 0.34,
          chassisD - 0.34,
          0.21
        );
        innerStripOuter.holes.push(innerStripHole);

        const glowGeo = new THREE.ShapeGeometry(innerStripOuter, 16);
        glowGeo.rotateX(-Math.PI / 2);
        glowGeo.translate(0, 0.154, 0);
        const innerUV = glowGeo.attributes.uv;
        for (let i = 0; i < innerUV.count; i++) {
          innerUV.setXY(
            i,
            (innerUV.getX(i) + chassisW / 2) / chassisW,
            (innerUV.getY(i) + chassisD / 2) / chassisD
          );
        }
        innerUV.needsUpdate = true;
        geometries.push(glowGeo);

        const glowMat = new THREE.MeshBasicMaterial({
          map: viceTex,
          transparent: true,
          opacity: 0.38,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        materials.push(glowMat);

        const glowRimMesh = new THREE.Mesh(glowGeo, glowMat);
        keyboardRoot.add(glowRimMesh);

        // Subtle matte rubber feet under chassis (visible when rotated 360°)
        const footGeo = new THREE.CylinderGeometry(0.16, 0.18, 0.06, 16);
        geometries.push(footGeo);
        const footMat = new THREE.MeshStandardMaterial({
          color: 0x050507,
          roughness: 0.92,
          metalness: 0.08,
        });
        materials.push(footMat);

        const footOffsets = [
          [-chassisW / 2 + 0.5, -0.51, -chassisD / 2 + 0.5],
          [chassisW / 2 - 0.5, -0.51, -chassisD / 2 + 0.5],
          [-chassisW / 2 + 0.5, -0.51, chassisD / 2 - 0.5],
          [chassisW / 2 - 0.5, -0.51, chassisD / 2 - 0.5],
        ];
        footOffsets.forEach(([fx, fy, fz]) => {
          const foot = new THREE.Mesh(footGeo, footMat);
          foot.position.set(fx, fy, fz);
          keyboardRoot.add(foot);
        });

        // --------------------------------------------------------------------
        // D. 20 SCULPTED TAPERED 3D PBT KEYCAPS WITH PURE WHITE BRAND LOGOS
        // --------------------------------------------------------------------
        const { geometry: keycapBodyGeo, topY: keycapTopY } =
          createSculptedKeycapGeometry(THREE);
        geometries.push(keycapBodyGeo);

        // Flush top decal plane sized to fit the tapered PBT top face cleanly
        const decalGeo = new THREE.PlaneGeometry(0.74, 0.74);
        decalGeo.rotateX(-Math.PI / 2);
        geometries.push(decalGeo);

        const keycapEntries = [];
        const raycastMeshes = [];
        const keyMapByChar = new Map();

        const REST_Y = 0.155;

        KEYCAPS_DATA.forEach((skill) => {
          const group = new THREE.Group();
          const x = (skill.col - (cols - 1) / 2) * pitchStep;
          const z = (skill.row - (rows - 1) / 2) * pitchStep;
          group.position.set(x, REST_Y, z);

          const bodyMat = new THREE.MeshPhysicalMaterial({
            color: new THREE.Color(skill.color),
            emissive: new THREE.Color(skill.color),
            emissiveIntensity: 0.025,
            metalness: 0.06,
            roughness: 0.42,
            clearcoat: 0.25,
            clearcoatRoughness: 0.38,
          });
          materials.push(bodyMat);

          const bodyMesh = new THREE.Mesh(keycapBodyGeo, bodyMat);
          bodyMesh.userData.skillId = skill.id;
          group.add(bodyMesh);

          const topTex = createKeycapTopTexture(THREE, skill);
          textures.push(topTex);

          const decalMat = new THREE.MeshBasicMaterial({
            map: topTex,
            transparent: true,
            depthWrite: false,
            polygonOffset: true,
            polygonOffsetFactor: -1,
          });
          materials.push(decalMat);

          const decalMesh = new THREE.Mesh(decalGeo, decalMat);
          decalMesh.position.y = keycapTopY + 0.003;
          decalMesh.userData.skillId = skill.id;
          group.add(decalMesh);

          keyboardRoot.add(group);
          raycastMeshes.push(bodyMesh, decalMesh);

          const entry = {
            skill,
            group,
            bodyMat,
            // Spring physics state (positive = depressed down, negative = lifted on hover)
            depth: 0,
            vel: 0,
            targetDepth: 0,
            emissiveCurrent: 0.05,
            // Entrance ripple cascade state
            entranceProgress: 0,
            entranceDelay: (skill.row + skill.col) * 0.055 + 0.12,
            entranceScale: 0.001,
            // Interaction flags
            isHovered: false,
            isPhysicalHeld: false,
            clickHoldUntil: 0,
          };

          // Start hidden below plate for entrance ripple pop-in
          group.scale.setScalar(0.001);
          keycapEntries.push(entry);
          keyMapByChar.set(skill.key.toLowerCase(), entry);
        });

        const entryById = new Map(keycapEntries.map((e) => [e.skill.id, e]));

        // --------------------------------------------------------------------
        // E. INTERACTION STATE: 360° DRAG + INERTIA + RAYCAST + KEYBOARD
        // --------------------------------------------------------------------
        const DEFAULT_ROT = { x: 0.66, y: -0.42, z: 0.14 };

        // Start slightly pitched & zoomed back for smooth mount glide-in
        const rotState = {
          x: DEFAULT_ROT.x + 0.45,
          y: DEFAULT_ROT.y - 0.55,
          z: DEFAULT_ROT.z,
          velX: 0,
          velY: 0,
          isResetting: true,
        };

        let hoveredEntry = null;
        let pointerInside = false;

        const raycaster = new THREE.Raycaster();
        const pointerNDC = new THREE.Vector2(-99, -99);

        const updatePointerNDC = (clientX, clientY) => {
          const rect = renderer.domElement.getBoundingClientRect();
          pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
          pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
        };

        const clearHover = () => {
          if (hoveredEntry) {
            hoveredEntry.isHovered = false;
            hoveredEntry = null;
            if (onKeyHoverRef.current) onKeyHoverRef.current(null);
          }
        };

        const performRaycast = () => {
          if (!pointerInside) {
            clearHover();
            return null;
          }
          raycaster.setFromCamera(pointerNDC, camera);
          const hits = raycaster.intersectObjects(raycastMeshes, false);

          if (hits.length > 0) {
            const hitId = hits[0].object.userData.skillId;
            const nextEntry = entryById.get(hitId) || null;
            if (nextEntry !== hoveredEntry) {
              if (hoveredEntry) hoveredEntry.isHovered = false;
              hoveredEntry = nextEntry;
              if (hoveredEntry) {
                hoveredEntry.isHovered = true;
                // Hover simulates a light press and plays its mechanical thock.
                hoveredEntry.clickHoldUntil = performance.now() + 115;
                hoveredEntry.vel += 3.2;
                playThock(hoveredEntry.skill.pitch, 0.58);
                if (onKeyHoverRef.current) {
                  onKeyHoverRef.current(hoveredEntry.skill);
                }
              } else if (onKeyHoverRef.current) {
                onKeyHoverRef.current(null);
              }
            }
            renderer.domElement.style.cursor = "pointer";
            return hoveredEntry;
          } else {
            clearHover();
            renderer.domElement.style.cursor = "default";
            return null;
          }
        };

        // Pointer Events (Mouse + Touch unified)
        const onPointerDown = (e) => {
          if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") {
            return;
          }
          pointerInside = true;
          updatePointerNDC(e.clientX, e.clientY);
          performRaycast();
        };

        const onPointerMove = (e) => {
          pointerInside = true;
          updatePointerNDC(e.clientX, e.clientY);
          performRaycast();
        };

        const onPointerLeave = () => {
          pointerInside = false;
          clearHover();
          renderer.domElement.style.cursor = "default";
        };

        // Physical Keyboard Support (1-5, Q-T, A-G, Z-B)
        const onKeyDown = (e) => {
          if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
          const tag = document.activeElement?.tagName;
          if (tag === "INPUT" || tag === "TEXTAREA") return;

          const entry = keyMapByChar.get(e.key.toLowerCase());
          if (!entry) return;

          entry.isPhysicalHeld = true;
          entry.vel += 4.8;
          playThock(entry.skill.pitch, 1.0);
          if (onKeyPressRef.current) {
            onKeyPressRef.current(entry.skill);
          }
        };

        const onKeyUp = (e) => {
          const entry = keyMapByChar.get(e.key.toLowerCase());
          if (!entry) return;
          entry.isPhysicalHeld = false;
        };

        renderer.domElement.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointermove", onPointerMove);
        renderer.domElement.addEventListener("pointerleave", onPointerLeave);
        window.addEventListener("keydown", onKeyDown);
        window.addEventListener("keyup", onKeyUp);

        // Responsive Resize Handling
        const handleResize = () => {
          const { width, height } = getSize();
          updateCameraDistance(width, height);
          renderer.setSize(width, height);
        };
        window.addEventListener("resize", handleResize);

        let resizeObserver = null;
        if (typeof ResizeObserver !== "undefined") {
          resizeObserver = new ResizeObserver(handleResize);
          resizeObserver.observe(container);
        }

        // --------------------------------------------------------------------
        // F. 60FPS ANIMATION LOOP (Entrance Wave + Idle Float + Spring Physics)
        // --------------------------------------------------------------------
        const clock = new THREE.Clock();
        const mountTime = performance.now();
        let rafId = 0;

        // Shortest-angle lerp helper so 360° spins reset gracefully
        const shortestAngleDiff = (current, target) => {
          let diff = (target - current) % (Math.PI * 2);
          if (diff > Math.PI) diff -= Math.PI * 2;
          if (diff < -Math.PI) diff += Math.PI * 2;
          return diff;
        };

        const animate = () => {
          rafId = requestAnimationFrame(animate);

          const dt = Math.min(clock.getDelta(), 0.05);
          const nowMs = performance.now();
          const elapsed = (nowMs - mountTime) / 1000;
          const contactExit = Math.max(0, Math.min(1, Number(container.style.getPropertyValue('--contact-exit')) || 0));

          // 1. Mount Entrance Glide-In
          const mountEase = 1 - Math.pow(1 - Math.min(elapsed / 0.9, 1), 3);

          // 2. Rotation Physics: Inertia Damping or Smooth Double-Click Reset
          if (rotState.isResetting) {
            const dx = shortestAngleDiff(rotState.x, DEFAULT_ROT.x);
            const dy = shortestAngleDiff(rotState.y, DEFAULT_ROT.y);
            const dz = shortestAngleDiff(rotState.z, DEFAULT_ROT.z);
            const springLerp = 1 - Math.exp(-6.5 * dt);
            rotState.x += dx * springLerp;
            rotState.y += dy * springLerp;
            rotState.z += dz * springLerp;

            if (
              Math.abs(dx) < 0.002 &&
              Math.abs(dy) < 0.002 &&
              Math.abs(dz) < 0.002 &&
              elapsed > 0.9
            ) {
              rotState.isResetting = false;
            }
          } else {
            rotState.x += rotState.velX;
            rotState.y += rotState.velY;
            const damping = Math.pow(0.92, dt * 60);
            rotState.velX *= damping;
            rotState.velY *= damping;
          }

          // Keep the keyboard steady; only its scroll-driven section transition moves it.
          keyboardRoot.position.y = (1 - mountEase) * -1.4;
          keyboardRoot.rotation.set(rotState.x, rotState.y, rotState.z);

          // Smoothly cycle GTA VI Vice City neon LED gradient along rim & switch plate
          viceTex.offset.x = (elapsed * 0.14) % 1;
          glowMat.opacity = 0.32 + Math.sin(elapsed * 2.2) * 0.06;
          switchGlowMat.opacity = 0.12 + Math.sin(elapsed * 1.8) * 0.025;

          // 4. Per-Keycap Diagonal Wave Entrance + Spring Physics
          const stiffness = 240;
          const dampingCoeff = 19;

          for (let i = 0; i < keycapEntries.length; i++) {
            const entry = keycapEntries[i];

            // Diagonal cascade pop-in
            if (entry.entranceProgress < 1) {
              const t = Math.max(0, (elapsed - entry.entranceDelay) / 0.42);
              if (t >= 1) {
                entry.entranceProgress = 1;
                entry.entranceScale = 1;
              } else if (t > 0) {
                // Back-out overshoot curve for crisp pop-in
                const c1 = 1.70158;
                const c3 = c1 + 1;
                const pop = 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
                entry.entranceProgress = t;
                entry.entranceScale = Math.max(0.001, pop);
              }
            }

            // Target vertical offset: Press = depress (+0.20), Hover = slight lift (-0.055), Rest = 0
            const isPressedNow =
              entry.isPhysicalHeld || nowMs < entry.clickHoldUntil;
            entry.targetDepth = isPressedNow
              ? 0.2
              : entry.isHovered
              ? -0.055
              : 0;

            // Spring-damper integration
            const force =
              (entry.targetDepth - entry.depth) * stiffness -
              entry.vel * dampingCoeff;
            entry.vel += force * dt;
            entry.depth += entry.vel * dt;

            // Clamp so keycap never sinks through chassis or floats too high
            if (entry.depth > 0.25) {
              entry.depth = 0.25;
              entry.vel *= -0.2;
            }
            if (entry.depth < -0.11) {
              entry.depth = -0.11;
              entry.vel *= -0.2;
            }

            const keyExit = Math.max(0, Math.min(1, (contactExit - i * 0.03) / 0.3));
            entry.group.position.y = REST_Y - entry.depth + keyExit * 0.42;
            entry.group.scale.setScalar(entry.entranceScale * (1 - keyExit));

            // Crisp emissive glow response on hover & full press
            const targetEmissive = isPressedNow
              ? 0.3
              : entry.isHovered
              ? 0.16
              : 0.025;
            entry.emissiveCurrent +=
              (targetEmissive - entry.emissiveCurrent) * Math.min(1, dt * 14);
            entry.bodyMat.emissiveIntensity = entry.emissiveCurrent;
          }

          // Keep hover raycast synced if keyboard drifts beneath stationary cursor
          if (pointerInside) {
            performRaycast();
          }

          renderer.render(scene, camera);
        };

        animate();

        // --------------------------------------------------------------------
        // G. CLEANUP & RESOURCE DISPOSAL
        // --------------------------------------------------------------------
        cleanupFn = () => {
          cancelAnimationFrame(rafId);
          renderer.domElement.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("pointermove", onPointerMove);
          renderer.domElement.removeEventListener("pointerleave", onPointerLeave);
          window.removeEventListener("keydown", onKeyDown);
          window.removeEventListener("keyup", onKeyUp);
          window.removeEventListener("resize", handleResize);
          if (resizeObserver) resizeObserver.disconnect();

          geometries.forEach((g) => g.dispose());
          materials.forEach((m) => m.dispose());
          textures.forEach((t) => t.dispose());
          renderer.dispose();

          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        };
      })
      .catch((err) => {
        console.error("Failed to initialize Three.js Keyboard3D:", err);
      });

    return () => {
      isDisposed = true;
      if (cleanupFn) cleanupFn();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{
        width: "100%",
        height: "100%",
        background: "transparent",
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    />
  );
}

/**
 * ============================================================================
 * 6. DEFAULT PREVIEW EXPORT
 *    100% transparent canvas & container — ready to drop onto any background.
 * ============================================================================
 */
export default function App() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        margin: 0,
        padding: 0,
        backgroundColor: "transparent",
        overflow: "hidden",
      }}
    >
      <Keyboard3D />
    </div>
  );
}
