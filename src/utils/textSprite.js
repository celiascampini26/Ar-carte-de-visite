export function makeTextSprite(
  THREE,
  text,
  {
    fontSize = 44,
    padding = 18,
    textColor = "#FFFFFF",
    bgColor = "rgba(10, 18, 35, 0.65)",
    radius = 18,
    maxWidth = 900,
  } = {}
) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  // préparation mesure
  ctx.font = `700 ${fontSize}px system-ui, -apple-system, Segoe UI, Roboto, Arial`;
  const lines = wrapText(ctx, text, maxWidth);
  const lineHeight = Math.round(fontSize * 1.25);

  const measuredWidth = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const w = Math.min(maxWidth, measuredWidth + padding * 2);
  const h = lines.length * lineHeight + padding * 2;

  canvas.width = Math.ceil(w);
  canvas.height = Math.ceil(h);

  // redraw propre
  const ctx2 = canvas.getContext("2d");
  ctx2.font = `700 ${fontSize}px system-ui, -apple-system, Segoe UI, Roboto, Arial`;

  roundRect(ctx2, 0, 0, canvas.width, canvas.height, radius);
  ctx2.fillStyle = bgColor;
  ctx2.fill();

  ctx2.fillStyle = textColor;
  ctx2.textBaseline = "top";

  let y = padding;
  for (const line of lines) {
    ctx2.fillText(line, padding, y);
    y += lineHeight;
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;

  const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
  const sprite = new THREE.Sprite(material);

  // Scale (unités Three)
  const scale = 0.0016;
  sprite.scale.set(canvas.width * scale, canvas.height * scale, 1);

  return sprite;
}

function wrapText(ctx, text, maxWidth) {
  const paragraphs = String(text).split("\n");
  const allLines = [];

  for (const p of paragraphs) {
    const words = p.split(" ");
    let line = "";

    for (const w of words) {
      const test = line ? `${line} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && line) {
        allLines.push(line);
        line = w;
      } else {
        line = test;
      }
    }
    if (line) allLines.push(line);
  }

  return allLines;
}

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}
