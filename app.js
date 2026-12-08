document.getElementById("year").textContent = new Date().getFullYear();

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-item");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll("[data-tab]").forEach((el) => {
  el.addEventListener("click", () => {
    const target = el.getAttribute("data-tab");
    navItems.forEach((n) => n.classList.toggle("active", n.getAttribute("data-tab") === target));
    navLinks.classList.remove("open");
  });
});

const translations = {
  es: {
    navHome: "Inicio",
    navServices: "Servicios",
    navApps: "Aplicaciones",
    navContact: "Contacto",
    eyebrow: "CÓDIGO • SOLUCIONES • FUTURO",
    heroTitle1: "Desarrolla tus",
    heroTitle2: "ideas en software real",
    heroDesc: "En AlmoDev diseñamos y construimos aplicaciones web modernas, APIs en la nube, sistemas de gestión a la medida y soluciones automatizadas pensadas para resolver problemas reales de negocio.",
    ctaApps: "Ver Aplicaciones",
    ctaContact: "Contáctanos",
    servicesTitle: "¿Qué hacemos en AlmoDev?",
    servicesSub: "Soluciones tecnológicas de principio a fin: desde la idea y el diseño hasta producción en la nube.",
    srv1Title: "Aplicaciones Web & Cloud",
    srv1Desc: "Plataformas web rápidas y responsivas con .NET, Blazor, APIs REST seguras y bases de datos en la nube.",
    srv2Title: "Sistemas de Gestión a la Medida",
    srv2Desc: "Control de operaciones, inventarios, entregas, gastos, reportes ejecutivos y paneles administrativos.",
    srv3Title: "Despliegue y Automatización",
    srv3Desc: "Publicación continua en Azure, dominios personalizados con HTTPS, notificaciones por correo y flujos con IA.",
    appsTitle: "Aplicaciones",
    appsSub: "Productos desarrollados por AlmoDev listos para usar en producción.",
    dfBadge: "Aplicación Web en Producción",
    dfDesc: "Sistema de control financiero y operativo para conductores de reparto y distribuidores. Registra tus entregas diarias, controla gastos operativos (combustible, peajes, mantenimiento), concilia liquidaciones semanales, exporta reportes en CSV y visualiza tu ganancia neta real desde el celular o computadora.",
    dfFeat1: "📊 Dashboard Financiero",
    dfFeat2: "📦 Registro de Entregas",
    dfFeat3: "⛽ Control de Gastos",
    dfFeat4: "💵 Liquidación Semanal",
    dfFeat5: "📑 Reportes CSV",
    dfFeat6: "🌐 Español / Inglés",
    dfOpen: "Ir a DriverFlow →",
    contactTitle: "¿Tienes un proyecto o quieres probar nuestras apps?",
    contactSub: "Escríbenos directamente y conversemos sobre tu idea o solicita acceso a DriverFlow.",
    footerTag: "Desarrolla tus ideas"
  },
  en: {
    navHome: "Home",
    navServices: "Services",
    navApps: "Apps",
    navContact: "Contact",
    eyebrow: "CODE • SOLUTIONS • FUTURE",
    heroTitle1: "Build your",
    heroTitle2: "ideas into real software",
    heroDesc: "At AlmoDev we design and build modern web applications, cloud APIs, custom management systems, and automated solutions tailored to real business needs.",
    ctaApps: "View Apps",
    ctaContact: "Contact Us",
    servicesTitle: "What we do at AlmoDev",
    servicesSub: "End-to-end technology solutions: from idea and design to cloud production.",
    srv1Title: "Web & Cloud Applications",
    srv1Desc: "Fast, responsive web platforms built with .NET, Blazor, secure REST APIs, and cloud databases.",
    srv2Title: "Custom Management Systems",
    srv2Desc: "Operations tracking, deliveries, expenses, executive reports, and admin dashboards.",
    srv3Title: "Cloud Deployment & Automation",
    srv3Desc: "Continuous delivery on Azure, custom HTTPS domains, email notifications, and AI-powered workflows.",
    appsTitle: "Applications",
    appsSub: "Products built by AlmoDev ready for production use.",
    dfBadge: "Live Web Application",
    dfDesc: "Financial and operations control system for delivery drivers and distributors. Log daily deliveries, track operating expenses (fuel, tolls, maintenance), reconcile weekly settlements, export CSV reports, and monitor real net profit from mobile or desktop.",
    dfFeat1: "📊 Financial Dashboard",
    dfFeat2: "📦 Delivery Tracking",
    dfFeat3: "⛽ Expense Control",
    dfFeat4: "💵 Weekly Settlement",
    dfFeat5: "📑 CSV Reports",
    dfFeat6: "🌐 English / Spanish",
    dfOpen: "Open DriverFlow →",
    contactTitle: "Have a project or want to try our apps?",
    contactSub: "Write to us directly to discuss your idea or request access to DriverFlow.",
    footerTag: "Build your ideas"
  }
};

let currentLang = "es";
const langBtn = document.getElementById("langToggle");

langBtn.addEventListener("click", () => {
  currentLang = currentLang === "es" ? "en" : "es";
  langBtn.textContent = currentLang === "es" ? "EN" : "ES";
  const dict = translations[currentLang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });
});
