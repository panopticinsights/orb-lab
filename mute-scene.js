(() => {
  const originX = 635;
  const originY = 132;
  const isoCos = 0.8660254;
  const isoSin = 0.5;

  function iso(x, y, z = 0) {
    const px = originX + (x - y) * isoCos;
    const py = originY + (x + y) * isoSin - z;
    return [Math.round(px * 10) / 10, Math.round(py * 10) / 10];
  }

  function pts(points) {
    return points.map(point => `${point[0]},${point[1]}`).join(" ");
  }

  function makeBox(x, y, z, dx, dy, dz, top, left, right, stroke = "#1e293b", width = 1.3) {
    const p000 = iso(x, y, z);
    const p100 = iso(x + dx, y, z);
    const p010 = iso(x, y + dy, z);
    const p110 = iso(x + dx, y + dy, z);
    const p001 = iso(x, y, z + dz);
    const p101 = iso(x + dx, y, z + dz);
    const p011 = iso(x, y + dy, z + dz);
    const p111 = iso(x + dx, y + dy, z + dz);
    return `
      <polygon points="${pts([p001, p101, p111, p011])}" fill="${top}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>
      <polygon points="${pts([p010, p110, p111, p011])}" fill="${left}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>
      <polygon points="${pts([p100, p110, p111, p101])}" fill="${right}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>
    `;
  }

  const bands = {
    "400-900": { base: ["#566156", "#3f4940", "#313932"], cap: ["#9da88a", "#7e896c", "#697358"] },
    "1.2-1.6": { base: ["#4e5d6b", "#384450", "#2c353f"], cap: ["#8e9ba6", "#6d7b87", "#57636e"] },
    "2.4": { base: ["#4f6270", "#3a4a56", "#2d3942"], cap: ["#96a8b5", "#728594", "#5b6c7a"] },
    "5.1-5.9": { base: ["#96764c", "#7a5d38", "#61492a"], cap: ["#929c81", "#747f64", "#5f6951"] }
  };
  const modules = [
    { id: "mod-1", x: 40, y: 22, band: "400-900", code: "RF-01" },
    { id: "mod-2", x: 165, y: 22, band: "1.2-1.6", code: "RF-02" },
    { id: "mod-3", x: 290, y: 22, band: "400-900", code: "RF-03" },
    { id: "mod-4", x: 415, y: 22, band: "1.2-1.6", code: "RF-04" },
    { id: "mod-5", x: 40, y: 148, band: "5.1-5.9", code: "RF-05" },
    { id: "mod-6", x: 165, y: 148, band: "2.4", code: "RF-06" },
    { id: "mod-7", x: 290, y: 148, band: "2.4", code: "RF-07" },
    { id: "mod-8", x: 415, y: 148, band: "5.1-5.9", code: "RF-08" }
  ];

  function renderFrame() {
    let html = "";
    for (const y of [14, 128, 242]) {
      html += makeBox(0, y, 0, 560, 22, 14, "#b6bec4", "#8e979e", "#6f7880", "#1e293b", 1.1);
      for (let x = 22; x < 545; x += 32) {
        html += `<polygon points="${pts([iso(x, y + 7, 14.2), iso(x + 14, y + 7, 14.2), iso(x + 14, y + 15, 14.2), iso(x, y + 15, 14.2)])}" fill="#475569" stroke="#1e293b" stroke-width=".6"/>`;
      }
    }
    for (const x of [15, 185, 355, 525]) {
      html += makeBox(x, -12, -8, 18, 288, 12, "#a7b0b7", "#7f8991", "#656e75", "#1e293b", 1);
      for (let y = 0; y < 265; y += 36) {
        html += `<polygon points="${pts([iso(x + 5, y, 4.2), iso(x + 13, y, 4.2), iso(x + 13, y + 10, 4.2), iso(x + 5, y + 10, 4.2)])}" fill="#334155" stroke="#1e293b" stroke-width=".5"/>`;
      }
    }
    document.getElementById("layer-frame").innerHTML = html;
  }

  function renderBracket() {
    const boxes = [
      [495, -5, 14, 52, 62, 16, "#5f6973", "#475059", "#363d45"],
      [515, 14, 30, 18, 28, 130, "#6a7580", "#4f5963", "#3b434b"],
      [488, -10, 148, 72, 16, 14, "#737f8a", "#55606b", "#414a52"],
      [488, 46, 148, 72, 16, 14, "#737f8a", "#55606b", "#414a52"],
      [544, -10, 148, 16, 72, 14, "#737f8a", "#55606b", "#414a52"],
      [488, -10, 92, 72, 16, 14, "#737f8a", "#55606b", "#414a52"],
      [488, 46, 92, 72, 16, 14, "#737f8a", "#55606b", "#414a52"],
      [544, -10, 92, 16, 72, 14, "#737f8a", "#55606b", "#414a52"]
    ];
    document.getElementById("layer-bracket").innerHTML = boxes.map(box => makeBox(...box)).join("");
  }

  function renderModules() {
    const sorted = [...modules].sort((a, b) => (a.x + a.y) - (b.x + b.y));
    document.getElementById("layer-modules").innerHTML = sorted.map(module => {
      const { base, cap } = bands[module.band];
      let html = `<g class="iso-node rf-module" id="${module.id}" data-id="${module.id}" data-band="${module.band}">`;
      html += makeBox(module.x, module.y, 14, 96, 86, 62, ...base, "#1e293b", 1.3);
      for (let x = 10; x < 88; x += 9) {
        const p1 = iso(module.x + x, module.y + 86.4, 18);
        const p2 = iso(module.x + x, module.y + 86.4, 62);
        html += `<line x1="${p1[0]}" y1="${p1[1]}" x2="${p2[0]}" y2="${p2[1]}" stroke="#1e293b" stroke-width="1.3" stroke-opacity=".55"/>`;
      }
      html += makeBox(module.x + 14, module.y + 12, 76, 68, 62, 64, ...cap, "#1e293b", 1.35);
      const connector = iso(module.x, module.y + 44, 42);
      html += `<circle cx="${connector[0]}" cy="${connector[1]}" r="7.5" fill="#e07b39" stroke="#1e293b" stroke-width="1.2"/><circle cx="${connector[0]}" cy="${connector[1]}" r="3" fill="#1e293b"/>`;
      const led = iso(module.x + 76, module.y + 86.6, 64);
      html += `<circle cx="${led[0]}" cy="${led[1]}" r="3.2" fill="#4ade80" stroke="#1e293b" stroke-width=".8"/>`;
      const label = iso(module.x + 48, module.y + 43, 141);
      html += `<text x="${label[0]}" y="${label[1]}" text-anchor="middle" font-size="9" font-family="JetBrains Mono" font-weight="700" fill="rgba(30,41,59,.75)">${module.code}</text></g>`;
      return html;
    }).join("");
  }

  function renderPowerSupply() {
    let html = makeBox(250, 320, 8, 120, 56, 54, "#ee9d5b", "#e07b39", "#c26023", "#1e293b", 1.5);
    const label = iso(310, 348, 63);
    html += `<text x="${label[0]}" y="${label[1]}" text-anchor="middle" font-size="10" font-family="JetBrains Mono" font-weight="700" fill="#1e293b">PSU</text>`;
    for (const y of [332, 348, 364]) {
      const connector = iso(248, y, 34);
      html += `<circle cx="${connector[0]}" cy="${connector[1]}" r="5.5" fill="#475569" stroke="#1e293b" stroke-width="1.2"/>`;
    }
    document.getElementById("layer-psu").innerHTML = html;
  }

  function renderCables() {
    const start1 = iso(248, 332, 34);
    const start2 = iso(248, 348, 34);
    const start3 = iso(248, 364, 34);
    const end1 = iso(136, 198, 38);
    const end2 = iso(386, 198, 38);
    const end3 = iso(511, 198, 38);
    const paths = [
      `M ${start1[0]} ${start1[1]} C ${start1[0] - 90} ${start1[1] + 70}, ${end1[0] - 30} ${end1[1] + 110}, ${end1[0]} ${end1[1]}`,
      `M ${start2[0]} ${start2[1]} C ${start2[0] - 60} ${start2[1] + 35}, ${end2[0] - 20} ${end2[1] + 90}, ${end2[0]} ${end2[1]}`,
      `M ${start3[0]} ${start3[1]} C ${start3[0] + 60} ${start3[1] + 20}, ${end3[0] + 35} ${end3[1] + 65}, ${end3[0]} ${end3[1]}`
    ];
    document.getElementById("layer-cables").innerHTML = paths.map((path, index) => {
      const color = index === 1 ? "#60a5fa" : "#fb923c";
      const width = index === 1 ? 2 : 2.2;
      return `<path d="${path}" fill="none" stroke="#1e293b" stroke-width="6" stroke-linecap="round"/><path d="${path}" fill="none" stroke="#475569" stroke-width="3" stroke-linecap="round"/><path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
    }).join("");
  }

  renderFrame();
  renderBracket();
  renderModules();
  renderCables();
  renderPowerSupply();
})();
