// Gilam rasmlarini SVG ko'rinishida chizadi: rasm fayllari kerak emas.
// Haqiqiy rasm qo'shmoqchi bo'lsangiz, products.js ga image: "images/1.jpg" yozing.
(function () {
  const W = 200, H = 300;

  function diamond(cx, cy, rx, ry, fill) {
    return `<polygon points="${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}" fill="${fill}"/>`;
  }

  function fringe(color) {
    let s = "";
    for (let x = 14; x <= W - 14; x += 6) {
      s += `<line x1="${x}" y1="0" x2="${x}" y2="10" stroke="${color}" stroke-width="1.5"/>`;
      s += `<line x1="${x}" y1="${H - 10}" x2="${x}" y2="${H}" stroke="${color}" stroke-width="1.5"/>`;
    }
    return s;
  }

  function border(c) {
    let s = `<rect x="10" y="10" width="${W - 20}" height="${H - 20}" fill="${c[0]}"/>`;
    s += `<rect x="14" y="14" width="${W - 28}" height="${H - 28}" fill="none" stroke="${c[1]}" stroke-width="3"/>`;
    s += `<rect x="24" y="24" width="${W - 48}" height="${H - 48}" fill="none" stroke="${c[1]}" stroke-width="1.5"/>`;
    for (let x = 30; x <= W - 30; x += 14) {
      s += diamond(x, 19, 4, 3, c[3]);
      s += diamond(x, H - 19, 4, 3, c[3]);
    }
    for (let y = 33; y <= H - 33; y += 14) {
      s += diamond(19, y, 3, 4, c[3]);
      s += diamond(W - 19, y, 3, 4, c[3]);
    }
    return s;
  }

  function medallion(c) {
    const cx = W / 2, cy = H / 2;
    let s = "";
    s += diamond(cx, cy, 62, 95, c[1]);
    s += diamond(cx, cy, 50, 78, c[2]);
    s += diamond(cx, cy, 34, 54, c[3]);
    s += diamond(cx, cy, 20, 32, c[0]);
    s += `<circle cx="${cx}" cy="${cy}" r="8" fill="${c[1]}"/>`;
    // burchak naqshlari
    [[28, 28, 1, 1], [W - 28, 28, -1, 1], [28, H - 28, 1, -1], [W - 28, H - 28, -1, -1]].forEach(([x, y, dx, dy]) => {
      s += `<polygon points="${x},${y} ${x + 34 * dx},${y} ${x},${y + 44 * dy}" fill="${c[2]}"/>`;
      s += `<polygon points="${x},${y} ${x + 18 * dx},${y} ${x},${y + 24 * dy}" fill="${c[1]}"/>`;
    });
    return s;
  }

  function geometric(c) {
    let s = "";
    let i = 0;
    for (let y = 50; y <= H - 50; y += 40) {
      for (let x = 50; x <= W - 50; x += 50) {
        const col = i % 2 ? c[2] : c[1];
        s += diamond(x, y, 20, 18, col);
        s += diamond(x, y, 11, 10, c[3]);
        s += diamond(x, y, 4, 4, c[0]);
        i++;
      }
      i++;
    }
    return s;
  }

  function stripes(c) {
    let s = "";
    const bands = [8, 4, 16, 4, 28, 6, 10, 4];
    let y = 26, k = 0;
    while (y < H - 26) {
      const h = Math.min(bands[k % bands.length], H - 26 - y);
      s += `<rect x="26" y="${y}" width="${W - 52}" height="${h}" fill="${c[(k % 3) + 1]}" opacity="${k % 2 ? 0.55 : 0.9}"/>`;
      y += h + 6;
      k++;
    }
    return s;
  }

  function kids(c) {
    let s = `<rect x="26" y="26" width="${W - 52}" height="${H - 52}" fill="${c[3]}" opacity="0.35"/>`;
    s += `<circle cx="140" cy="70" r="22" fill="${c[1]}"/>`;
    for (let a = 0; a < 360; a += 45) {
      const r = (a * Math.PI) / 180;
      s += `<line x1="${140 + Math.cos(r) * 28}" y1="${70 + Math.sin(r) * 28}" x2="${140 + Math.cos(r) * 36}" y2="${70 + Math.sin(r) * 36}" stroke="${c[1]}" stroke-width="3" stroke-linecap="round"/>`;
    }
    s += `<ellipse cx="70" cy="110" rx="28" ry="13" fill="${c[3]}"/><ellipse cx="88" cy="102" rx="18" ry="12" fill="${c[3]}"/>`;
    const dots = [[50, 170], [90, 200], [140, 180], [60, 240], [120, 250], [155, 225], [100, 150]];
    dots.forEach(([x, y], i) => {
      s += `<circle cx="${x}" cy="${y}" r="${8 + (i % 3) * 3}" fill="${i % 2 ? c[2] : c[1]}"/>`;
    });
    return s;
  }

  const PATTERNS = { medallion, geometric, stripes, kids };

  window.carpetSVG = function (colors, pattern) {
    const c = colors;
    const body = (PATTERNS[pattern] || geometric)(c);
    return `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid meet" role="img">` +
      fringe(c[3]) + border(c) + body + `</svg>`;
  };
})();
