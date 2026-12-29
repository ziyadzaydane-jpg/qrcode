const $ = id => document.getElementById(id);

function cleanUrl(text) {
  text = text.trim();
  if (!text || text.length > 1500 || /\s/.test(text)) return null;
  if (!text.includes("://")) text = "https://" + text;
  try {
    const u = new URL(text);
    const ok = ["http:", "https:"].includes(u.protocol) && u.hostname.replace(/^\.+|\.+$/g, "").includes(".");
    return ok && u.href.length <= 1500 ? u.href : null;
  } catch { return null; }
}

// Un QR trop clair est illisible : on assombrit la couleur choisie si besoin.
function safeColor(hex) {
  let rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
  while (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2] > 110) rgb = rgb.map(v => Math.floor(v * 0.9));
  return "#" + rgb.map(v => v.toString(16).padStart(2, "0")).join("");
}
function pickedColor() {
  const value = document.querySelector("input[name=color]:checked").value;
  return value === "custom" ? safeColor($("picker").value) : value;
}
$("picker").addEventListener("input", () => { $("customRadio").checked = true; });

function makePng(url, color) {
  const qr = qrcode(0, "M");
  qr.addData(url);
  qr.make();
  const n = qr.getModuleCount(), size = 10, border = 4;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = (n + border * 2) * size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = color;
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (qr.isDark(r, c)) ctx.fillRect((c + border) * size, (r + border) * size, size, size);
  return canvas.toDataURL("image/png");
}

$("form").addEventListener("submit", event => {
  event.preventDefault();
  const url = cleanUrl($("url").value);
  $("error").textContent = url ? "" : t("bad");
  $("result").hidden = !url;
  $("empty").hidden = !!url;
  if (!url) return;
  const png = makePng(url, pickedColor());
  $("img").src = png;
  $("download").href = png;
  $("link").textContent = url;
});
