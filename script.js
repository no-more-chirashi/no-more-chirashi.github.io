const translations = {
  ja: {
    skip: "本文へ移動",
    heroEyebrow: "豊島区・住民参加型の取り組み",
    heroTitle:
      '<span class="hero__line">チラシを減らす、</span><br><span class="hero__line">小さな一歩。</span>',
    heroLead: "ポストに貼るだけで、不要なチラシを減らせるかもしれません。",
    heroButton: "試行を見てみる",
    contactLink: "お問い合わせ",
    stickerText: "無断投函お断り",
    heroNote: "迷惑をかけない、シンプルなステッカー。",
    aboutTitle: '<span class="brand-name">No More Chirashi</span>とは',
    aboutLead: "住民が不要なチラシを減らすための、小さな地域の取り組みです。",
    aboutBody:
      "まずはステッカーをポストに届けます。貼るかどうかは、各ご家庭が決めます。その判断を、配布する人にも見える形にすることが目的です。",
    whyTitle: "なぜ始めるのか",
    reasonOneTitle: "紙のごみを減らす",
    reasonOneBody: "必要とされないチラシを減らすことで、紙の無駄を減らせます。",
    reasonTwoTitle: "選ぶ自由を大切にする",
    reasonTwoBody: "ステッカーを貼るかどうかは、各家庭の自由です。",
    reasonThreeTitle: "地域から始める",
    reasonThreeBody: "小さな試行から始め、学びながら少しずつ広げます。",
    pilotTitle: "最初の試行",
    pilotLabel: "FIRST PILOT",
    pilotHeading: "池袋1〜3丁目で、250世帯へ",
    pilotBody:
      "池袋1〜3丁目の小さなエリアから始めます。配布する正確な範囲は、これから決めます。",
    pilotItemOne: "ステッカーを1世帯につき1枚届けます",
    pilotItemTwo: "貼るかどうかは住民が決めます",
    pilotItemThree: "個人情報や住所は記録しません",
    noticeTitle: "ステッカーについて",
    noticeBody:
      "このステッカーはご家庭の希望を示します。すべての配布者が停止することを保証するものではありません。",
    feedbackTitle: "フィードバック",
    feedbackLead: "試行がうまくいっているか、みんなの声から学びたいです。",
    feedbackStatus: "準備中",
    feedbackHeading: "フィードバックフォーム",
    feedbackBody:
      "フォームは後日公開します。公開後は、ステッカーを受け取った方の体験を匿名で伺います。",
    contactTitle: "お問い合わせ・協力",
    contactLead: "質問、協力の申し出、地域での配布に関する連絡はメールでお願いします。",
    emailButton: "メールを送る",
    privacyTitle: "プライバシー",
    privacyBody:
      "このウェブサイトでは、メールで送られた個人情報を、問い合わせへの回答以外の目的には使用しません。配布の試行では、住所や個人情報を記録しません。フィードバックフォームが公開された後は、そのフォームの個人情報の取り扱いについても明記します。",
    footerText: "チラシを減らす、小さな地域の取り組み。",
  },
  en: {
    skip: "Skip to main content",
    heroEyebrow: "A community initiative in Toshima-ku",
    heroTitle:
      '<span class="hero__line">A small step</span><br><span class="hero__line">toward less chirashi.</span>',
    heroLead: "A simple sticker may help reduce unwanted flyers in your mailbox.",
    heroButton: "Explore the pilot",
    contactLink: "Contact",
    stickerText: "No unsolicited flyers",
    heroNote: "A simple sticker that keeps the message clear.",
    aboutTitle: "What is No More Chirashi?",
    aboutLead: "A small community initiative to reduce unwanted flyers.",
    aboutBody:
      "We begin by delivering stickers to mailboxes. Each household decides whether to place one. The goal is to make that choice visible to people who distribute flyers.",
    whyTitle: "Why we are doing this",
    reasonOneTitle: "Reduce paper waste",
    reasonOneBody: "Reducing unwanted flyers can help reduce unnecessary paper.",
    reasonTwoTitle: "Respect personal choice",
    reasonTwoBody: "Every household decides whether to use the sticker.",
    reasonThreeTitle: "Start with the community",
    reasonThreeBody: "We begin with a small pilot and expand as we learn.",
    pilotTitle: "The first pilot",
    pilotLabel: "FIRST PILOT",
    pilotHeading: "250 households in Ikebukuro 1–3 chome",
    pilotBody:
      "We will begin in a small area of Ikebukuro 1–3 chome. The exact delivery boundary will be decided later.",
    pilotItemOne: "One sticker will be delivered to each household",
    pilotItemTwo: "Residents decide whether to place it",
    pilotItemThree: "No personal information or addresses will be recorded",
    noticeTitle: "About the sticker",
    noticeBody:
      "The sticker expresses a household's preference. It cannot guarantee that every distributor will stop.",
    feedbackTitle: "Feedback",
    feedbackLead: "We want to learn from the community whether the pilot is working.",
    feedbackStatus: "COMING LATER",
    feedbackHeading: "Feedback form",
    feedbackBody:
      "The form will be published later. It will ask recipients to share their experience anonymously.",
    contactTitle: "Contact and collaboration",
    contactLead:
      "Please email us with questions, offers to help, or ideas about local delivery.",
    emailButton: "Send an email",
    privacyTitle: "Privacy",
    privacyBody:
      "Personal information sent by email is used only to respond to your enquiry. The pilot does not record addresses or personal information. The privacy handling of the feedback form will be stated when that form is published.",
    footerText: "A small community initiative to reduce flyers.",
  },
};

const languageToggle = document.querySelector("[data-language-toggle]");
const storedLanguage = localStorage.getItem("no-more-chirashi-language");
let currentLanguage = storedLanguage === "en" ? "en" : "ja";

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language;
  document.title =
    language === "ja"
      ? "No More Chirashi | チラシを減らそう"
      : "No More Chirashi | Less unwanted flyers";

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    const translation = translations[language][key];

    if (translation) {
      element.innerHTML = translation;
    }
  });

  const isEnglish = language === "en";
  languageToggle.setAttribute("aria-pressed", String(isEnglish));
  languageToggle.setAttribute(
    "aria-label",
    isEnglish ? "Switch to Japanese" : "Switch to English",
  );
  languageToggle.querySelector("span:first-child").textContent = isEnglish
    ? "EN"
    : "JP";
  languageToggle.querySelector("span:last-child").textContent = isEnglish
    ? "JP"
    : "EN";
  localStorage.setItem("no-more-chirashi-language", language);
}

languageToggle.addEventListener("click", () => {
  applyLanguage(currentLanguage === "ja" ? "en" : "ja");
});

applyLanguage(currentLanguage);
