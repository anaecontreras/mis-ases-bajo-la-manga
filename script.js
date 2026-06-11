const copyButtons = document.querySelectorAll(".copy-btn");
const themeToggle = document.getElementById("themeToggle");
const cards = document.querySelectorAll(".command-card");

const writeClipboard = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }

  const temp = document.createElement("textarea");
  temp.value = text;
  temp.style.position = "fixed";
  temp.style.left = "-9999px";
  document.body.appendChild(temp);
  temp.focus();
  temp.select();
  document.execCommand("copy");
  document.body.removeChild(temp);
};

copyButtons.forEach((button) => {
  button.addEventListener("click", async () => {
    const command = button.dataset.command;

    try {
      await writeClipboard(command);
      const originalText = button.textContent;
      button.textContent = "Copiado";
      button.classList.add("copied");

      setTimeout(() => {
        button.textContent = originalText;
        button.classList.remove("copied");
      }, 1200);
    } catch {
      button.textContent = "No se pudo copiar";
      setTimeout(() => {
        button.textContent = "Copiar comando";
      }, 1200);
    }
  });
});

const setTheme = (theme) => {
  document.body.setAttribute("data-theme", theme);
  localStorage.setItem("linux-blog-theme", theme);
  themeToggle.textContent = theme === "light" ? "Tema oscuro" : "Tema claro";
};

const savedTheme = localStorage.getItem("linux-blog-theme");
if (savedTheme === "light" || savedTheme === "dark") {
  setTheme(savedTheme);
} else {
  setTheme("dark");
}

themeToggle.addEventListener("click", () => {
  const current = document.body.getAttribute("data-theme");
  setTheme(current === "light" ? "dark" : "light");
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

cards.forEach((card) => observer.observe(card));
