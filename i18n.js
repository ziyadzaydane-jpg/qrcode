const I18N = {"fr": {"privacy": "Vos liens et vos images restent sur votre appareil.", "c5": "Bleu", "c6": "Violet", "c7": "Rose foncé", "c8": "Rouge", "c9": "Orange", "c10": "Turquoise", "c11": "Marron", "c12": "Gris foncé", "custom": "Autre couleur", "title": "Générateur et lecteur de QR code", "h1": "Transformez un lien en QR code", "intro": "Collez un lien, choisissez une couleur et téléchargez.", "url": "Lien", "color": "Couleur", "make": "Créer le QR code", "empty": "Votre QR code apparaîtra ici.", "download": "Télécharger PNG", "readTitle": "Lire un QR code", "readText": "Choisissez une image contenant un QR code (ou prenez une photo).", "choose": "Choisir une image", "open": "Ouvrir le lien", "bad": "Lien invalide. Exemple : exemple.com", "none": "Aucun QR code détecté. Essayez une image plus nette.", "theme": "Mode clair / sombre", "c1": "Bleu nuit", "c2": "Noir", "c3": "Vert", "c4": "Bordeaux"}, "ar": {"privacy": "تبقى روابطك وصورك على جهازك.", "c5": "أزرق", "c6": "بنفسجي", "c7": "وردي غامق", "c8": "أحمر", "c9": "برتقالي", "c10": "فيروزي", "c11": "بني", "c12": "رمادي غامق", "custom": "لون آخر", "title": "إنشاء وقراءة رمز QR", "h1": "حوّل رابطك إلى رمز QR", "intro": "ألصق الرابط، اختر لونًا ثم حمّل الرمز.", "url": "الرابط", "color": "اللون", "make": "إنشاء رمز QR", "empty": "سيظهر رمز QR هنا.", "download": "تحميل PNG", "readTitle": "قراءة رمز QR", "readText": "اختر صورة تحتوي على رمز QR (أو التقط صورة).", "choose": "اختيار صورة", "open": "فتح الرابط", "bad": "الرابط غير صحيح. مثال: exemple.com", "none": "لم يتم العثور على رمز QR. جرّب صورة أوضح.", "theme": "الوضع الفاتح / الداكن", "c1": "كحلي", "c2": "أسود", "c3": "أخضر", "c4": "عنابي"}, "en": {"privacy": "Your links and pictures stay on your device.", "c5": "Blue", "c6": "Purple", "c7": "Dark pink", "c8": "Red", "c9": "Orange", "c10": "Teal", "c11": "Brown", "c12": "Dark gray", "custom": "Custom color", "title": "QR code maker and reader", "h1": "Turn a link into a QR code", "intro": "Paste a link, pick a color and download it.", "url": "Link", "color": "Color", "make": "Create QR code", "empty": "Your QR code will appear here.", "download": "Download PNG", "readTitle": "Read a QR code", "readText": "Choose a picture with a QR code (or take a photo).", "choose": "Choose picture", "open": "Open link", "bad": "Invalid link. Example: exemple.com", "none": "No QR code found. Try a sharper picture.", "theme": "Light / dark mode", "c1": "Navy", "c2": "Black", "c3": "Green", "c4": "Burgundy"}};
let lang = "fr";
const t = key => I18N[lang][key];
const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
const load = k => { try { return localStorage.getItem(k); } catch { return null; } };

function setLang(value) {
  lang = I18N[value] ? value : "fr";
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t("title");
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  document.querySelectorAll("[data-c]").forEach(el => el.title = el.ariaLabel = t(el.dataset.c));
  $("theme").title = $("theme").ariaLabel = t("theme");
  $("error").textContent = "";
  $("decoded").textContent = "";
  $("open").hidden = true;
  $("lang").value = lang;
  save("lang", lang);
}
function setTheme(value) {
  document.documentElement.dataset.theme = value;
  save("theme", value);
}
$("lang").addEventListener("change", e => setLang(e.target.value));
$("theme").addEventListener("click", () =>
  setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"));
setTheme(load("theme") || (window.matchMedia?.("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
setLang(load("lang") || "fr");
