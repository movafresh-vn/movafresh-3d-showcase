import * as THREE from 'three';

/**
 * Tạo CanvasTexture với SRGBColorSpace chuẩn cho color maps (theo threejs-materials/SKILL.md).
 */
function finishColorTexture(canvas: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Tem đai niêm phong màu cam #F89122 kèm mã QR truy xuất lô MOVA-TRACE (Waze-style community verification).
 */
export function createQrSealTexture(lotCode = 'MOVA-TRACE-DL-202611-0042'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 384;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finishColorTexture(canvas);

  // Nền cam thương hiệu #F89122 chuyển sắc nhẹ sang #F25A29
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, '#F89122');
  grad.addColorStop(1, '#F25A29');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Đường răng cưa & viền niêm phong
  ctx.strokeStyle = 'rgba(249, 247, 236, 0.45)';
  ctx.lineWidth = 4;
  ctx.setLineDash([14, 10]);
  ctx.strokeRect(18, 18, canvas.width - 36, canvas.height - 36);
  ctx.setLineDash([]);

  // Khối chữ bên trái
  ctx.fillStyle = '#3A2A0C';
  ctx.font = '800 30px Epilogue, system-ui, sans-serif';
  ctx.fillText('NIÊM PHONG CHUỖI LẠNH MOVA', 56, 86);

  ctx.fillStyle = '#F9F7EC';
  ctx.font = '800 54px Epilogue, system-ui, sans-serif';
  ctx.fillText('0°C – 4°C · 24–36H', 56, 158);

  ctx.fillStyle = '#3A2A0C';
  ctx.font = '700 26px Epilogue, system-ui, sans-serif';
  ctx.fillText('ĐẮK LẮK (332 KM) → BẾP TP.HCM', 56, 214);

  // Nhãn mã lô
  ctx.fillStyle = '#F9F7EC';
  ctx.beginPath();
  ctx.roundRect(56, 250, 560, 74, 16);
  ctx.fill();

  ctx.fillStyle = '#543F18';
  ctx.font = '700 24px monospace';
  ctx.fillText(`LOT: ${lotCode}`, 78, 297);

  // Khung QR trắng bên phải
  const qrSize = 264;
  const qrX = canvas.width - qrSize - 56;
  const qrY = 60;
  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.roundRect(qrX, qrY, qrSize, qrSize, 18);
  ctx.fill();

  // Vẽ ma trận QR code giả lập sắc nét có tính đối xứng thật
  const cells = 17;
  const pad = 22;
  const cellSize = (qrSize - pad * 2) / cells;
  ctx.fillStyle = '#2A1D08';

  const drawFinder = (gx: number, gy: number) => {
    ctx.fillRect(qrX + pad + gx * cellSize, qrY + pad + gy * cellSize, 5 * cellSize, 5 * cellSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(
      qrX + pad + (gx + 1) * cellSize,
      qrY + pad + (gy + 1) * cellSize,
      3 * cellSize,
      3 * cellSize
    );
    ctx.fillStyle = '#0B9C63';
    ctx.fillRect(
      qrX + pad + (gx + 1.7) * cellSize,
      qrY + pad + (gy + 1.7) * cellSize,
      1.6 * cellSize,
      1.6 * cellSize
    );
    ctx.fillStyle = '#2A1D08';
  };

  drawFinder(0, 0);
  drawFinder(cells - 5, 0);
  drawFinder(0, cells - 5);

  let seed = 42;
  for (let r = 0; r < cells; r++) {
    for (let c = 0; c < cells; c++) {
      const inTL = r < 6 && c < 6;
      const inTR = r < 6 && c >= cells - 6;
      const inBL = r >= cells - 6 && c < 6;
      if (inTL || inTR || inBL) continue;
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      if (seed % 11 < 5) {
        ctx.fillRect(
          qrX + pad + c * cellSize + 0.5,
          qrY + pad + r * cellSize + 0.5,
          cellSize - 1,
          cellSize - 1
        );
      }
    }
  }

  return finishColorTexture(canvas);
}

/**
 * Nhãn mặt trước thân hộp giữ lạnh MOVA FRESH.
 */
export function createFrontBadgeTexture(tierMode: 'standard' | 'signature'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finishColorTexture(canvas);

  ctx.fillStyle = '#F9F7EC';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Dải xanh / cam-đỏ trên cùng
  ctx.fillStyle = tierMode === 'signature' ? '#F25A29' : '#0B9C63';
  ctx.fillRect(0, 0, canvas.width, 132);

  ctx.fillStyle = '#F9F7EC';
  ctx.font = '800 56px Epilogue, system-ui, sans-serif';
  ctx.fillText('MOVA FRESH', 64, 84);

  ctx.fillStyle = '#F89122';
  ctx.beginPath();
  ctx.arc(canvas.width - 96, 66, 22, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#543F18';
  ctx.font = '700 36px Epilogue, system-ui, sans-serif';
  ctx.fillText(
    tierMode === 'signature'
      ? 'HỘP GIỮ LẠNH • GÓI ĐẶC BIỆT (SIGNATURE)'
      : 'HỘP GIỮ LẠNH • GÓI CHUẨN (STANDARD)',
    64,
    218
  );

  ctx.fillStyle = '#74643F';
  ctx.font = '600 30px Epilogue, system-ui, sans-serif';
  ctx.fillText('Sơ chế Đắk Lắk • Định lượng Dynamic BOM ±30g', 64, 282);
  ctx.fillText('Chuỗi lạnh 0°C – 4°C • Nấu 15 phút (1 chảo)', 64, 336);

  // Sticker pill
  ctx.fillStyle = tierMode === 'signature' ? '#FDE9E1' : '#E3F4EC';
  ctx.beginPath();
  ctx.roundRect(64, 386, 460, 74, 37);
  ctx.fill();

  ctx.fillStyle = tierMode === 'signature' ? '#B93B12' : '#087A4D';
  ctx.font = '800 28px Epilogue, system-ui, sans-serif';
  ctx.fillText('ĐẦU BẾP MOVA TUYỂN CHỌN', 96, 433);

  return finishColorTexture(canvas);
}

/**
 * Texture đồng xu / thẻ Fresh Credit (Tiền ăn) cho Scene 4.
 */
export function createFreshCreditTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finishColorTexture(canvas);

  const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 250);
  grad.addColorStop(0, '#0B9C63');
  grad.addColorStop(0.75, '#087A4D');
  grad.addColorStop(1, '#065F3C');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = '#F89122';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(256, 256, 212, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#F9F7EC';
  ctx.textAlign = 'center';
  ctx.font = '800 44px Epilogue, system-ui, sans-serif';
  ctx.fillText('FRESH CREDIT', 256, 218);

  ctx.fillStyle = '#F89122';
  ctx.font = '800 62px Epilogue, system-ui, sans-serif';
  ctx.fillText('0 GIÂY', 256, 294);

  ctx.fillStyle = '#E3F4EC';
  ctx.font = '700 28px Epilogue, system-ui, sans-serif';
  ctx.fillText('TIỀN ĂN • ZERO-COD', 256, 354);

  return finishColorTexture(canvas);
}

/**
 * Texture gói xốt MOVA đặc biệt (sachet 50–90g).
 */
export function createSaucePouchTexture(title = 'XỐT TIÊU ĐEN TÂY NGUYÊN'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (!ctx) return finishColorTexture(canvas);

  ctx.fillStyle = '#FEEFDC';
  ctx.fillRect(0, 0, 512, 640);

  ctx.fillStyle = '#F25A29';
  ctx.fillRect(0, 0, 512, 130);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 34px Epilogue, system-ui, sans-serif';
  ctx.fillText('GÓI XỐT MOVA', 44, 78);

  ctx.fillStyle = '#543F18';
  ctx.font = '800 34px Epilogue, system-ui, sans-serif';
  ctx.fillText(title.slice(0, 18), 44, 240);

  ctx.fillStyle = '#B93B12';
  ctx.font = '700 28px Epilogue, system-ui, sans-serif';
  ctx.fillText('ĐỊNH LƯỢNG CHUẨN GRAM', 44, 310);

  ctx.fillStyle = '#087A4D';
  ctx.beginPath();
  ctx.roundRect(44, 460, 260, 68, 34);
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 26px Epilogue, system-ui, sans-serif';
  ctx.fillText('15 PHÚT · 1 CHẢO', 70, 504);

  return finishColorTexture(canvas);
}
