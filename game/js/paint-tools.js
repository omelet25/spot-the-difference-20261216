// Small deterministic drawing helpers shared by every scene painter.
// Nothing here reads the clock or a random source, so the two pictures
// can only ever differ where a scene painter says they do.

export function hash01(seed, index) {
  let value = (seed * 2654435761 + index * 40503) >>> 0;
  value ^= value >> 13;
  value = (value * 1274126177) >>> 0;
  value ^= value >> 16;
  return (value >>> 0) / 4294967296;
}

export function skyGradient(ctx, top, middle, bottom) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 420);
  gradient.addColorStop(0, top);
  gradient.addColorStop(0.55, middle);
  gradient.addColorStop(1, bottom);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 560, 420);
}

export function rect(ctx, x, y, width, height, colour) {
  ctx.fillStyle = colour;
  ctx.fillRect(x, y, width, height);
}

export function roundRect(ctx, x, y, width, height, radius, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, radius);
  ctx.fill();
}

export function circle(ctx, x, y, radius, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();
}

export function ellipse(ctx, x, y, radiusX, radiusY, colour, rotation = 0) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.ellipse(x, y, radiusX, radiusY, rotation, 0, Math.PI * 2);
  ctx.fill();
}

export function polygon(ctx, points, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i += 1) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fill();
}

export function strokeLine(ctx, x1, y1, x2, y2, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}

export function strokeRing(ctx, x, y, radius, colour, width) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.stroke();
}

export function label(ctx, text, x, y, size, colour, align = "center") {
  ctx.fillStyle = colour;
  ctx.font = `900 ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align;
  ctx.textBaseline = "middle";
  ctx.fillText(text, x, y);
}

export function starField(ctx, seed, count, maxY, colour = "#fff3cf") {
  for (let i = 0; i < count; i += 1) {
    const x = 12 + hash01(seed, i * 2) * 536;
    const y = 10 + hash01(seed, i * 2 + 1) * maxY;
    const radius = 1.4 + hash01(seed, i + 900) * 1.8;
    circle(ctx, x, y, radius, colour);
  }
}

export function pineTree(ctx, x, baseY, height, colour = "#1e5c46", trunk = "#5a3a22") {
  rect(ctx, x - 4, baseY - height * 0.18, 8, height * 0.18, trunk);
  for (let tier = 0; tier < 3; tier += 1) {
    const width = height * (0.52 - tier * 0.12);
    const y = baseY - height * (0.14 + tier * 0.26);
    polygon(ctx, [[x - width / 2, y], [x + width / 2, y], [x, y - height * 0.38]], colour);
  }
}

export function leafyTree(ctx, x, baseY, size, leaf = "#2e7d4f") {
  rect(ctx, x - 5, baseY - size * 0.55, 10, size * 0.55, "#5a3a22");
  circle(ctx, x, baseY - size * 0.78, size * 0.42, leaf);
  circle(ctx, x - size * 0.34, baseY - size * 0.58, size * 0.3, leaf);
  circle(ctx, x + size * 0.34, baseY - size * 0.58, size * 0.3, leaf);
}

export function lantern(ctx, x, y, radius, colour) {
  strokeLine(ctx, x, y - radius - 12, x, y - radius, "#2c2145", 3);
  ellipse(ctx, x, y, radius * 0.82, radius, colour);
  ellipse(ctx, x, y, radius * 0.45, radius * 0.92, "rgba(255,255,255,0.35)");
  rect(ctx, x - radius * 0.4, y - radius - 4, radius * 0.8, 6, "#7a3b12");
  rect(ctx, x - radius * 0.4, y + radius - 2, radius * 0.8, 6, "#7a3b12");
}

export function catSilhouette(ctx, x, y, scale, colour = "#241a3d") {
  ellipse(ctx, x, y, 20 * scale, 12 * scale, colour);
  circle(ctx, x + 18 * scale, y - 10 * scale, 10 * scale, colour);
  polygon(ctx, [[x + 11 * scale, y - 17 * scale], [x + 15 * scale, y - 27 * scale], [x + 19 * scale, y - 17 * scale]], colour);
  polygon(ctx, [[x + 20 * scale, y - 17 * scale], [x + 25 * scale, y - 26 * scale], [x + 28 * scale, y - 15 * scale]], colour);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 5 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 18 * scale, y - 2 * scale);
  ctx.quadraticCurveTo(x - 34 * scale, y - 16 * scale, x - 28 * scale, y - 30 * scale);
  ctx.stroke();
  circle(ctx, x + 21 * scale, y - 11 * scale, 1.8 * scale, "#ffd94d");
}

export function windowGrid(ctx, x, y, columns, rows, litColour, darkColour, seed) {
  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const lit = hash01(seed, row * 17 + column) > 0.35;
      roundRect(ctx, x + column * 34, y + row * 40, 22, 28, 4, lit ? litColour : darkColour);
      rect(ctx, x + column * 34 + 10, y + row * 40, 2, 28, "rgba(40,24,60,0.55)");
    }
  }
}

export function bookRow(ctx, x, y, count, seed) {
  const palette = ["#c94f4f", "#3f7fbf", "#e0a83c", "#4da167", "#8a5fb0", "#d97742", "#3fa7a0"];
  let cursor = x;
  for (let i = 0; i < count; i += 1) {
    const width = 13 + hash01(seed, i) * 8;
    const height = 44 + hash01(seed, i + 50) * 16;
    rect(ctx, cursor, y - height, width, height, palette[i % palette.length]);
    rect(ctx, cursor + 3, y - height + 7, width - 6, 4, "rgba(255,243,207,0.8)");
    cursor += width + 3;
  }
  return cursor;
}

export function cloud(ctx, x, y, scale, colour) {
  ellipse(ctx, x, y, 42 * scale, 18 * scale, colour);
  ellipse(ctx, x - 28 * scale, y + 5 * scale, 28 * scale, 14 * scale, colour);
  ellipse(ctx, x + 30 * scale, y + 5 * scale, 30 * scale, 15 * scale, colour);
  ellipse(ctx, x + 2 * scale, y - 13 * scale, 27 * scale, 17 * scale, colour);
}

export function crescentMoon(ctx, x, y, radius, colour) {
  ctx.fillStyle = colour;
  ctx.beginPath();
  ctx.arc(x, y, radius, -Math.PI * 0.62, Math.PI * 0.62, false);
  ctx.quadraticCurveTo(x - radius * 0.05, y,
    x + Math.cos(-Math.PI * 0.62) * radius, y + Math.sin(-Math.PI * 0.62) * radius);
  ctx.closePath();
  ctx.fill();
}

export function birdMark(ctx, x, y, scale, colour) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3.4 * scale;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x - 16 * scale, y);
  ctx.quadraticCurveTo(x - 7 * scale, y - 10 * scale, x, y);
  ctx.quadraticCurveTo(x + 7 * scale, y - 10 * scale, x + 16 * scale, y);
  ctx.stroke();
}
