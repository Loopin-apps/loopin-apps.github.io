/* i18n.js — 한국어·영어 선택. apps.js 다음, main.js 전에 실행된다.
   고르는 순서: 주소 ?lang=en|ko → 저장한 선택(loopin-lang, Loopin 사이트 공통) → 브라우저 언어(한국어가 아니면 영어).
   검색 로봇은 항상 한국어. 메타 태그·공유 미리보기는 한국어 그대로 둔다. */
(() => {
  let l = new URLSearchParams(location.search).get("lang");
  if (l === "en" || l === "ko") { try { localStorage.setItem("loopin-lang", l); } catch (e) {} }
  else { try { l = localStorage.getItem("loopin-lang"); } catch (e) { l = null; } }
  if (l !== "en" && l !== "ko") l = /^ko\b/i.test(navigator.language || "") ? "ko" : "en";
  if (/bot|crawl|spider|slurp|Yeti|Daum|Lighthouse/i.test(navigator.userAgent)) l = "ko";
  const EN = l === "en";
  window.LANG = l;
  window.L = (ko, en) => (EN ? en : ko);
  const setLang = (v) => {
    try { localStorage.setItem("loopin-lang", v); } catch (e) {}
    const u = new URL(location.href); u.searchParams.set("lang", v); location.href = u.toString();
  };

  // 메뉴의 언어 버튼
  const nav = document.querySelector(".nav nav");
  if (nav) {
    const b = document.createElement("button");
    b.type = "button"; b.className = "lang-btn";
    b.textContent = EN ? "🌐 한국어" : "🌐 English";
    b.setAttribute("aria-label", EN ? "한국어로 보기" : "View in English");
    b.addEventListener("click", () => setLang(EN ? "ko" : "en"));
    nav.insertBefore(b, nav.querySelector(".btn"));
  }
  if (!EN) return;

  document.documentElement.lang = "en";
  if (window.SITE && SITE.en) Object.assign(SITE, SITE.en);

  // [선택자, 몇 번째, 바꿀 것(t=글자, h=HTML, 그 밖=속성), 영어]
  const T = [
    [".nav nav a", 0, "t", "Apps"], [".nav nav a", 1, "t", "Peace of mind"], [".nav nav a", 2, "t", "How it works"], [".nav nav a", 3, "t", "Get started"],
    [".hero h1 .line", 0, "t", "Little apps that"],
    [".hero h1 .line", 1, "h", '<span class="gradient-text" id="rotator">open instantly</span>'],
    [".hero h1 .line", 2, "t", "inside Toss"],
    [".hero-cta .btn-primary span", 0, "t", "Browse apps"], [".hero-cta .btn-ghost", 0, "t", "How does it work?"],
    [".stats dd", 0, "t", "Apps running"], [".stats dt", 1, "t", "0s"], [".stats dd", 1, "t", "Time to install or sign up"],
    [".stats dt", 2, "t", "0"], [".stats dd", 2, "t", "Servers collecting your records"],
    ["#why h2", 0, "t", "Easy, light and reassuring"], ["#why .sub", 0, "t", "Open it whenever you need it. Your records stay only on your phone."],
    ["#why .why h3", 0, "t", "No install"], ["#why .why p", 0, "t", "No need to download or update an app. Tap it in Toss and it opens."],
    ["#why .why h3", 1, "t", "No sign-up or login"], ["#why .why p", 1, "t", "No username or password to create. Just open it and start."],
    ["#why .why h3", 2, "t", "Records stay on your phone"], ["#why .why p", 2, "t", "Diary, medication and visit records are saved only on your phone."],
    ["#why .why h3", 3, "t", "No personal info collected"], ["#why .why p", 3, "t", "We don't ask for or collect personal details like your name or contact info."],
    ["#why .why-fine", 0, "t", "If you change phones or delete the Toss app, your records won't move over."],
    ["#apps h2", 0, "t", "Try them now"],
    ["#apps .sub", 0, "t", "Tap a card to open it right in the Toss app. On a computer, open it with a QR code. Toss is a Korean app, and these mini-apps are in Korean."],
    ["#how h2", 0, "t", "Three steps is all it takes"],
    ["#how .step h3", 0, "t", "Pick an app"], ["#how .step p", 0, "t", "Tap the app card you like."],
    ["#how .step h3", 1, "t", "Open in Toss"], ["#how .step p", 1, "t", "The Toss app opens and the mini-app starts right away. No install or sign-up needed."],
    ["#how .step h3", 2, "t", "Enjoy every day"], ["#how .step p", 2, "t", "Search the app's Korean name in the Toss search bar to find it again any time."],
    [".cta-card h2", 0, "t", "New apps keep coming ✨"], [".cta-card p", 0, "t", "Start with Today's Fortune, our most popular app."], ["#cta-top", 0, "t", "Open the popular app"],
    [".footer .fine", 0, "t", "This is not an official site of Toss (Viva Republica)."], ["#contact", 0, "t", "Contact"],
    [".modal-x", 0, "aria-label", "Close"],
    [".modal-search", 0, "h", 'If it doesn\'t open, search <b id="modal-search"></b> in the Toss app'],
    ["#copy-link", 0, "t", "Copy link"], ["#install-link", 0, "t", "Install Toss"], ["#open-link", 0, "t", "Open in Toss"],
  ];
  for (const [sel, i, how, en] of T) {
    const el = document.querySelectorAll(sel)[i];
    if (!el) continue;
    if (how === "t") el.textContent = en; else if (how === "h") el.innerHTML = en; else el.setAttribute(how, en);
  }
})();
