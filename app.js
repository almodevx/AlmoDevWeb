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
    contactSub: "Envíanos un mensaje o agenda una cita seleccionando fecha y hora.",
    lblName: "Nombre completo",
    lblEmail: "Correo electrónico",
    lblPhone: "Teléfono",
    lblDate: "Fecha de cita",
    lblTime: "Hora de cita",
    lblMsg: "Mensaje",
    btnSendContact: "Enviar mensaje / Agendar cita",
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
    contactSub: "Send us a message or schedule an appointment by choosing a date and time.",
    lblName: "Full name",
    lblEmail: "Email address",
    lblPhone: "Phone",
    lblDate: "Appointment date",
    lblTime: "Appointment time",
    lblMsg: "Message",
    btnSendContact: "Send message / Book appointment",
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

const contactForm = document.getElementById("contactForm");
const contactAlert = document.getElementById("contactAlert");
const contactSubmitBtn = document.getElementById("contactSubmitBtn");

contactForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  contactAlert.style.display = "none";
  contactAlert.className = "form-alert";

  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const phone = document.getElementById("cPhone").value.trim();
  const appointmentDate = document.getElementById("cDate").value;
  const appointmentTime = document.getElementById("cTime").value;
  const message = document.getElementById("cMsg").value.trim();

  if (!name || !email || !message) {
    contactAlert.textContent = currentLang === "es"
      ? "Por favor completa nombre, correo y mensaje."
      : "Please fill in name, email, and message.";
    contactAlert.classList.add("error");
    contactAlert.style.display = "block";
    return;
  }

  contactSubmitBtn.disabled = true;
  contactSubmitBtn.textContent = currentLang === "es" ? "Enviando..." : "Sending...";

  try {
    const resp = await fetch("https://ca-driverflow-api.proudplant-ada2ea12.eastus2.azurecontainerapps.io/api/public/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, phone, appointmentDate, appointmentTime, message })
    });

    if (resp.ok) {
      contactAlert.textContent = currentLang === "es"
        ? "¡Mensaje enviado! Te responderemos pronto a tu correo."
        : "Message sent! We will reply to your email shortly.";
      contactAlert.classList.add("success");
      contactAlert.style.display = "block";
      contactForm.reset();
    } else {
      throw new Error("Request failed");
    }
  } catch {
    contactAlert.textContent = currentLang === "es"
      ? "No se pudo enviar en este momento. Intenta nuevamente en unos segundos."
      : "Could not send right now. Please try again in a few seconds.";
    contactAlert.classList.add("error");
    contactAlert.style.display = "block";
  } finally {
    contactSubmitBtn.disabled = false;
    contactSubmitBtn.textContent = translations[currentLang].btnSendContact;
  }
});
