/* =====================================================================
   MONGOL_HUU GAMES — LANGUAGE SYSTEM (Mongolian / English)
   ---------------------------------------------------------------------
   - All interface text lives in the TRANSLATIONS object below.
   - In HTML, an element with data-i18n="key" gets its text from here.
   - data-i18n-attr="placeholder:key; aria-label:key" translates attributes.
   - The chosen language is saved in the browser (localStorage), so it
     stays the same when visitors move between pages.
   - Game titles and descriptions are translated in js/games.js.

   To change a text: find its key below and edit both "mn" and "en".
   ===================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "mh-lang";
  var DEFAULT_LANG = "mn";
  var SUPPORTED = ["mn", "en"];

  var TRANSLATIONS = {
    mn: {
      /* Navigation and general */
      "skip": "Үндсэн агуулга руу шилжих",
      "nav.home": "Нүүр",
      "nav.games": "Тоглоомууд",
      "nav.about": "Бидний тухай",
      "nav.contact": "Холбоо барих",
      "nav.upload": "Тоглоом нэмэх",
      "nav.menu": "Цэс",
      "nav.main": "Үндсэн цэс",
      "nav.close": "Цэсийг хаах",
      "nav.language": "Хэл сонгох",
      "brand.type": "Бие даасан тоглоом хөгжүүлэгч студи",

      /* Page titles (browser tab) and descriptions */
      "meta.home.title": "Mongol_Huu Games — Бие даасан тоглоом хөгжүүлэгч студи",
      "meta.home.desc": "Mongol_Huu Games бол түүх, стратеги, адал явдлаас санаа авсан өвөрмөц тоглоом болон туршилтын төслүүд бүтээдэг бие даасан студи.",
      "meta.game.title": "Тоглоом",
      "meta.about.title": "Бидний тухай",
      "meta.about.desc": "Mongol_Huu Games бие даасан тоглоом хөгжүүлэгч студийн тухай.",
      "meta.contact.title": "Холбоо барих",
      "meta.contact.desc": "Mongol_Huu Games студитэй холбогдох.",
      "meta.upload.title": "Тоглоом байршуулах | Mongol_Huu Games",
      "meta.upload.desc": "Тоглоомоо Mongol_Huu Games сайтад нийтлэх заавар.",

      /* Hero */
      "hero.tagline": "БҮТЭЭ. ТОГЛО. ЭЗЭЛ.",
      "hero.text": "Бид түүх, стратеги, адал явдлаас санаа авсан өвөрмөц тоглоомууд болон туршилтын төслүүд бүтээдэг.",
      "hero.explore": "Тоглоомуудыг үзэх",
      "hero.about": "Студийн тухай",
      "hero.upload": "Тоглоом байршуулах",

      /* Home sections */
      "home.featured.title": "Онцлох тоглоомууд",
      "home.featured.text": "Студийн гол төслүүд.",
      "home.latest.title": "Сүүлд гарсан",
      "home.latest.text": "Хамгийн сүүлийн хувилбарууд болон шинэ төслүүд.",
      "home.library.title": "Тоглоомын сан",
      "home.library.text": "Бүх тоглоомыг хайж, төрлөөр нь шүүж үзээрэй.",
      "home.empty": "Одоогоор тоглоом нэмэгдээгүй байна. Өөрийн тоглоомыг нийтлэх зааврыг үзээрэй.",
      "home.viewAll": "Бүх тоглоомыг үзэх",

      /* Library filters */
      "filter.search": "Тоглоом хайх",
      "filter.searchPlaceholder": "Нэр, төрөл, тайлбараар хайх…",
      "filter.genre": "Төрөл",
      "filter.platform": "Платформ",
      "filter.all": "Бүгд",
      "filter.results.one": "{n} тоглоом",
      "filter.results.many": "{n} тоглоом",
      "filter.none": "Хайлтад тохирох тоглоом олдсонгүй.",
      "filter.clear": "Шүүлтүүрийг арилгах",
      "filter.noscript": "Тоглоомын жагсаалтыг харахын тулд хөтөч дээрээ JavaScript-ийг идэвхжүүлнэ үү.",

      /* Game fields */
      "field.genre": "Төрөл",
      "field.platform": "Платформ",
      "field.status": "Төлөв",
      "field.version": "Хувилбар",
      "field.fileSize": "Файлын хэмжээ",
      "field.releaseDate": "Гарсан огноо",
      "field.unknown": "Тодорхойгүй",

      /* Buttons */
      "btn.download": "Татах",
      "btn.comingSoon": "Тун удахгүй",
      "btn.details": "Дэлгэрэнгүй",
      "btn.play": "Онлайн тоглох",
      "btn.back": "Тоглоомын сан руу буцах",
      "badge.sample": "ЖИШЭЭ",

      /* Statuses */
      "status.released": "Гарсан",
      "status.early-access": "Эрт хандалт",
      "status.in-development": "Хөгжүүлэлтэд",
      "status.coming-soon": "Тун удахгүй",

      /* Genres */
      "genre.strategy": "Стратеги",
      "genre.action": "Тулаант",
      "genre.adventure": "Адал явдалт",
      "genre.survival": "Амьд үлдэх",
      "genre.puzzle": "Оньсого",
      "genre.simulation": "Симуляц",
      "genre.rpg": "Дүрийн тоглоом (RPG)",
      "genre.platformer": "Платформер",
      "genre.shooter": "Буудлагын",
      "genre.historical": "Түүхэн",
      "genre.experimental": "Туршилтын",

      /* Platforms */
      "platform.windows": "Windows",
      "platform.browser": "Вэб хөтөч",

      /* Game detail page */
      "detail.about": "Тоглоомын тухай",
      "detail.features": "Онцлог",
      "detail.screenshots": "Дэлгэцийн зургууд",
      "detail.requirements": "Системийн шаардлага",
      "detail.minimum": "Хамгийн бага",
      "detail.recommended": "Санал болгох",
      "detail.downloadTitle": "Татаж авах",
      "detail.zipNote": "ZIP файл GitHub Releases дээр байрладаг.",
      "detail.notUploaded": "Татах файл хараахан байршуулаагүй байна. Файл бэлэн болмогц энд татах товч гарна.",
      "detail.notFound.title": "Тоглоом олдсонгүй",
      "detail.notFound.text": "Энэ холбоос буруу эсвэл тоглоом устгагдсан байж магадгүй. Доорх тоглоомуудаас сонгоно уу.",
      "detail.sampleNote": "Энэ бол жишээ бичлэг. Өөрийн тоглоомын мэдээллийг js/games.js файлд оруулна уу.",
      "detail.screenshotAlt": "{title} — дэлгэцийн зураг {n}",
      "detail.coverAlt": "{title} — нүүр зураг",
      "detail.openShot": "Дэлгэцийн зураг {n}-г томоор харах",

      /* Requirement rows */
      "req.os": "Үйлдлийн систем",
      "req.processor": "Процессор",
      "req.memory": "Санах ой",
      "req.graphics": "График",
      "req.storage": "Хадгалах зай",
      "req.browser": "Хөтөч",
      "req.other": "Бусад",

      /* Lightbox */
      "lightbox.close": "Хаах",
      "lightbox.prev": "Өмнөх зураг",
      "lightbox.next": "Дараагийн зураг",

      /* About page */
      "about.title": "Бидний тухай",
      "about.lead": "Mongol_Huu Games бол өвөрмөц тоглоом болон туршилтын төслүүд бүтээдэг бие даасан тоглоом хөгжүүлэгч студи юм.",
      "about.p1": "Бид түүх, стратеги, хүний зориг тэвчээрээс санаа авдаг. Том компанийн хязгаарлалтгүйгээр шинэ санааг чөлөөтэй туршиж, жижиг ч гэсэн цогц, сэтгэлд үлдэх тоглоомын туршлага бүтээхийг зорьдог.",
      "about.p2": "Бүрэн хэмжээний тоглоомоос гадна шинэ механик, хэв маяг, санааг шалгах туршилтын төслүүд хийдэг. Тэдгээрийн зарим нь дараагийн том тоглоомын үндэс болдог.",
      "about.values.title": "Бидний зарчим",
      "about.v1.title": "Өвөрмөц тоглоомууд",
      "about.v1.text": "Тоглоом бүрийг өөрсдөө санаачилж, зохиож, хөгжүүлдэг.",
      "about.v2.title": "Туршилтын төслүүд",
      "about.v2.text": "Шинэ механик, хэв маяг, санааг жижиг прототипээр туршдаг.",
      "about.v3.title": "Түүхээс сэдэвлэсэн",
      "about.v3.text": "Цэргийн түүх, тал нутгийн өв уламжлал бидний ертөнцийг бүрдүүлдэг.",
      "about.v4.title": "Тоглогч төвтэй",
      "about.v4.text": "Тоглогчдын санал хүсэлтийг сонсож, тоглоомоо тасралтгүй сайжруулдаг.",
      "about.games.title": "Манай тоглоомууд",
      "about.games.count": "Тоглоомын санд одоогоор {n} төсөл байна.",
      "about.cta.title": "Хамтран ажиллах уу?",
      "about.cta.text": "Санал, хамтын ажиллагаа, хэвлэлийн асуудлаар бидэнтэй холбогдоорой.",
      "about.cta.button": "Холбоо барих",

      /* Game publishing page */
      "upload.title": "Өөрийн тоглоомыг байршуулах",
      "upload.lead": "Тоглоомын файлаа GitHub Releases-д оруулаад, доорх заавраар сайтад нийтлээрэй.",
      "upload.notice": "Тоглоомоо эхлээд Godot, Unity зэрэг хөгжүүлэлтийн программ дээр хийнэ. Энэ сайт статик тул эндээс шууд тоглоом хийх эсвэл файл хадгалахгүй. GitHub Releases нь тоглоомын файлыг байршуулж, татах холбоос үүсгэнэ. Оруулсан файлыг олон нийт татаж авах боломжтой.",
      "upload.step1.title": "Тоглоомоо ZIP файл болго",
      "upload.step1.text": "Windows тоглоом бол ажиллуулах .exe болон түүнд хэрэгтэй файлуудаа нэг хавтаст хийж ZIP болго. Browser тоглоом бол ажиллах index.html болон asset-уудаа ZIP болго. Файлын нэрэнд зай бүү ашигла.",
      "upload.step2.title": "GitHub Releases-д файлаа upload хий",
      "upload.step2.text": "Доорх товчийг дарж шинэ release нээ. Tag-д v1.0.0 шиг хувилбарын дугаар өгөөд, ZIP файлаа Assets хэсэгт чирж оруулан release-ээ нийтэл.",
      "upload.releaseButton": "GitHub Releases нээх",
      "upload.step3.title": "Татах холбоосоо хуул",
      "upload.step3.text": "Нийтэлсэн release-ийн Assets хэсгээс ZIP файлын нэр дээр дарж холбоосыг хуул. Холбоос нь /releases/download/.../тоглоом.zip гэж төгссөн байна.",
      "upload.step4.title": "Тоглоомоо сайтын жагсаалтад нэм",
      "upload.step4.text": "Доорх товчоор js/games.js файлыг нээ. window.MH_GAMES жагсаалтын дотор өөрийн тоглоомын мэдээллийг бичээд downloadUrl талбарт хуулсан холбоосоо тавь. Хадгалахын тулд Commit changes дар.",
      "upload.editButton": "Тоглоомын жагсаалт нээх",
      "upload.template.title": "Тоглоомын мэдээллийн жишээ",
      "upload.template.text": "Энэ жишээг хуулж, өөрийн мэдээллээр солиод window.MH_GAMES = [ ] дотор байрлуул. downloadUrl-д өөрийн ZIP холбоосыг тавих хүртэл хоосон үлдээ.",
      "upload.help": "Cover зургийг assets/images/ хавтаст тусад нь upload хийгээд cover талбарт замыг нь бич. Жагсаалтыг хадгалсны дараа сайт шинэчлэгдэхэд хэдэн минут шаардагдаж болно.",

      /* Contact page */
      "contact.title": "Холбоо барих",
      "contact.lead": "Санал хүсэлт, хамтын ажиллагаа, хэвлэл мэдээллийн асуудлаар бидэнтэй холбогдоорой.",
      "contact.email.title": "И-мэйл",
      "contact.email.placeholder": "[СТУДИЙН И-МЭЙЛ]",
      "contact.social.title": "Сошиал сувгууд",
      "contact.placeholderTag": "Түр орлуулагч",
      "contact.placeholderNote": "Түр орлуулагч. Жинхэнэ хаягаа js/main.js файлын SITE хэсэгт оруулна уу.",
      "contact.linkMissing": "Холбоос нэмээгүй",
      "contact.form.title": "Зурвас илгээх",
      "contact.form.name": "Таны нэр",
      "contact.form.email": "Таны и-мэйл",
      "contact.form.subject": "Сэдэв",
      "contact.form.message": "Зурвас",
      "contact.form.send": "И-мэйлээр илгээх",
      "contact.form.help": "Илгээх товч таны и-мэйл програмыг бэлэн зурвастай нээнэ. Сервер шаардлагагүй.",
      "contact.form.disabled": "Студийн и-мэйл хаяг тохируулагдаагүй тул илгээх боломжгүй байна.",
      "contact.form.opening": "И-мэйл програм нээгдэж байна…",
      "contact.form.invalid": "Нэр, и-мэйл, зурвасаа бүрэн бөглөнө үү.",

      /* Footer */
      "footer.rights": "Бүх эрх хуулиар хамгаалагдсан.",
      "footer.nav": "Цэс",
      "footer.follow": "Биднийг дагаарай"
    },

    en: {
      "skip": "Skip to main content",
      "nav.home": "Home",
      "nav.games": "Games",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.upload": "Publish a game",
      "nav.menu": "Menu",
      "nav.main": "Main navigation",
      "nav.close": "Close menu",
      "nav.language": "Choose language",
      "brand.type": "Independent Game Development Studio",

      "meta.home.title": "Mongol_Huu Games — Independent Game Development Studio",
      "meta.home.desc": "Mongol_Huu Games is an independent studio creating original games and experimental projects inspired by history, strategy and adventure.",
      "meta.game.title": "Game",
      "meta.about.title": "About",
      "meta.about.desc": "About Mongol_Huu Games, an independent game development studio.",
      "meta.contact.title": "Contact",
      "meta.contact.desc": "Get in touch with Mongol_Huu Games.",
      "meta.upload.title": "Publish a game | Mongol_Huu Games",
      "meta.upload.desc": "How to publish your game on the Mongol_Huu Games website.",

      "hero.tagline": "CREATE. PLAY. CONQUER.",
      "hero.text": "We build original games and experimental projects inspired by history, strategy and adventure.",
      "hero.explore": "Explore Games",
      "hero.about": "About the Studio",
      "hero.upload": "Publish a game",

      "home.featured.title": "Featured games",
      "home.featured.text": "The studio's main projects.",
      "home.latest.title": "Latest releases",
      "home.latest.text": "The newest versions and projects.",
      "home.library.title": "Game library",
      "home.library.text": "Search every game and filter by genre or platform.",
      "home.empty": "No games have been added yet. See how to publish your own game.",
      "home.viewAll": "View all games",

      "filter.search": "Search games",
      "filter.searchPlaceholder": "Search by title, genre or description…",
      "filter.genre": "Genre",
      "filter.platform": "Platform",
      "filter.all": "All",
      "filter.results.one": "{n} game",
      "filter.results.many": "{n} games",
      "filter.none": "No games match your search.",
      "filter.clear": "Clear filters",
      "filter.noscript": "Turn on JavaScript in your browser to see the game list.",

      "field.genre": "Genre",
      "field.platform": "Platform",
      "field.status": "Status",
      "field.version": "Version",
      "field.fileSize": "File size",
      "field.releaseDate": "Release date",
      "field.unknown": "TBA",

      "btn.download": "Download",
      "btn.comingSoon": "Coming Soon",
      "btn.details": "Details",
      "btn.play": "Play Online",
      "btn.back": "Back to game library",
      "badge.sample": "SAMPLE",

      "status.released": "Released",
      "status.early-access": "Early Access",
      "status.in-development": "In Development",
      "status.coming-soon": "Coming Soon",

      "genre.strategy": "Strategy",
      "genre.action": "Action",
      "genre.adventure": "Adventure",
      "genre.survival": "Survival",
      "genre.puzzle": "Puzzle",
      "genre.simulation": "Simulation",
      "genre.rpg": "RPG",
      "genre.platformer": "Platformer",
      "genre.shooter": "Shooter",
      "genre.historical": "Historical",
      "genre.experimental": "Experimental",

      "platform.windows": "Windows",
      "platform.browser": "Browser",

      "detail.about": "About the game",
      "detail.features": "Features",
      "detail.screenshots": "Screenshots",
      "detail.requirements": "System requirements",
      "detail.minimum": "Minimum",
      "detail.recommended": "Recommended",
      "detail.downloadTitle": "Download",
      "detail.zipNote": "ZIP file hosted on GitHub Releases.",
      "detail.notUploaded": "The download file hasn't been uploaded yet. A download button will appear here as soon as it is.",
      "detail.notFound.title": "Game not found",
      "detail.notFound.text": "This link may be wrong, or the game was removed. Pick one of the games below.",
      "detail.sampleNote": "This is a sample entry. Put your own game details in js/games.js.",
      "detail.screenshotAlt": "{title} — screenshot {n}",
      "detail.coverAlt": "{title} — cover art",
      "detail.openShot": "Open screenshot {n} in full size",

      "req.os": "Operating system",
      "req.processor": "Processor",
      "req.memory": "Memory",
      "req.graphics": "Graphics",
      "req.storage": "Storage",
      "req.browser": "Browser",
      "req.other": "Other",

      "lightbox.close": "Close",
      "lightbox.prev": "Previous screenshot",
      "lightbox.next": "Next screenshot",

      "about.title": "About us",
      "about.lead": "Mongol_Huu Games is an independent game development studio creating original games and experimental projects.",
      "about.p1": "We draw inspiration from history, strategy and human resilience. Free from big-studio constraints, we try new ideas freely and aim to build compact but complete game experiences that stay with players.",
      "about.p2": "Alongside full games, we make experimental projects to test new mechanics, styles and ideas. Some of them become the foundation of our next big game.",
      "about.values.title": "What drives us",
      "about.v1.title": "Original games",
      "about.v1.text": "Every game is conceived, designed and developed in-house.",
      "about.v2.title": "Experimental projects",
      "about.v2.text": "We test new mechanics, styles and ideas through small prototypes.",
      "about.v3.title": "Inspired by history",
      "about.v3.text": "Military history and the heritage of the steppe shape our worlds.",
      "about.v4.title": "Player first",
      "about.v4.text": "We listen to player feedback and keep improving our games.",
      "about.games.title": "Our games",
      "about.games.count": "The game library currently has {n} projects.",
      "about.cta.title": "Want to work together?",
      "about.cta.text": "Reach out for feedback, collaboration or press inquiries.",
      "about.cta.button": "Contact us",

      "upload.title": "Publish your game",
      "upload.lead": "Upload your game files to GitHub Releases, then follow these steps to list your game on the website.",
      "upload.notice": "First build your game in a development tool such as Godot or Unity. This static website cannot create games or store uploads directly. GitHub Releases hosts the game file and provides a download link. Uploaded files will be publicly downloadable.",
      "upload.step1.title": "Package your game as a ZIP",
      "upload.step1.text": "For a Windows game, put the runnable .exe and its required files in one folder and ZIP it. For a browser game, ZIP the working index.html and its assets. Avoid spaces in the filename.",
      "upload.step2.title": "Upload the file to GitHub Releases",
      "upload.step2.text": "Open a new release using the button below. Choose a version tag such as v1.0.0, drag your ZIP into the Assets area, and publish the release.",
      "upload.releaseButton": "Open GitHub Releases",
      "upload.step3.title": "Copy your download link",
      "upload.step3.text": "In the published release's Assets section, click your ZIP filename and copy its link. The URL should end with /releases/download/.../your-game.zip.",
      "upload.step4.title": "Add the game to the website",
      "upload.step4.text": "Open js/games.js with the button below. Add your game's details inside the window.MH_GAMES list and paste your copied link into downloadUrl. Click Commit changes to save.",
      "upload.editButton": "Open the game list",
      "upload.template.title": "Game information template",
      "upload.template.text": "Copy this example, replace it with your details, and put it inside window.MH_GAMES = [ ]. Leave downloadUrl empty until your own ZIP link is ready.",
      "upload.help": "Upload your cover image separately to assets/images/ and put its path in the cover field. The website may take a few minutes to update after you save the game list.",

      "contact.title": "Contact",
      "contact.lead": "Get in touch for feedback, collaboration or press inquiries.",
      "contact.email.title": "Email",
      "contact.email.placeholder": "[STUDIO EMAIL]",
      "contact.social.title": "Social channels",
      "contact.placeholderTag": "Placeholder",
      "contact.placeholderNote": "Placeholder. Add your real details in the SITE section of js/main.js.",
      "contact.linkMissing": "Link not added",
      "contact.form.title": "Send a message",
      "contact.form.name": "Your name",
      "contact.form.email": "Your email",
      "contact.form.subject": "Subject",
      "contact.form.message": "Message",
      "contact.form.send": "Send by email",
      "contact.form.help": "The send button opens your email app with the message ready. No server needed.",
      "contact.form.disabled": "Sending is unavailable until a studio email address is set.",
      "contact.form.opening": "Opening your email app…",
      "contact.form.invalid": "Please fill in your name, email and message.",

      "footer.rights": "All rights reserved.",
      "footer.nav": "Menu",
      "footer.follow": "Follow us"
    }
  };

  /* ---------- storage helpers (safe if storage is blocked) ---------- */
  var storageOK = (function () {
    try {
      var k = "__mh_test__";
      window.localStorage.setItem(k, "1");
      window.localStorage.removeItem(k);
      return true;
    } catch (e) {
      return false;
    }
  })();

  function readStored() {
    if (!storageOK) return null;
    try { return window.localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  function writeStored(lang) {
    if (!storageOK) return;
    try { window.localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  }

  function fromUrl() {
    try {
      var p = new URLSearchParams(window.location.search).get("lang");
      return p && SUPPORTED.indexOf(p) !== -1 ? p : null;
    } catch (e) {
      return null;
    }
  }

  var current = fromUrl() || readStored() || DEFAULT_LANG;
  if (SUPPORTED.indexOf(current) === -1) current = DEFAULT_LANG;
  if (fromUrl()) writeStored(current);

  /* ---------- public helpers ---------- */
  function t(key, vars) {
    var dict = TRANSLATIONS[current] || TRANSLATIONS[DEFAULT_LANG];
    var text = dict[key];
    if (text === undefined) text = TRANSLATIONS.en[key];
    if (text === undefined) text = key;
    if (vars) {
      Object.keys(vars).forEach(function (name) {
        text = text.split("{" + name + "}").join(String(vars[name]));
      });
    }
    return text;
  }

  // Picks the right language from a { mn: "...", en: "..." } value.
  function pick(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      if (value[current] !== undefined && value[current] !== "") return value[current];
      return value.en !== undefined ? value.en : (value.mn !== undefined ? value.mn : "");
    }
    return value === undefined || value === null ? "" : value;
  }

  function has(key) {
    return TRANSLATIONS.en[key] !== undefined;
  }

  // Text for a key in a specific language (used so search works in both languages).
  function tIn(lang, key) {
    var dict = TRANSLATIONS[lang] || {};
    return dict[key] !== undefined ? dict[key] : "";
  }

  // If storage is blocked, keep the language by adding ?lang= to internal links.
  function tagInternalLinks(root) {
    if (storageOK) return;
    var links = (root || document).querySelectorAll("a[href]");
    Array.prototype.forEach.call(links, function (a) {
      var href = a.getAttribute("href");
      if (!href || /^(https?:|mailto:|tel:|#)/i.test(href) || !/\.html/i.test(href)) return;
      var hash = "";
      var i = href.indexOf("#");
      if (i !== -1) { hash = href.slice(i); href = href.slice(0, i); }
      href = href.replace(/([?&])lang=[a-z]+&?/i, "$1").replace(/[?&]$/, "");
      href += (href.indexOf("?") === -1 ? "?" : "&") + "lang=" + current;
      a.setAttribute("href", href + hash);
    });
  }

  function apply(root) {
    root = root || document;

    Array.prototype.forEach.call(root.querySelectorAll("[data-i18n]"), function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    Array.prototype.forEach.call(root.querySelectorAll("[data-i18n-attr]"), function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
      });
    });

    if (root === document) {
      document.documentElement.lang = current;

      var body = document.body;
      var titleKey = body && body.getAttribute("data-title-key");
      if (titleKey) {
        var titleText = t(titleKey);
        document.title = titleKey === "meta.home.title" ? titleText : titleText + " | Mongol_Huu Games";
      }
      var descKey = body && body.getAttribute("data-desc-key");
      var meta = document.querySelector('meta[name="description"]');
      if (descKey && meta) meta.setAttribute("content", t(descKey));

      Array.prototype.forEach.call(document.querySelectorAll("[data-lang-option]"), function (btn) {
        var on = btn.getAttribute("data-lang-option") === current;
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      });

      document.documentElement.classList.remove("i18n-wait");
    }

    tagInternalLinks(root);
  }

  function setLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1 || lang === current) return;
    current = lang;
    writeStored(lang);
    apply(document);
    document.dispatchEvent(new CustomEvent("mh:langchange", { detail: { lang: lang } }));
  }

  function getLang() {
    return current;
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-lang-option]") : null;
    if (btn) {
      e.preventDefault();
      setLang(btn.getAttribute("data-lang-option"));
    }
  });

  window.MH_I18N = { t: t, tIn: tIn, pick: pick, has: has, apply: apply, setLang: setLang, getLang: getLang, languages: SUPPORTED };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { apply(document); });
  } else {
    apply(document);
  }
})();
