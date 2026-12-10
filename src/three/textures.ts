import * as THREE from 'three';
import { GenderType, OutfitId, UniformId } from '../types/game';

function configureColorTexture(tex: THREE.CanvasTexture, maxAniso: number, repeatX = 1, repeatY = 1) {
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = Math.max(1, maxAniso);
  if (repeatX !== 1 || repeatY !== 1) {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
  }
  tex.needsUpdate = true;
  return tex;
}

export function createBrickCourtyardTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#a86954';
  ctx.fillRect(0, 0, 512, 512);

  const cols = 8;
  const rows = 16;
  const w = 512 / cols;
  const h = 512 / rows;

  const tones = ['#b5735c', '#a4644e', '#985c48', '#bf7c64', '#ad6b55'];
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * (w * 0.5);
    for (let c = -1; c <= cols; c++) {
      ctx.fillStyle = tones[(r * 7 + c * 3 + 10) % tones.length];
      ctx.fillRect(c * w + offset + 2, r * h + 2, w - 4, h - 4);
      ctx.fillStyle = 'rgba(255,235,220,0.08)';
      ctx.fillRect(c * w + offset + 2, r * h + 2, w - 4, 3);
    }
  }
  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso, 14, 14);
}

export function createRoadTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#3c424d';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle asphalt grain
  for (let i = 0; i < 2500; i++) {
    const x = (i * 73) % 512;
    const y = (i * 137) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(x, y, 2, 2);
  }

  // Center dashed line
  ctx.fillStyle = '#f8fafc';
  for (let x = 20; x < 512; x += 86) {
    ctx.fillRect(x, 250, 48, 12);
  }
  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso, 8, 1);
}

export function createTurfTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#3f9b2c';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1600; i++) {
    const x = (i * 47) % 256;
    const y = (i * 89) % 256;
    ctx.fillStyle = i % 2 === 0 ? '#4cb335' : '#328221';
    ctx.fillRect(x, y, 3, 3);
  }
  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso, 4, 2);
}

export function createStageCanopySignTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 0, 160);
  grad.addColorStop(0, '#0284c7');
  grad.addColorStop(1, '#0369a1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 160);

  ctx.strokeStyle = '#bae6fd';
  ctx.lineWidth = 5;
  ctx.strokeRect(8, 8, 1008, 144);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('THÀNH CÔNG CỦA HỌC TRÒ LÀ VINH QUANG CỦA NGƯỜI THẦY', 512, 82);

  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso);
}

export function createStageFasciaTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 140;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#881337';
  ctx.fillRect(0, 0, 1024, 140);

  // Gold star top center
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  const cx = 512;
  const cy = 36;
  const outer = 20;
  const inner = 8;
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    if (i === 0) ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
    else ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#fde047';
  ctx.font = 'bold 31px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NƯỚC CỘNG HÒA XÃ HỘI CHỦ NGHĨA VIỆT NAM MUÔN NĂM', 512, 98);

  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso);
}

export function createStageLedTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 1024, 512);
  grad.addColorStop(0, '#0ea5e9');
  grad.addColorStop(0.5, '#38bdf8');
  grad.addColorStop(1, '#22c55e');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Sunburst rays
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(512, 240);
    const a1 = (i * Math.PI) / 6;
    const a2 = a1 + 0.14;
    ctx.lineTo(512 + Math.cos(a1) * 700, 240 + Math.sin(a1) * 700);
    ctx.lineTo(512 + Math.cos(a2) * 700, 240 + Math.sin(a2) * 700);
    ctx.closePath();
    ctx.fill();
  }

  // School crest badge
  ctx.fillStyle = '#facc15';
  ctx.beginPath();
  ctx.arc(512, 85, 40, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.fillStyle = '#dc2626';
  ctx.font = 'bold 24px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('1962', 512, 93);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 26px Outfit, sans-serif';
  ctx.fillText('UBND PHƯỜNG KỲ LỪA · TP. LẠNG SƠN', 512, 160);

  ctx.fillStyle = '#ffffff';
  ctx.font = '800 50px Outfit, sans-serif';
  ctx.fillText('TRƯỜNG THCS HOÀNG VĂN THỤ', 512, 230);

  ctx.fillStyle = '#fef08a';
  ctx.font = '800 64px Outfit, sans-serif';
  ctx.fillText('CHÀO MỪNG TẬP THỂ LỚP 8A3', 512, 330);

  ctx.fillStyle = '#ffffff';
  ctx.font = '600 28px Outfit, sans-serif';
  ctx.fillText('ĐOÀN KẾT · KỶ CƯƠNG · HỌC TỐT · KHỞI NGHIỆP', 512, 415);

  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso);
}

export function createMottoBannerTexture(lines: string[], maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#e7d58b';
  ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 10;
  ctx.strokeRect(10, 10, 236, 492);

  ctx.fillStyle = '#b91c1c';
  ctx.font = 'bold 34px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  const startY = 110;
  const step = 95;
  lines.forEach((line, idx) => {
    ctx.fillText(line, 128, startY + idx * step);
  });

  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso);
}

export function createSignTexture(
  title: string,
  subtitle: string,
  bgColor: string,
  textColor: string,
  maxAniso: number
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, 512, 192);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 8;
  ctx.strokeRect(6, 6, 500, 180);

  ctx.fillStyle = textColor;
  ctx.font = '800 44px Outfit, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 84);

  ctx.fillStyle = '#fef08a';
  ctx.font = '600 24px Outfit, sans-serif';
  ctx.fillText(subtitle, 256, 138);

  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso);
}

export function createUniformTorsoTexture(uniformId: UniformId, maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  if (uniformId === 'green_35') {
    // Image 1: Áo lacoste xanh cốm - cổ bẻ xanh than - 2 cúc trắng - logo ngực
    ctx.fillStyle = '#84cc16'; // Xanh cốm
    ctx.fillRect(0, 0, 512, 512);

    // Subtle fabric texture
    ctx.fillStyle = 'rgba(0,0,0,0.03)';
    for (let y = 0; y < 512; y += 6) {
      ctx.fillRect(0, y, 512, 2);
    }

    // Navy collar (cổ bẻ dệt xanh than)
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(155, 0);
    ctx.lineTo(357, 0);
    ctx.lineTo(335, 76);
    ctx.lineTo(256, 44);
    ctx.lineTo(177, 76);
    ctx.closePath();
    ctx.fill();

    // Placket + 2 white buttons
    ctx.fillStyle = '#65a30d';
    ctx.fillRect(240, 44, 32, 115);
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(256, 82, 7, 0, Math.PI * 2);
    ctx.arc(256, 126, 7, 0, Math.PI * 2);
    ctx.fill();

    // Yellow circular school badge on left chest (viewer right)
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(348, 175, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(348, 172, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 14px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('1962', 348, 205);
  } else if (uniformId === 'white_246') {
    // Image 2: Đồng phục trắng, cổ xanh cốm, khăn quàng đỏ, logo ngực
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 512);

    // Lime-green polo collar
    ctx.fillStyle = '#84cc16';
    ctx.beginPath();
    ctx.moveTo(155, 0);
    ctx.lineTo(357, 0);
    ctx.lineTo(335, 72);
    ctx.lineTo(256, 42);
    ctx.lineTo(177, 72);
    ctx.closePath();
    ctx.fill();

    // Placket
    ctx.fillStyle = '#a3e635';
    ctx.fillRect(242, 42, 28, 105);

    // Red pioneer scarf (Khăn quàng đỏ)
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(190, 26);
    ctx.lineTo(322, 26);
    ctx.lineTo(278, 132);
    ctx.lineTo(256, 265);
    ctx.lineTo(222, 132);
    ctx.closePath();
    ctx.fill();

    // Hanging scarf tails
    ctx.fillStyle = '#b91c1c';
    ctx.beginPath();
    ctx.moveTo(240, 128);
    ctx.lineTo(220, 290);
    ctx.lineTo(246, 290);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(272, 128);
    ctx.lineTo(296, 285);
    ctx.lineTo(268, 285);
    ctx.closePath();
    ctx.fill();

    // Scarf knot
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(236, 98, 40, 32);

    // Left chest crest
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(356, 178, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#65a30d';
    ctx.lineWidth = 4;
    ctx.stroke();
  } else {
    // VIP 8A3 Royal Varsity Jacket
    ctx.fillStyle = '#064e3b';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(200, 0, 112, 512);
    ctx.fillStyle = '#eab308';
    ctx.fillRect(194, 0, 8, 512);
    ctx.fillRect(310, 0, 8, 512);

    ctx.fillStyle = '#facc15';
    ctx.font = '800 44px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('8A3', 385, 190);
    ctx.font = 'bold 20px Outfit, sans-serif';
    ctx.fillText('VIP', 385, 224);
  }

  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso);
}

export function createSleevePatternTexture(
  outfitId: OutfitId,
  maxAniso: number
): THREE.CanvasTexture | null {
  if (
    outfitId !== 'plaid_red_jeans' &&
    outfitId !== 'dior_black_bag' &&
    outfitId !== 'stripe_grey_white'
  ) {
    return null;
  }

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  if (outfitId === 'plaid_red_jeans') {
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    for (let i = 0; i < 256; i += 48) {
      ctx.fillRect(i, 0, 18, 256);
      ctx.fillRect(0, i, 256, 18);
    }
    ctx.fillStyle = 'rgba(248, 250, 252, 0.22)';
    for (let i = 24; i < 256; i += 48) {
      ctx.fillRect(i, 0, 3, 256);
      ctx.fillRect(0, i, 256, 3);
    }
  } else if (outfitId === 'dior_black_bag') {
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 18px serif';
    ctx.textAlign = 'center';
    for (let y = 20; y < 256; y += 34) {
      for (let x = 22; x < 256; x += 48) {
        ctx.save();
        ctx.translate(x + ((y / 34) % 2 === 0 ? 0 : 20), y);
        ctx.rotate(-0.3);
        ctx.fillText('Dior', 0, 0);
        ctx.restore();
      }
    }
  } else if (outfitId === 'stripe_grey_white') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#9ca3af';
    for (let y = 0; y < 256; y += 22) {
      ctx.fillRect(0, y, 256, 11);
    }
  }

  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso);
}

function drawManifestHeartGraphic(
  ctx: CanvasRenderingContext2D,
  accentColor: string,
  customText: string,
  defaultTag: string,
  faceSide: 'front' | 'back'
) {
  // Light heather grey sweatshirt base
  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.22)';
  for (let i = 0; i < 420; i++) {
    const sx = (i * 73) % 512;
    const sy = (i * 137) % 512;
    ctx.fillRect(sx, sy, 3, 3);
  }
  // Crewneck ribbed collar & bottom hem band
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(256, 12, 74, 0.08 * Math.PI, 0.92 * Math.PI);
  ctx.stroke();
  ctx.fillStyle = '#d1d5db';
  ctx.fillRect(0, 466, 512, 46);

  const displayCustom = (customText || '').trim().slice(0, 24) || defaultTag;

  if (faceSide === 'front') {
    // Chest cursive custom name badge on left chest (mirror of user photo)
    ctx.fillStyle = accentColor;
    ctx.textAlign = 'center';
    ctx.save();
    ctx.translate(332, 168);
    ctx.rotate(-0.14);
    ctx.font = 'italic 700 32px Georgia, serif';
    ctx.fillText(displayCustom.slice(0, 18), 0, 0);
    ctx.restore();

    // Subtle tiny heart below neckline
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.arc(248, 108, 7, 0, Math.PI * 2);
    ctx.arc(264, 108, 7, 0, Math.PI * 2);
    ctx.lineTo(256, 124);
    ctx.closePath();
    ctx.fill();
  } else {
    // Iconic warped heart typography on the back: MANIFEST / MORE / LOVE
    ctx.fillStyle = accentColor;
    ctx.textAlign = 'center';

    ctx.save();
    ctx.translate(182, 165);
    ctx.rotate(-0.18);
    ctx.scale(0.9, 1.35);
    ctx.font = '900 44px Outfit, sans-serif';
    ctx.fillText('MANI', 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(330, 165);
    ctx.rotate(0.18);
    ctx.scale(0.9, 1.35);
    ctx.font = '900 44px Outfit, sans-serif';
    ctx.fillText('FEST', 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(256, 258);
    ctx.scale(1.18, 1.25);
    ctx.font = '900 66px Outfit, sans-serif';
    ctx.fillText('MORE', 0, 0);
    ctx.restore();

    ctx.save();
    ctx.translate(256, 336);
    ctx.scale(0.95, 1.15);
    ctx.font = '900 58px Outfit, sans-serif';
    ctx.fillText('LOVE', 0, 0);
    ctx.restore();

    // Small heart tip under LOVE + user's custom couple name
    ctx.beginPath();
    ctx.moveTo(222, 350);
    ctx.lineTo(290, 350);
    ctx.lineTo(256, 386);
    ctx.closePath();
    ctx.fill();

    ctx.font = 'italic 700 28px Georgia, serif';
    ctx.fillText(displayCustom, 256, 434);
  }
}

export function createOutfitTorsoTexture(
  outfitId: OutfitId,
  maxAniso: number,
  customText = '',
  faceSide: 'front' | 'back' = 'front'
): THREE.CanvasTexture {
  if (outfitId === 'school_uniform') {
    return createUniformTorsoTexture('white_246', maxAniso);
  }

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  if (outfitId === 'street_hoodie') {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 512, 512);
    // Orange chest stripe + pocket + 8A3 print
    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, 140, 512, 46);
    ctx.fillStyle = '#334155';
    ctx.beginPath();
    ctx.roundRect(120, 310, 272, 140, 22);
    ctx.fill();
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(228, 30);
    ctx.lineTo(228, 128);
    ctx.moveTo(284, 30);
    ctx.lineTo(284, 128);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 44px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('STREET 8A3', 256, 255);
  } else if (outfitId === 'bomber_ls') {
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, 512, 512);
    // Collar + zipper + varsity patch
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(150, 0, 212, 42);
    ctx.fillRect(0, 455, 512, 57);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(250, 42, 12, 413);
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(348, 175, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#991b1b';
    ctx.font = '800 28px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LS', 348, 185);
  } else if (outfitId === 'sport_track') {
    ctx.fillStyle = '#0284c7';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(110, 0, 24, 512);
    ctx.fillRect(378, 0, 24, 512);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(190, 0, 132, 85);
    ctx.fillStyle = '#ffffff';
    ctx.font = '800 54px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('08', 256, 235);
    ctx.font = 'bold 24px Outfit, sans-serif';
    ctx.fillText('LẠNG SƠN RUN', 256, 280);
  } else if (outfitId === 'ao_dai_vn') {
    ctx.fillStyle = '#be185d';
    ctx.fillRect(0, 0, 512, 512);
    // Traditional collar + lotus pattern
    ctx.fillStyle = '#fbcfe8';
    ctx.fillRect(175, 0, 162, 44);
    ctx.fillStyle = '#facc15';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(256, 150 + i * 70, 18 - i * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#fde047';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(256, 150, 34, 0, Math.PI * 2);
    ctx.stroke();
  } else if (outfitId === 'korean_blazer') {
    ctx.fillStyle = '#d6b48a';
    ctx.fillRect(0, 0, 512, 512);
    // White shirt V + plaid tie
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(190, 0);
    ctx.lineTo(322, 0);
    ctx.lineTo(256, 220);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#78350f';
    ctx.fillRect(242, 34, 28, 165);
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, 472, 472);
    // Gold school crest
    ctx.fillStyle = '#fef08a';
    ctx.beginPath();
    ctx.arc(352, 175, 28, 0, Math.PI * 2);
    ctx.fill();
  } else if (outfitId === 'pleated_skirt') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 512);
    // Navy sailor collar + crimson ribbon bow
    ctx.fillStyle = '#1e3a8a';
    ctx.beginPath();
    ctx.moveTo(135, 0);
    ctx.lineTo(377, 0);
    ctx.lineTo(335, 118);
    ctx.lineTo(256, 75);
    ctx.lineTo(177, 118);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 6;
    ctx.stroke();
    // Bow knot
    ctx.fillStyle = '#e11d48';
    ctx.beginPath();
    ctx.moveTo(256, 95);
    ctx.lineTo(200, 68);
    ctx.lineTo(200, 125);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(256, 95);
    ctx.lineTo(312, 68);
    ctx.lineTo(312, 125);
    ctx.closePath();
    ctx.fill();
    ctx.fillRect(242, 82, 28, 28);
    ctx.fillRect(236, 110, 16, 80);
    ctx.fillRect(260, 110, 16, 80);
  } else if (outfitId === 'denim_jacket') {
    ctx.fillStyle = '#1d4ed8';
    ctx.fillRect(0, 0, 512, 512);
    // White tee center strip
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(190, 0, 132, 512);
    // Denim stitching & pockets
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 4;
    ctx.setLineDash([12, 8]);
    ctx.strokeRect(32, 120, 132, 120);
    ctx.strokeRect(348, 120, 132, 120);
    ctx.setLineDash([]);
    ctx.fillStyle = '#1e293b';
    ctx.font = '800 32px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('8A3', 256, 200);
  } else if (outfitId === 'pastel_cardigan') {
    ctx.fillStyle = '#c084fc';
    ctx.fillRect(0, 0, 512, 512);
    // Cream inner blouse
    ctx.fillStyle = '#fdf2f8';
    ctx.beginPath();
    ctx.moveTo(186, 0);
    ctx.lineTo(326, 0);
    ctx.lineTo(256, 240);
    ctx.closePath();
    ctx.fill();
    // Pearl buttons
    ctx.fillStyle = '#ffffff';
    for (let y = 250; y <= 430; y += 60) {
      ctx.beginPath();
      ctx.arc(256, y, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    // Cute heart patch
    ctx.fillStyle = '#f43f5e';
    ctx.beginPath();
    ctx.arc(365, 165, 16, 0, Math.PI * 2);
    ctx.arc(390, 165, 16, 0, Math.PI * 2);
    ctx.fill();
  } else if (outfitId === 'ao_dai_white') {
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#f472b6';
    ctx.fillRect(180, 0, 152, 42);
    // Delicate pink lotus motif
    ctx.fillStyle = '#f9a8d4';
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(348, 165 + i * 56, 16 - i * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#fbcfe8';
    ctx.lineWidth = 4;
    ctx.strokeRect(24, 42, 464, 446);
  } else if (outfitId === 'princess_dress') {
    ctx.fillStyle = '#0d9488';
    ctx.fillRect(0, 0, 512, 512);
    // Sweetheart bodice & gold embroidery
    ctx.fillStyle = '#5eead4';
    ctx.beginPath();
    ctx.moveTo(150, 0);
    ctx.lineTo(362, 0);
    ctx.lineTo(310, 130);
    ctx.lineTo(256, 95);
    ctx.lineTo(202, 130);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, 405, 512, 26);
    for (let x = 80; x <= 432; x += 68) {
      ctx.beginPath();
      ctx.arc(x, 275, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (outfitId === 'ethnic_lolo') {
    // Trang phục Lô Lô Hoa ghép vải tam giác đa sắc
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, 512, 512);
    const patchColors = ['#dc2626', '#facc15', '#10b981', '#2563eb', '#f97316'];
    // Patchwork collar & shoulder yoke
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = patchColors[i % patchColors.length];
      ctx.beginPath();
      ctx.moveTo(i * 64, 0);
      ctx.lineTo(i * 64 + 32, 90);
      ctx.lineTo((i + 1) * 64, 0);
      ctx.closePath();
      ctx.fill();
    }
    // Center patchwork diamond panel
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = patchColors[(r + c) % patchColors.length];
        const cx = 176 + c * 40 + 20;
        const cy = 140 + r * 44 + 22;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 18);
        ctx.lineTo(cx + 18, cy);
        ctx.lineTo(cx, cy + 18);
        ctx.lineTo(cx - 18, cy);
        ctx.closePath();
        ctx.fill();
      }
    }
    // Silver coin pendants & crimson waist sash
    ctx.fillStyle = '#e2e8f0';
    for (let x = 160; x <= 352; x += 48) {
      ctx.beginPath();
      ctx.arc(x, 112, 11, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#b91c1c';
    ctx.fillRect(0, 380, 512, 52);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, 398, 512, 10);
  } else if (outfitId === 'ethnic_tay_nung') {
    // Áo chàm Tày - Nùng Xứ Lạng
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(0, 0, 512, 512);
    // Diagonal traditional lapel + sky trim
    ctx.strokeStyle = '#93c5fd';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(190, 0);
    ctx.lineTo(310, 120);
    ctx.lineTo(310, 512);
    ctx.stroke();
    // Silver frog buttons
    ctx.fillStyle = '#f8fafc';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(310, 145 + i * 48, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    // Handwoven geometric waist sash
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 368, 512, 48);
    ctx.fillStyle = '#60a5fa';
    for (let x = 20; x < 500; x += 36) {
      ctx.fillRect(x, 384, 18, 16);
    }
  } else if (outfitId === 'ethnic_hmong') {
    // Trang phục Thổ Cẩm H'Mông
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 512, 512);
    // Crimson/turquoise embroidered chest bands
    ctx.fillStyle = '#be123c';
    ctx.fillRect(0, 115, 512, 76);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 195, 512, 26);
    ctx.fillStyle = '#fde047';
    ctx.fillRect(0, 224, 512, 14);
    // Silver torque neck ring
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(256, 20, 96, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    // Embroidered apron strip
    ctx.fillStyle = '#be123c';
    ctx.fillRect(190, 250, 132, 262);
    ctx.fillStyle = '#fef08a';
    for (let y = 285; y < 490; y += 45) {
      ctx.fillRect(216, y, 80, 12);
    }
  } else if (outfitId === 'ethnic_dao') {
    // Trang phục Dao Đỏ vùng cao
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 512);
    // Bright crimson lapels & red wool pom accents
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(155, 0);
    ctx.lineTo(256, 280);
    ctx.lineTo(222, 280);
    ctx.lineTo(120, 0);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(357, 0);
    ctx.lineTo(256, 280);
    ctx.lineTo(290, 280);
    ctx.lineTo(392, 0);
    ctx.closePath();
    ctx.fill();
    // Red wool pom-poms along neckline
    ctx.fillStyle = '#ef4444';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(176 + i * 32, 92 + (i < 3 ? i * 32 : (5 - i) * 32), 12, 0, Math.PI * 2);
      ctx.fill();
    }
    // Silver beads & cross-stitch belt
    ctx.fillStyle = '#f8fafc';
    for (let x = 40; x < 480; x += 44) {
      ctx.beginPath();
      ctx.arc(x, 385, 8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(0, 405, 512, 46);
  } else if (outfitId === 'nfc_black_tee') {
    // Img 6: Black tee with gradient repeating NFC letters
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, 512, 512);
    const letters = ['N', 'F', 'C'];
    ctx.textAlign = 'center';
    ctx.font = '800 24px Georgia, serif';
    for (let row = 0; row < 10; row++) {
      const alpha = Math.min(0.75, 0.06 + row * 0.075);
      ctx.fillStyle = `rgba(229, 231, 235, ${alpha.toFixed(2)})`;
      const y = 215 + row * 30;
      for (let col = 0; col < 15; col++) {
        const ch = letters[(col + row) % 3];
        ctx.fillText(ch, 24 + col * 33, y);
      }
    }
  } else if (outfitId === 'lv_white_red') {
    // Img 7: White tee with red dripping Louis Vuitton front & crossbody strap
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 512);
    if (faceSide === 'front') {
      ctx.fillStyle = '#dc2626';
      ctx.textAlign = 'center';
      ctx.font = 'italic 800 54px Georgia, serif';
      ctx.fillText('Louis', 256, 138);
      ctx.fillText('Vuitton', 256, 198);
      // Red drips + monogram charms
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 4;
      [158, 212, 268, 336].forEach((dx, idx) => {
        const endY = 258 + (idx % 2) * 32;
        ctx.beginPath();
        ctx.moveTo(dx, 206);
        ctx.lineTo(dx, endY);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(dx, endY + 8, 8, 0, Math.PI * 2);
        ctx.fill();
      });
    } else {
      ctx.fillStyle = 'rgba(100, 116, 139, 0.25)';
      ctx.fillRect(110, 120, 290, 220);
    }
    // Signature green-red-green crossbody strap
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(115, 0);
    ctx.lineTo(155, 0);
    ctx.lineTo(430, 512);
    ctx.lineTo(390, 512);
    ctx.closePath();
    ctx.fillStyle = '#15803d';
    ctx.fill();
    ctx.strokeStyle = '#dc2626';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(135, 0);
    ctx.lineTo(410, 512);
    ctx.stroke();
    ctx.restore();
  } else if (outfitId === 'plaid_red_jeans') {
    // Img 8: Red/black tartan plaid long sleeve button shirt
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    for (let i = 0; i < 512; i += 72) {
      ctx.fillRect(i, 0, 26, 512);
      ctx.fillRect(0, i, 512, 26);
    }
    ctx.fillStyle = 'rgba(248, 250, 252, 0.24)';
    for (let i = 36; i < 512; i += 72) {
      ctx.fillRect(i, 0, 4, 512);
      ctx.fillRect(0, i, 512, 4);
    }
    if (faceSide === 'front') {
      // Button placket + chest pockets + gold accent patch
      ctx.fillStyle = '#7f1d1d';
      ctx.fillRect(240, 0, 32, 512);
      ctx.fillStyle = '#0f172a';
      for (let y = 65; y < 480; y += 64) {
        ctx.beginPath();
        ctx.arc(256, y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = '#111827';
      ctx.lineWidth = 4;
      ctx.strokeRect(72, 130, 128, 118);
      ctx.strokeRect(312, 130, 128, 118);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(326, 102, 76, 18);
    }
  } else if (outfitId === 'burgundy_paris') {
    // Img 9: Deep burgundy AIR PARIS oversized tee
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#ca8a04';
    ctx.lineWidth = 4;
    ctx.fillStyle = '#111827';
    ctx.textAlign = 'center';
    ctx.font = '900 72px Outfit, sans-serif';
    ctx.fillText('P   R S', 256, 226);
    ctx.strokeText('P   R S', 256, 226);
    // Gold-outlined basketball jumper silhouette in center
    ctx.fillStyle = '#ca8a04';
    ctx.beginPath();
    ctx.arc(224, 152, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(224, 166);
    ctx.lineTo(224, 218);
    ctx.lineTo(192, 265);
    ctx.moveTo(224, 218);
    ctx.lineTo(256, 260);
    ctx.moveTo(224, 182);
    ctx.lineTo(186, 132);
    ctx.moveTo(224, 182);
    ctx.lineTo(260, 162);
    ctx.stroke();
  } else if (outfitId === 'dior_black_bag') {
    // Img 10: Black tee + small white DIOR chest print + silver chain strap
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 512);
    if (faceSide === 'front') {
      ctx.fillStyle = '#ffffff';
      ctx.font = '800 34px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('DIOR', 256, 118);
    }
    // Silver chain strap
    ctx.strokeStyle = '#cbd5e1';
    ctx.lineWidth = 10;
    ctx.setLineDash([12, 6]);
    ctx.beginPath();
    ctx.moveTo(370, 0);
    ctx.lineTo(135, 512);
    ctx.stroke();
    ctx.setLineDash([]);
  } else if (outfitId === 'est1992_grunge') {
    // Img 11: Black tee with white distressed rectangular blocks EST 1992
    ctx.fillStyle = '#111827';
    ctx.fillRect(0, 0, 512, 512);
    const drawBlockRow = (text: string, y: number, h: number) => {
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(26, y, 460, h);
      ctx.fillStyle = '#111827';
      ctx.textAlign = 'center';
      ctx.font = `900 ${Math.round(h * 0.78)}px Impact, Outfit, sans-serif`;
      ctx.fillText(text, 256, y + h * 0.8);
      // Grunge vertical gaps
      for (let gx = 80; gx < 460; gx += 62) {
        ctx.fillRect(gx, y, 4, h);
      }
    };
    drawBlockRow('ALEXANDER', 54, 62);
    drawBlockRow('MCQUEEN', 124, 62);
    drawBlockRow('EST 1992', 194, 64);
  } else if (outfitId === 'stripe_grey_white') {
    // Img 12: Grey & white horizontal striped long-sleeve top
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#9ca3af';
    for (let y = 0; y < 512; y += 36) {
      ctx.fillRect(0, y, 512, 18);
    }
  } else if (outfitId === 'babydoll_white') {
    // Img 13: White square-neck puff babydoll blouse + front bow ties + pink bag straps
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 512, 512);
    // Pastel pink backpack straps
    ctx.fillStyle = '#f9a8d4';
    ctx.fillRect(72, 0, 32, 340);
    ctx.fillRect(408, 0, 32, 340);
    if (faceSide === 'front') {
      // Soft neckline shadow & ruched pleats
      ctx.fillStyle = '#f1f5f9';
      ctx.fillRect(160, 0, 192, 62);
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 3;
      for (let x = 140; x <= 372; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 78);
        ctx.lineTo(x, 420);
        ctx.stroke();
      }
      // Delicate white bow ribbon at center chest
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(256, 84);
      ctx.lineTo(232, 240);
      ctx.moveTo(256, 84);
      ctx.lineTo(280, 240);
      ctx.stroke();
    }
  } else if (outfitId === 'ontop_green') {
    // Img 14: Forest pine green ONTOP EVERYDAY tee
    ctx.fillStyle = '#123826';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'center';
    if (faceSide === 'front') {
      ctx.font = '900 58px Outfit, sans-serif';
      ctx.fillText('ONTOP', 256, 175);
      ctx.font = '700 18px Outfit, sans-serif';
      ctx.fillText('WORLDWIDE', 256, 206);
    } else {
      ctx.font = '900 48px Outfit, sans-serif';
      ctx.fillText('"ONTOP"', 256, 155);
      ctx.font = '700 16px Outfit, sans-serif';
      ctx.fillText('ON TOP EVERYWHERE', 256, 195);
      ctx.font = '900 52px Outfit, sans-serif';
      ctx.fillText('EVERYDAY', 256, 265);
    }
  } else if (outfitId === 'sweetness_cat') {
    // Img 15: White boxy SWEETNESS tee with peeking cat eyes & pink ears
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = '#b91c1c';
    ctx.textAlign = 'center';
    ctx.font = '900 46px Impact, Outfit, sans-serif';
    ctx.fillText('SWEETNESS', 256, 180);
    // Cat ears
    ctx.fillStyle = '#f8fafc';
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 3;
    [214, 298].forEach((ex) => {
      ctx.beginPath();
      ctx.moveTo(ex - 26, 182);
      ctx.lineTo(ex, 128);
      ctx.lineTo(ex + 26, 182);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.moveTo(ex - 14, 176);
      ctx.lineTo(ex, 144);
      ctx.lineTo(ex + 14, 176);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
    });
    // Peeking yellow cat eyes with black vertical pupils
    [224, 288].forEach((cx) => {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(cx, 205, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.ellipse(cx, 205, 7, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (outfitId === 'couple_brown_heart') {
    // Img 16: Couple grey crewneck + dark brown heart + custom name
    drawManifestHeartGraphic(ctx, '#4a2511', customText, 'Couple 8A3', faceSide);
  } else if (outfitId === 'couple_red_heart') {
    // Img 17: Couple grey crewneck + crimson red heart + custom name & date
    drawManifestHeartGraphic(ctx, '#991b1b', customText, 'Văn Vũ 28.09', faceSide);
  } else {
    // formal_suit
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, 512, 512);
    // White dress shirt V + crimson tie + lapels
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(185, 0);
    ctx.lineTo(327, 0);
    ctx.lineTo(256, 230);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.moveTo(240, 26);
    ctx.lineTo(272, 26);
    ctx.lineTo(268, 210);
    ctx.lineTo(256, 238);
    ctx.lineTo(244, 210);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(246, 270, 20, 20);
    ctx.fillRect(246, 340, 20, 20);
  }

  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso);
}

export function createDefaultFaceTexture(
  skinTone: string,
  hasGlasses: boolean,
  maxAniso: number,
  gender: GenderType = 'male'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = skinTone;
  ctx.fillRect(0, 0, 256, 256);

  // Cheeks
  ctx.fillStyle = gender === 'female' ? 'rgba(244, 114, 182, 0.38)' : 'rgba(244, 114, 182, 0.25)';
  ctx.beginPath();
  ctx.arc(68, 152, gender === 'female' ? 25 : 22, 0, Math.PI * 2);
  ctx.arc(188, 152, gender === 'female' ? 25 : 22, 0, Math.PI * 2);
  ctx.fill();

  // Eyebrows
  ctx.strokeStyle = '#1e293b';
  ctx.lineWidth = gender === 'female' ? 5 : 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(64, 96);
  ctx.lineTo(100, 92);
  ctx.moveTo(156, 92);
  ctx.lineTo(192, 96);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(84, 122, gender === 'female' ? 13 : 12, 0, Math.PI * 2);
  ctx.arc(172, 122, gender === 'female' ? 13 : 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(88, 118, 4.5, 0, Math.PI * 2);
  ctx.arc(176, 118, 4.5, 0, Math.PI * 2);
  ctx.fill();

  if (gender === 'female') {
    // Delicate eyelashes
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(70, 114);
    ctx.lineTo(62, 106);
    ctx.moveTo(186, 114);
    ctx.lineTo(194, 106);
    ctx.stroke();
  }

  // Glasses if enabled
  if (hasGlasses) {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 6;
    ctx.strokeRect(52, 102, 62, 42);
    ctx.strokeRect(142, 102, 62, 42);
    ctx.beginPath();
    ctx.moveTo(114, 120);
    ctx.lineTo(142, 120);
    ctx.stroke();
  }

  // Smile
  ctx.strokeStyle = gender === 'female' ? '#e11d48' : '#9f1239';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(128, 174, 28, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();

  return configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso);
}

export function createFaceTextureFromImage(
  dataUrl: string,
  skinTone: string,
  hasGlasses: boolean,
  maxAniso: number
): Promise<THREE.CanvasTexture> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d')!;

      ctx.fillStyle = skinTone;
      ctx.fillRect(0, 0, 256, 256);

      // Draw centered square crop of face photo
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(14, 14, 228, 228, 36);
      ctx.clip();

      const minDim = Math.min(img.width, img.height);
      const sx = (img.width - minDim) / 2;
      const sy = (img.height - minDim) / 2;
      ctx.drawImage(img, sx, sy, minDim, minDim, 14, 14, 228, 228);
      ctx.restore();

      // Optional stylish glasses overlay
      if (hasGlasses) {
        ctx.strokeStyle = 'rgba(15, 23, 42, 0.88)';
        ctx.lineWidth = 5;
        ctx.strokeRect(54, 100, 58, 38);
        ctx.strokeRect(144, 100, 58, 38);
        ctx.beginPath();
        ctx.moveTo(112, 118);
        ctx.lineTo(144, 118);
        ctx.stroke();
      }

      resolve(configureColorTexture(new THREE.CanvasTexture(canvas), maxAniso));
    };
    img.onerror = () => {
      resolve(createDefaultFaceTexture(skinTone, hasGlasses, maxAniso));
    };
    img.src = dataUrl;
  });
}

export function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
  grad.addColorStop(0, 'rgba(15, 23, 42, 0.55)');
  grad.addColorStop(0.6, 'rgba(15, 23, 42, 0.22)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}
