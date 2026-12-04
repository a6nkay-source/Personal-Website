import * as THREE from "three";

const FONT = '-apple-system, "SF Pro Display", "Helvetica Neue", Arial, sans-serif';
const MONO = 'ui-monospace, "SF Mono", Menlo, monospace';

function canvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return [c, c.getContext("2d")!] as const;
}

function finish(c: HTMLCanvasElement) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Station header: "STATION 01" + project name. */
export function labelTexture(index: string, name: string, category: string) {
  const [c, x] = canvas(1024, 256);
  x.fillStyle = "rgba(92,225,255,0.9)";
  x.font = `500 30px ${MONO}`;
  x.fillText(`STATION ${index}  ·  ${category.toUpperCase()}`, 8, 52);
  x.fillStyle = "#ffffff";
  x.font = `600 92px ${FONT}`;
  x.fillText(name, 4, 160);
  x.fillStyle = "rgba(92,225,255,0.5)";
  x.fillRect(8, 200, 160, 3);
  return finish(c);
}

/** Soft radial blob used for contact shadows and glows. */
export function radialTexture(inner: string, outer = "rgba(0,0,0,0)") {
  const [c, x] = canvas(128, 128);
  const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, inner);
  gr.addColorStop(1, outer);
  x.fillStyle = gr;
  x.fillRect(0, 0, 128, 128);
  const t = finish(c);
  // Floor glows are seen at grazing angles, where mipmaps collapse the gradient to a flat colour.
  t.generateMipmaps = false;
  t.minFilter = THREE.LinearFilter;
  return t;
}

/** Animated monitor: a scrolling ECG-style trace (illustrative). */
export function createMonitor() {
  const [c, x] = canvas(512, 256);
  const tex = finish(c);
  const trace: number[] = new Array(256).fill(0);
  let k = 0;
  const beat = (p: number) => {
    const m = p % 64;
    if (m === 20) return -10;
    if (m === 22) return 70;
    if (m === 24) return -26;
    if (m > 34 && m < 44) return 12 * Math.sin(((m - 34) / 10) * Math.PI);
    return 0;
  };
  const draw = () => {
    trace.shift();
    trace.push(beat(k++) + (Math.random() - 0.5) * 1.5);
    x.fillStyle = "#031021";
    x.fillRect(0, 0, 512, 256);
    x.strokeStyle = "rgba(92,225,255,0.08)";
    x.lineWidth = 1;
    for (let i = 0; i < 512; i += 32) {
      x.beginPath(); x.moveTo(i, 0); x.lineTo(i, 256); x.stroke();
    }
    for (let j = 0; j < 256; j += 32) {
      x.beginPath(); x.moveTo(0, j); x.lineTo(512, j); x.stroke();
    }
    x.strokeStyle = "#2dd4bf";
    x.lineWidth = 3;
    x.shadowColor = "#2dd4bf";
    x.shadowBlur = 10;
    x.beginPath();
    trace.forEach((v, i) => {
      const px = i * 2;
      const py = 150 - v;
      if (i === 0) x.moveTo(px, py);
      else x.lineTo(px, py);
    });
    x.stroke();
    x.shadowBlur = 0;
    x.fillStyle = "rgba(92,225,255,0.85)";
    x.font = `500 18px ${MONO}`;
    x.fillText("SIMULATED SIGNAL", 18, 32);
    x.fillStyle = "#ffffff";
    x.font = `600 44px ${FONT}`;
    x.fillText(String(72 + Math.round(Math.sin(k / 90) * 3)), 400, 64);
    tex.needsUpdate = true;
  };
  draw();
  return { tex, draw };
}

/** Animated audio display for USCAPES.ai (illustrative concept, no screenshots yet). */
export function createWaveDisplay() {
  const [c, x] = canvas(1024, 640);
  const tex = finish(c);
  const draw = (t: number) => {
    const g = x.createLinearGradient(0, 0, 0, 640);
    g.addColorStop(0, "#0a1834");
    g.addColorStop(1, "#050c1d");
    x.fillStyle = g;
    x.fillRect(0, 0, 1024, 640);
    x.fillStyle = "rgba(92,225,255,0.85)";
    x.font = `500 24px ${MONO}`;
    x.fillText("INPUT · SPEECH + NOISE", 48, 70);
    x.fillText("ASSISTED OUTPUT", 48, 360);
    const wave = (y0: number, noise: number, color: string) => {
      x.strokeStyle = color;
      x.lineWidth = 3;
      x.beginPath();
      for (let i = 0; i <= 928; i += 4) {
        const u = i / 928;
        const env = Math.max(0, Math.sin(u * 9 + t * 1.6)) ** 2;
        const v =
          env * 70 * Math.sin(u * 140 + t * 9) * Math.sin(u * 23 - t * 2) +
          noise * 18 * Math.sin(u * 410 + t * 31) * Math.sin(u * 97 + t * 7);
        if (i === 0) x.moveTo(48 + i, y0 + v);
        else x.lineTo(48 + i, y0 + v);
      }
      x.stroke();
    };
    wave(190, 1, "rgba(169,184,208,0.75)");
    wave(480, 0.08, "#5ce1ff");
    x.fillStyle = "rgba(255,255,255,0.4)";
    x.font = `500 20px ${MONO}`;
    x.fillText("ILLUSTRATIVE CONCEPT", 48, 610);
    tex.needsUpdate = true;
  };
  draw(0);
  return { tex, draw };
}

/** A CT-style slice drawn procedurally: a simulated phantom, not patient data. */
export function scanTexture() {
  const [c, x] = canvas(512, 512);
  x.fillStyle = "#000";
  x.fillRect(0, 0, 512, 512);
  x.save();
  x.translate(256, 256);
  x.fillStyle = "#3a4a5e";
  x.beginPath(); x.ellipse(0, 0, 210, 160, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#0a0f16";
  x.beginPath(); x.ellipse(-82, -10, 72, 105, -0.1, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(82, -10, 72, 105, 0.1, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#d8e4f0";
  x.beginPath(); x.ellipse(0, 112, 22, 20, 0, 0, Math.PI * 2); x.fill();
  x.fillStyle = "#6c7f96";
  x.beginPath(); x.ellipse(14, 20, 46, 40, 0, 0, Math.PI * 2); x.fill();
  x.strokeStyle = "#5ce1ff";
  x.lineWidth = 3;
  x.beginPath(); x.arc(-100, -40, 18, 0, Math.PI * 2); x.stroke();
  x.restore();
  x.strokeStyle = "rgba(92,225,255,0.5)";
  x.lineWidth = 2;
  x.strokeRect(6, 6, 500, 500);
  x.fillStyle = "rgba(92,225,255,0.85)";
  x.font = `500 18px ${MONO}`;
  x.fillText("SIMULATED PHANTOM", 22, 36);
  return finish(c);
}
