(() => {
  const canvas = document.getElementById('signal-canvas');
  const context = canvas.getContext('2d');
  const { PI, sin, cos, min, max, pow, hypot } = Math;
  const clamp = t => max(0, min(1, t));

  const arc = (cx, cy, a, b, angle, color, width = 2) => {
    context.beginPath();
    context.ellipse(cx, cy, a, b, angle, 0, 2 * PI);
    context.strokeStyle = color;
    context.lineWidth = width;
    context.stroke();
  };

  function soundField(t) {
    for (let i = 0; i < 22; i++) {
      const phase = (i + t * 5) % 22;
      const radius = 49 + phase * 39;
      context.beginPath();
      for (let step = 0; step <= 160; step++) {
        const a = (step / 160) * PI * 2;
        const wobble = sin(a * 9 + phase * .6 - t * 6) * (6 + phase * .65);
        const x = 794 + cos(a) * (radius + wobble);
        const y = 1128 + sin(a) * (radius * .68 + wobble);
        if (step === 0) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      context.strokeStyle = i % 5 === 0 ? '#1b39e5' : '#3252a34b';
      context.lineWidth = i % 5 === 0 ? 3 : 1.5;
      context.stroke();
    }
  }

  function chargeBank(level) {
    for (let i = 0; i < 16; i++) {
      const x = 123 + i * 56;
      const h = 260 + i * 29;
      context.fillStyle = '#33130d3a';
      context.fillRect(x, 1570 - h, 31, h);
      const filled = clamp(16 * level - i) * h;
      context.fillStyle = i % 4 === 3 ? '#f5e8d8' : '#251611';
      context.fillRect(x, 1570 - filled, 31, filled);
      if (i % 4 === 0) context.fillRect(x, 1590, 31, 3);
    }
  }

  function attenuation(t, shield) {
    const radius = 312 * shield;
    for (let row = 0; row < 21; row++) {
      context.beginPath();
      for (let x = -10; x <= 1090; x += 5) {
        const cy = 907 + row * 17;
        const envelope = clamp((hypot((x - 540) * 1.05, cy - 1077) - radius) / 45);
        const across = clamp((x - 430) / 240);
        const attenuation = 1 - shield * (.81 - .43 * across);
        const y = cy + attenuation * envelope * (sin(x * .038 - t * 9 + row * .35) * 40
          + sin(x * .079 + t * 11 + row * .69) * 15 + cos(x * .19 + row) * 8);
        if (x === -10) context.moveTo(x, y);
        else context.lineTo(x, y);
      }
      const traces = context.createLinearGradient(0, 0, 1080, 0);
      const intensity = .95 - .64 * shield;
      traces.addColorStop(0, `rgba(158,255,214,${intensity * (row % 4 === 0 ? .9 : .37)})`);
      traces.addColorStop(1, row % 4 === 0 ? '#c7ffe5' : '#7ae9bd48');
      context.strokeStyle = traces;
      context.lineWidth = row % 4 === 0 ? 3 : 1.5;
      context.stroke();
    }
    context.save();
    context.translate(540, 1077);
    context.scale(1, 1.09);
    context.fillStyle = '#101620';
    context.beginPath();
    context.arc(0, 0, max(.1, radius), 0, PI * 2);
    context.fill();
    context.restore();
    arc(540, 1077, max(.1, radius), max(.1, radius * 1.09), 0, '#b8fdda', 2);
    arc(540, 1077, max(.1, radius + 13), max(.1, radius * 1.09 + 15), 0, '#8eeec54f', 1);
  }

  window.novaSignal = (shot, t = 1, level = .9, shield = .94) => {
    context.clearRect(0, 0, 1080, 1920);
    if (shot === 0) {
      for (let i = 1; i < 9; i++) arc(730, 1329, 172 + i * 55, 98 + i * 33, -.31, '#f5ae7130');
    }
    if (shot === 1) {
      context.fillStyle = '#d4ddff25';
      context.fillRect(121, 527, 836, 2);
      context.fillRect(121, 1202, 836, 2);
      for (let i = 0; i < 25; i++) context.fillRect(122 + i * 34.75, 1202, 2, i % 4 === 0 ? 15 : 7);
    }
    if (shot === 2) soundField(t);
    if (shot === 3) chargeBank(level);
    if (shot === 4) attenuation(t, shield);
    if (shot === 5) {
      arc(540, 1078, 399, 447, 0, '#77675647', 1.5);
      arc(540, 1078, 424, 473, 0, '#77675628', 1.5);
    }
  };
})();
