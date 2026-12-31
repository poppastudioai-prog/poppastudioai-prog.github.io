// Impostazioni del sito: qui si incollano i link di pagamento Stripe e i contatti.
window.POPPA = {
  stripe: {
    start: "",     // link Stripe pacchetto START
    crescita: "",  // link Stripe pacchetto CRESCITA
    premium: "",   // link Stripe pacchetto PREMIUM
    reel: "",      // link Stripe reel singolo
    spot: "",      // link Stripe spot AI singolo
    drop: ""       // link Stripe pacchetto Drop
  },
  instagramDM: "https://ig.me/m/poppastudio.ai",
  whatsapp: "",    // numero in formato internazionale senza +, es. 393331234567
  email: "poppastudio.ai@gmail.com"
};
document.addEventListener("DOMContentLoaded", function () {
  var c = window.POPPA;
  document.querySelectorAll("[data-plan]").forEach(function (a) {
    var link = c.stripe[a.getAttribute("data-plan")];
    a.href = link || c.instagramDM;
    if (!link) { a.target = "_blank"; a.rel = "noopener"; }
  });
  document.querySelectorAll("[data-contact]").forEach(function (a) {
    var text = encodeURIComponent(a.getAttribute("data-text") || "Ciao Poppa Studio!");
    a.href = c.whatsapp ? "https://wa.me/" + c.whatsapp + "?text=" + text : c.instagramDM;
    a.target = "_blank"; a.rel = "noopener";
  });
  document.querySelectorAll("[data-email]").forEach(function (el) {
    if (c.email) { el.textContent = c.email; if (el.tagName === "A") el.href = "mailto:" + c.email; }
  });
  var y = document.getElementById("year"); if (y) y.textContent = new Date().getFullYear();
});
