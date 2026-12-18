const translations = {
  en: {
    navDirections:"Research areas",navProjects:"Projects",navAbout:"About us",contact:"Contact",
    eyebrow:"Applied technology laboratory",headline:"Technology for<br>the <em>real world.</em>",
    intro:"We research, design and test engineering solutions, from the first hypothesis to a pilot launch.",
    explore:"Explore our areas",learn:"About the lab",areasKicker:"RESEARCH AREAS",areasTitle:"Areas of research",
    areasIntro:"Applied challenges at the intersection of engineering, technology, data and business.",
    d1:"Autonomous systems",d1p:"Uncrewed platforms and automation for agriculture and logistics.",
    d2:"Security",d2p:"Research into technologies for threat monitoring and the security of civilian infrastructure.",
    d3:"Computing and data",d3p:"Research into computing infrastructure and tools for working with data.",
    d4:"Technology transfer",d4p:"Finding solutions, assessing localization and preparing for industrial adoption.",
    projectsKicker:"PROJECTS",projectsTitle:"Portfolio",projectsIntro:"Examples of product research. These projects are in the research and preparation stage.",
    p1kind:"Agricultural technology",p1:"A folding uncrewed platform concept for agriculture. We are studying applications and pilot conditions.",
    p2kind:"Water purification technologies",p2:"An autonomous water purification concept based on reverse osmosis, designed to prepare water from open sources.",
    p3kind:"Security",p3:"A drone detector concept for civilian infrastructure security.",
    aboutKicker:"THE LAB",aboutTitle:"From idea to validation",aboutText:"ORB LAB brings together market research, engineering design and economic assessment. We define the challenge, test assumptions and identify conditions for a pilot.",
    step1:"Research",step2:"Design",step3:"Pilot",contactKicker:"CONTACT",contactTitle:"Have a challenge in mind?",
    contactText:"Share an idea, a research challenge or a proposal for a joint pilot.",write:"Write to us",
    footer:"Technology laboratory",back:"Back to top ↑",formTitle:"Your message",name:"Name",email:"Email",message:"Your challenge",
    formNote:"Copy your prepared message to share with the laboratory.",prepare:"Copy message",copied:"Message copied.",copyFailed:"Copy unavailable. Select and copy the message below."
  },
  ru: {
    navDirections:"Направления",navProjects:"Проекты",navAbout:"О лаборатории",contact:"Связаться",
    eyebrow:"Лаборатория прикладных технологий",headline:"Технологии для<br>реального <em>мира.</em>",
    intro:"Исследуем, проектируем и проверяем инженерные решения — от первой гипотезы до пилотного запуска.",
    explore:"Наши направления",learn:"О лаборатории",areasKicker:"НАПРАВЛЕНИЯ",areasTitle:"Области исследований",
    areasIntro:"Прикладные задачи на пересечении инженерии, технологий, данных и бизнеса.",
    d1:"Автономные системы",d1p:"Беспилотные платформы и автоматизация для сельского хозяйства и логистики.",
    d2:"Безопасность",d2p:"Исследование технологий для мониторинга угроз и повышения безопасности гражданской инфраструктуры.",
    d3:"Вычисления и данные",d3p:"Исследование вычислительной инфраструктуры и инструментов работы с данными.",
    d4:"Технологический трансфер",d4p:"Поиск решений, оценка локализации и подготовка к промышленному внедрению.",
    projectsKicker:"ПРОЕКТЫ",projectsTitle:"Портфель",projectsIntro:"Примеры направлений продуктовой работы. Проекты находятся на этапе исследования и подготовки.",
    p1kind:"Агротехнологии",p1:"Концепция складной беспилотной платформы для задач агробизнеса. Изучаем сценарии применения и условия пилота.",
    p2kind:"Технологии водоочистки",p2:"Концепция автономной системы очистки воды на основе обратного осмоса. Цель — подготовка воды из открытых источников.",
    p3kind:"Безопасность",p3:"Концепция детектора дронов для задач безопасности гражданской инфраструктуры.",
    aboutKicker:"ЛАБОРАТОРИЯ",aboutTitle:"От идеи к проверке",aboutText:"ORB LAB объединяет исследование рынка, инженерное проектирование и оценку экономики. Мы разбираем задачу, проверяем допущения и определяем условия для пилота.",
    step1:"Исследование",step2:"Проектирование",step3:"Пилот",contactKicker:"КОНТАКТ",contactTitle:"Обсудим вашу задачу?",
    contactText:"Предложите идею, исследовательскую задачу или совместный пилот.",write:"Написать нам",
    footer:"Лаборатория технологий",back:"Наверх ↑",formTitle:"Ваше сообщение",name:"Имя",email:"Email",message:"Задача",
    formNote:"Скопируйте подготовленное сообщение для передачи лаборатории.",prepare:"Скопировать сообщение",copied:"Сообщение скопировано.",copyFailed:"Скопируйте сообщение из поля ниже."
  }
};
let currentLanguage = "ru";
const languageButton = document.querySelector("#language");
function setLanguage(lang) {
  currentLanguage = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    el.textContent = translations[lang][el.dataset.i18n];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    el.innerHTML = translations[lang][el.dataset.i18nHtml];
  });
  languageButton.innerHTML = (lang === "ru" ? "RU" : "EN") + " <span>⌄</span>";
  languageButton.setAttribute("aria-label", lang === "ru" ? "Switch to English" : "Переключить на русский");
}
languageButton.addEventListener("click", () => setLanguage(currentLanguage === "ru" ? "en" : "ru"));
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#navigation");
function closeMenu() {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
}
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", closeMenu));
document.addEventListener("keydown", e => { if(e.key === "Escape") closeMenu(); });
const dialog = document.querySelector("#contact-dialog");
document.querySelector("#open-contact").addEventListener("click", () => dialog.showModal());
dialog.querySelector(".close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", e => { if(e.target === dialog) dialog.close(); });
document.querySelector("#contact-form").addEventListener("submit", async e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  const message = `${data.get("name")} · ${data.get("email")}\n\n${data.get("message")}`;
  const note = dialog.querySelector(".form-note");
  try {
    await navigator.clipboard.writeText(message);
    note.textContent = translations[currentLanguage].copied;
  } catch {
    let output = dialog.querySelector(".copy-output");
    if (!output) {
      output = document.createElement("textarea");
      output.className = "copy-output";
      output.readOnly = true;
      e.currentTarget.append(output);
    }
    output.value = message;
    output.select();
    note.textContent = translations[currentLanguage].copyFailed;
  }
});
