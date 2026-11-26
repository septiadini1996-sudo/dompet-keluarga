// Grafik yang digambar sendiri dengan canvas vanilla — tanpa pustaka,
// tanpa CDN. Dua jenis: donat pembagian belanja per kategori dan batang
// perbandingan pemasukan vs belanja per bulan.

function setupCanvas(canvas, heightCss) {
  const ratio = window.devicePixelRatio || 1;
  const widthCss = canvas.clientWidth || canvas.parentElement.clientWidth || 600;
  canvas.width = Math.round(widthCss * ratio);
  canvas.height = Math.round(heightCss * ratio);
  canvas.style.height = `${heightCss}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return { ctx, width: widthCss, height: heightCss };
}

export function formatShort(amount) {
  if (amount >= 1000000) return `Rp ${(amount / 1000000).toFixed(1).replace('.', ',')} jt`;
  if (amount >= 1000) return `Rp ${Math.round(amount / 1000)} rb`;
  return `Rp ${amount}`;
}

// Donat: irisan per kategori + total belanja di tengah.
export function drawDonut(canvas, rows) {
  const total = rows.reduce((sum, row) => sum + row.value, 0);
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 12;
  const inner = outer * 0.62;
  ctx.clearRect(0, 0, width, height);
  if (total <= 0) {
    ctx.fillStyle = '#90a4ae';
    ctx.beginPath();
    ctx.arc(cx, cy, outer, 0, Math.PI * 2);
    ctx.fill();
  } else {
    let angle = -Math.PI / 2;
    for (const row of rows) {
      if (row.value <= 0) continue;
      const sweep = (row.value / total) * Math.PI * 2;
      ctx.fillStyle = row.color;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, outer, angle, angle + sweep);
      ctx.closePath();
      ctx.fill();
      angle += sweep;
    }
  }
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b3a2d';
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Total Belanja', cx, cy - 8);
  ctx.font = '700 19px system-ui, sans-serif';
  ctx.fillText(formatShort(total), cx, cy + 16);
}

// Batang: pemasukan (hijau) vs belanja (oranye) per bulan, dengan label nilai.
export function drawBars(canvas, months) {
  const { ctx, width, height } = setupCanvas(canvas, 260);
  const padTop = 26;
  const padBottom = 30;
  const padSide = 12;
  const maxValue = Math.max(...months.flatMap((m) => [m.income, m.spent]), 1);
  const chartHeight = height - padTop - padBottom;
  const groupWidth = (width - padSide * 2) / months.length;
  const barWidth = Math.min(44, (groupWidth - 30) / 2);
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = '#e0e0e0';
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padTop + (chartHeight * i) / 4;
    ctx.beginPath();
    ctx.moveTo(padSide, y);
    ctx.lineTo(width - padSide, y);
    ctx.stroke();
  }
  ctx.font = '12px system-ui, sans-serif';
  ctx.textAlign = 'center';
  months.forEach((month, index) => {
    const groupX = padSide + groupWidth * index + groupWidth / 2;
    const incomeH = (month.income / maxValue) * chartHeight;
    const spentH = (month.spent / maxValue) * chartHeight;
    ctx.fillStyle = '#2e7d32';
    ctx.fillRect(groupX - barWidth - 3, padTop + chartHeight - incomeH, barWidth, incomeH);
    ctx.fillStyle = '#ef6c00';
    ctx.fillRect(groupX + 3, padTop + chartHeight - spentH, barWidth, spentH);
    ctx.fillStyle = '#37474f';
    ctx.fillText(formatShort(month.income), groupX - barWidth / 2 - 3, padTop + chartHeight - incomeH - 6);
    ctx.fillText(formatShort(month.spent), groupX + barWidth / 2 + 3, padTop + chartHeight - spentH - 6);
    ctx.fillStyle = '#1b3a2d';
    ctx.font = '700 12px system-ui, sans-serif';
    ctx.fillText(month.label, groupX, height - 10);
    ctx.font = '12px system-ui, sans-serif';
  });
  // Legenda digambar di bawah judul grafik oleh HTML; di sini hanya sumbu.
}
