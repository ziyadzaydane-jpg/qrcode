function showDecoded(text) {
  $("decoded").textContent = text || t("none");
  const isLink = !!text && /^https?:\/\//i.test(text);
  $("open").hidden = !isLink;
  if (isLink) $("open").href = text;
}

$("file").addEventListener("change", event => {
  const file = event.target.files[0];
  if (!file) return;
  const img = new Image();
  const src = URL.createObjectURL(file);
  img.onload = () => {
    const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const code = jsQR(data.data, data.width, data.height);
    showDecoded(code && code.data);
    URL.revokeObjectURL(src);
  };
  img.onerror = () => { showDecoded(null); URL.revokeObjectURL(src); };
  img.src = src;
  event.target.value = "";
});
