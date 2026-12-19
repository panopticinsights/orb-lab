(function () {
  const languages = [
    { id: "ru", code: "RU", name: "Русский", flag: "assets/flags/ru.svg" },
    { id: "en", code: "EN", name: "English", flag: "assets/flags/gb.svg" },
    { id: "pt", code: "PT", name: "Português", flag: "assets/flags/pt.svg" },
    { id: "es", code: "ES", name: "Español", flag: "assets/flags/es.svg" },
    { id: "de", code: "DE", name: "Deutsch", flag: "assets/flags/de.svg" },
    { id: "fr", code: "FR", name: "Français", flag: "assets/flags/fr.svg" },
    { id: "uk", code: "UK", name: "Українська", flag: "assets/flags/ua.svg" }
  ];
  const KEY = "orblab-lang";
  let stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) { stored = null; }
  const initial = languages.some(l => l.id === stored) ? stored : "ru";

  function save(id) {
    try { localStorage.setItem(KEY, id); } catch (e) { /* storage unavailable */ }
  }

  function mount(button, onChange, start) {
    const wrap = document.createElement("div");
    wrap.className = "lang-select";
    button.parentNode.insertBefore(wrap, button);
    wrap.appendChild(button);

    button.classList.add("lang-trigger");
    button.setAttribute("aria-haspopup", "listbox");
    button.setAttribute("aria-expanded", "false");

    const panel = document.createElement("div");
    panel.className = "lang-panel";
    panel.setAttribute("role", "listbox");
    panel.hidden = true;

    let current = start || initial;

    const options = languages.map(lang => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "lang-option";
      option.setAttribute("role", "option");
      option.dataset.lang = lang.id;
      option.innerHTML = '<img src="' + lang.flag + '" alt=""><span>' + lang.name + '</span><span class="lang-code">' + lang.code + '</span>';
      option.addEventListener("click", () => choose(lang.id));
      panel.appendChild(option);
      return option;
    });

    wrap.appendChild(panel);

    function render(id) {
      const lang = languages.find(l => l.id === id) || languages[0];
      button.innerHTML = '<img src="' + lang.flag + '" alt=""><span class="lang-code">' + lang.code + '</span><span class="lang-chevron" aria-hidden="true">⌄</span>';
      button.setAttribute("aria-label", lang.name);
      options.forEach(option => {
        const active = option.dataset.lang === lang.id;
        option.setAttribute("aria-selected", String(active));
        option.classList.toggle("active", active);
      });
    }

    function open() {
      panel.hidden = false;
      button.setAttribute("aria-expanded", "true");
      const active = options.find(o => o.dataset.lang === current);
      if (active) active.focus();
    }

    function close() {
      panel.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }

    function choose(id) {
      close();
      if (id !== current) {
        current = id;
        render(id);
        save(id);
        onChange(id);
      }
      button.focus();
    }

    button.addEventListener("click", () => {
      if (panel.hidden) open(); else close();
    });

    panel.addEventListener("keydown", event => {
      const index = options.indexOf(document.activeElement);
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const step = event.key === "ArrowDown" ? 1 : -1;
        const next = (index + step + options.length) % options.length;
        options[next].focus();
      }
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        button.focus();
      }
      if (event.key === "Home") { event.preventDefault(); options[0].focus(); }
      if (event.key === "End") { event.preventDefault(); options[options.length - 1].focus(); }
    });

    document.addEventListener("click", event => {
      if (!wrap.contains(event.target)) close();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !panel.hidden) { close(); button.focus(); }
    });

    render(current);

    return {
      get language() { return current; },
      set(id) { current = id; render(id); },
      close
    };
  }

  window.ORBLang = { languages, initial, save, mount };
})();
