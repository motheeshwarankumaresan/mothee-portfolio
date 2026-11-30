import * as THREE from 'three';

export interface CyberTexturePack {
  floorGrid: THREE.CanvasTexture;
  floorRoughness: THREE.CanvasTexture;
  buildingFacade: THREE.CanvasTexture;
  buildingRoughness: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  dispose: () => void;
}

export function createCyberTexturePack(
  maxAnisotropy: number,
  colors: {
    bg: string;
    grid: string;
    blockFill: string;
    blockStroke: string;
    primary: string;
    secondary: string;
  }
): CyberTexturePack {
  const anisotropy = Math.min(8, Math.max(1, maxAnisotropy));

  // 1. Realistic Urban Asphalt & Cyber District Pavement (512x512 tiled)
  const floorCanvas = document.createElement('canvas');
  floorCanvas.width = 512;
  floorCanvas.height = 512;
  const fCtx = floorCanvas.getContext('2d')!;

  const roughFloorCanvas = document.createElement('canvas');
  roughFloorCanvas.width = 512;
  roughFloorCanvas.height = 512;
  const rfCtx = roughFloorCanvas.getContext('2d')!;

  fCtx.fillStyle = '#141923';
  fCtx.fillRect(0, 0, 512, 512);
  rfCtx.fillStyle = '#c8c8c8'; // ~0.78 roughness asphalt
  rfCtx.fillRect(0, 0, 512, 512);

  // Asphalt aggregate speckle + micro-puddles
  for (let i = 0; i < 2400; i++) {
    const rx = (i * 97 + ((i * 13) % 71)) % 512;
    const ry = (i * 151 + ((i * 29) % 83)) % 512;
    const bright = i % 3 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.16)';
    fCtx.fillStyle = bright;
    fCtx.fillRect(rx, ry, 2, 2);

    if (i % 9 === 0) {
      rfCtx.fillStyle = '#555555'; // damp sheen patches
      rfCtx.fillRect(rx, ry, 6, 6);
    }
  }

  // Subtle architectural tile seams
  fCtx.strokeStyle = colors.grid;
  fCtx.lineWidth = 1.5;
  fCtx.beginPath();
  for (let i = 0; i <= 512; i += 128) {
    fCtx.moveTo(i, 0);
    fCtx.lineTo(i, 512);
    fCtx.moveTo(0, i);
    fCtx.lineTo(512, i);
  }
  fCtx.stroke();

  fCtx.fillStyle = colors.primary;
  fCtx.globalAlpha = 0.16;
  for (let x = 0; x <= 512; x += 256) {
    for (let y = 0; y <= 512; y += 256) {
      fCtx.fillRect(x - 3, y - 3, 6, 6);
    }
  }
  fCtx.globalAlpha = 1;

  const floorGrid = new THREE.CanvasTexture(floorCanvas);
  floorGrid.colorSpace = THREE.SRGBColorSpace;
  floorGrid.wrapS = THREE.RepeatWrapping;
  floorGrid.wrapT = THREE.RepeatWrapping;
  floorGrid.repeat.set(42, 42);
  floorGrid.anisotropy = anisotropy;

  const floorRoughness = new THREE.CanvasTexture(roughFloorCanvas);
  floorRoughness.wrapS = THREE.RepeatWrapping;
  floorRoughness.wrapT = THREE.RepeatWrapping;
  floorRoughness.repeat.set(42, 42);
  floorRoughness.anisotropy = anisotropy;

  // 2. Realistic Curtain-Wall Architectural Skyscraper Facade + Roughness Map
  const bldgCanvas = document.createElement('canvas');
  bldgCanvas.width = 512;
  bldgCanvas.height = 512;
  const bCtx = bldgCanvas.getContext('2d')!;

  const bldgRoughCanvas = document.createElement('canvas');
  bldgRoughCanvas.width = 512;
  bldgRoughCanvas.height = 512;
  const brCtx = bldgRoughCanvas.getContext('2d')!;

  // Concrete spandrel / structural frame
  bCtx.fillStyle = '#1b2434';
  bCtx.fillRect(0, 0, 512, 512);
  brCtx.fillStyle = '#d8d8d8'; // matte concrete (~0.85 roughness)
  brCtx.fillRect(0, 0, 512, 512);

  // Architectural floors (32px story height = 16 stories per tile repeat)
  for (let y = 6; y < 508; y += 32) {
    // Concrete floor slab ledge
    bCtx.fillStyle = '#283449';
    bCtx.fillRect(0, y - 4, 512, 6);

    for (let x = 10; x < 500; x += 22) {
      // Glossy glass pane in roughness map
      brCtx.fillStyle = '#2e2e2e'; // ~0.18 reflective window glass
      brCtx.fillRect(x, y + 3, 16, 21);

      const seed = ((x * 41 + y * 23) % 100) / 100;
      if (seed > 0.84) {
        // Warm amber/office lit room interior
        bCtx.fillStyle = '#f6c873';
        bCtx.globalAlpha = 0.58;
      } else if (seed > 0.7) {
        // Cool cyber monitor / workstation room
        bCtx.fillStyle = colors.primary;
        bCtx.globalAlpha = 0.45;
      } else if (seed > 0.58) {
        // Soft slate office light
        bCtx.fillStyle = '#60a5fa';
        bCtx.globalAlpha = 0.25;
      } else {
        // Dark tinted architectural sky-reflecting glass
        bCtx.fillStyle = '#0d1829';
        bCtx.globalAlpha = 0.95;
      }
      bCtx.fillRect(x, y + 3, 16, 21);

      // Subtle horizontal venetian blind highlight
      bCtx.fillStyle = 'rgba(255,255,255,0.08)';
      bCtx.globalAlpha = 1;
      bCtx.fillRect(x, y + 3, 16, 4);
    }
  }
  bCtx.globalAlpha = 1;

  // Vertical concrete pilasters
  bCtx.fillStyle = '#243044';
  bCtx.fillRect(0, 0, 10, 512);
  bCtx.fillRect(251, 0, 10, 512);
  bCtx.fillRect(502, 0, 10, 512);

  const buildingFacade = new THREE.CanvasTexture(bldgCanvas);
  buildingFacade.colorSpace = THREE.SRGBColorSpace;
  buildingFacade.wrapS = THREE.RepeatWrapping;
  buildingFacade.wrapT = THREE.RepeatWrapping;
  buildingFacade.repeat.set(1.5, 2);
  buildingFacade.anisotropy = anisotropy;

  const buildingRoughness = new THREE.CanvasTexture(bldgRoughCanvas);
  buildingRoughness.wrapS = THREE.RepeatWrapping;
  buildingRoughness.wrapT = THREE.RepeatWrapping;
  buildingRoughness.repeat.set(1.5, 2);
  buildingRoughness.anisotropy = anisotropy;

  // 3. Soft Radial Ground Contact Shadow Texture (128x128)
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sCtx = shadowCanvas.getContext('2d')!;
  const grad = sCtx.createRadialGradient(64, 64, 6, 64, 64, 60);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.82)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.4)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  sCtx.fillStyle = grad;
  sCtx.fillRect(0, 0, 128, 128);

  const contactShadow = new THREE.CanvasTexture(shadowCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;

  return {
    floorGrid,
    floorRoughness,
    buildingFacade,
    buildingRoughness,
    contactShadow,
    dispose: () => {
      floorGrid.dispose();
      floorRoughness.dispose();
      buildingFacade.dispose();
      buildingRoughness.dispose();
      contactShadow.dispose();
    },
  };
}

export function createDistrictSignTexture(
  code: string,
  title: string,
  accentHex: string,
  unlocked: boolean,
  isNear: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.clearRect(0, 0, 512, 128);

  ctx.fillStyle = 'rgba(7, 9, 18, 0.9)';
  ctx.fillRect(16, 12, 480, 104);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = isNear ? 4 : 2.5;
  ctx.strokeRect(16, 12, 480, 104);

  ctx.fillStyle = accentHex;
  ctx.fillRect(16, 12, 18, 6);
  ctx.fillRect(478, 12, 18, 6);
  ctx.fillRect(16, 110, 18, 6);
  ctx.fillRect(478, 110, 18, 6);

  ctx.textAlign = 'center';
  ctx.fillStyle = accentHex;
  ctx.font = '700 22px "JetBrains Mono", monospace';
  ctx.fillText(
    `${code} · ${unlocked ? 'DECRYPTED' : 'LOCKED'}`,
    256,
    46
  );

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '700 26px "JetBrains Mono", monospace';
  ctx.fillText(title, 256, 80);

  if (isNear) {
    ctx.fillStyle = accentHex;
    ctx.font = '600 18px "JetBrains Mono", monospace';
    ctx.fillText(
      unlocked ? '[E] INSPECT DOSSIER' : '[E] BREACH NODE',
      256,
      106
    );
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBillboardTexture(
  headline: string,
  subline: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#080d1a';
  ctx.fillRect(0, 0, 512, 192);

  ctx.strokeStyle = accentHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 176);

  ctx.fillStyle = accentHex;
  ctx.font = '700 42px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillText(headline, 256, 88);

  ctx.fillStyle = '#E2E8F0';
  ctx.font = '600 22px "JetBrains Mono", monospace';
  ctx.fillText(subline, 256, 138);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createInformantSignTexture(
  name: string,
  role: string,
  accentHex: string,
  activated: boolean,
  isNear: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 112;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = 'rgba(7, 11, 20, 0.9)';
  ctx.fillRect(8, 8, 368, 96);
  ctx.strokeStyle = accentHex;
  ctx.lineWidth = isNear ? 3.5 : 2;
  ctx.strokeRect(8, 8, 368, 96);

  ctx.textAlign = 'center';
  ctx.fillStyle = accentHex;
  ctx.font = '700 20px "JetBrains Mono", monospace';
  ctx.fillText(`${name} · ${activated ? 'SYNCED' : role}`, 192, 42);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillText(isNear ? '[E] TALK / INTEL' : 'STREET INFORMANT', 192, 78);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
