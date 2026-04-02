(function () {
  const notifyBtn = document.getElementById("notifyBtn");
  const socialBtn = document.getElementById("socialPreview");

  function showToast(message, isSuccess = true) {
    let existingToast = document.querySelector(".custom-toast-message");
    if (existingToast) existingToast.remove();

    const toast = document.createElement("div");
    toast.className = "custom-toast-message";
    toast.innerText = message;
    toast.style.position = "fixed";
    toast.style.bottom = "30px";
    toast.style.left = "50%";
    toast.style.transform = "translateX(-50%)";
    toast.style.backgroundColor = isSuccess ? "#1f4e6e" : "#2c3e50";
    toast.style.color = "white";
    toast.style.padding = "12px 24px";
    toast.style.borderRadius = "60px";
    toast.style.fontSize = "0.9rem";
    toast.style.fontWeight = "500";
    toast.style.boxShadow = "0 12px 25px -10px rgba(0,0,0,0.2)";
    toast.style.zIndex = "1000";
    toast.style.backdropFilter = "blur(8px)";
    toast.style.backgroundColor = "rgba(26, 44, 62, 0.92)";
    toast.style.border = "1px solid rgba(255,255,255,0.2)";
    toast.style.fontFamily = "system-ui, sans-serif";
    toast.style.maxWidth = "85%";
    toast.style.textAlign = "center";
    toast.style.whiteSpace = "nowrap";
    if (window.innerWidth < 500) toast.style.whiteSpace = "normal";
    toast.style.width = "auto";
    document.body.appendChild(toast);

    setTimeout(() => {
      if (toast) toast.style.opacity = "0";
      setTimeout(() => {
        if (toast && toast.remove) toast.remove();
      }, 300);
    }, 3000);
  }

  if (notifyBtn) {
    notifyBtn.addEventListener("click", (e) => {
      e.preventDefault();

      const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
      if (isMobile) {
        showToast(
          "📱 Отлично! Мы сохраним ваш интерес. Сайт будет запущен в ближайшие дни.",
          true,
        );
      } else {
        showToast(
          "✨ Спасибо за интерес! О запуске сообщим на этой странице первыми. Заходите через пару дней.",
          true,
        );
      }
    });
  }

  if (socialBtn) {
    socialBtn.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(
        "🌐 Владельцы домена подготавливают соцсети. Скоро здесь будут ссылки на Telegram / Instagram!",
        false,
      );
    });
  }

  const footerNote = document.querySelector(".footer-note");
  if (footerNote) {
    const currentYear = new Date().getFullYear();
    footerNote.innerHTML = footerNote.innerHTML.replace("2025", currentYear);
  }

  function createParticles() {
    const container = document.getElementById("particles");
    if (!container) return;
    const particleCount = 24;
    for (let i = 0; i < particleCount; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");
      const size = Math.floor(Math.random() * 40 + 15);
      particle.style.width = size + "px";
      particle.style.height = size + "px";
      particle.style.left = Math.random() * 100 + "%";
      particle.style.top = Math.random() * 100 + "%";
      particle.style.animationDuration = Math.random() * 18 + 10 + "s";
      particle.style.animationDelay = Math.random() * 8 + "s";
      particle.style.opacity = Math.random() * 0.2 + 0.05;
      particle.style.background =
        "radial-gradient(circle, rgba(44,110,158,0.2) 0%, rgba(80,150,200,0.08) 100%)";
      container.appendChild(particle);
    }
  }

  const progressFill = document.querySelector(".progress-fill");
  if (progressFill) {
    const progressBarBg = document.querySelector(".progress-bar-bg");
    if (progressBarBg) {
      progressBarBg.addEventListener("mouseenter", () => {
        progressFill.style.animationDuration = "0.9s";
      });
      progressBarBg.addEventListener("mouseleave", () => {
        progressFill.style.animationDuration = "1.8s";
      });
    }
  }

  const taglineElement = document.querySelector(".tagline");
  if (taglineElement) {
    const texts = [
      "Скоро будет выложен в интернет",
      "Запуск на горизонте",
      "Почти готово...",
    ];
    let idx = 0;
    setInterval(() => {
      if (document.hidden) return;
      idx = (idx + 1) % texts.length;
      if (taglineElement.innerText !== texts[idx]) {
        taglineElement.style.opacity = "0.6";
        setTimeout(() => {
          if (taglineElement) taglineElement.innerText = texts[idx];
          setTimeout(() => {
            if (taglineElement) taglineElement.style.opacity = "1";
          }, 80);
        }, 100);
      }
    }, 4000);
  }

  createParticles();

  const mailLink = document.querySelector('a[href^="mailto:"]');
  if (
    mailLink &&
    mailLink.getAttribute("href") === "mailto:hello@example.com"
  ) {
    mailLink.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(
        "📬 Адрес владельца: admin@(домен). Пожалуйста, свяжитесь позже или оставьте заявку через форму.",
        false,
      );
    });
  }
})();
