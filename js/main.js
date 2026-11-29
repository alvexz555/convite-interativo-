(() => {
  const config = window.INVITATION_CONFIG || {};
  const ocean = document.querySelector(".ocean");
  const shell = document.getElementById("openShell");
  const intro = document.getElementById("intro");
  const invitation = document.getElementById("invitation");
  const rsvp = document.getElementById("rsvpButton");
  let opened = false;

  const put = (id, value) => {
    const node = document.getElementById(id);
    if (node && value) node.textContent = value;
  };

  put("guestName", config.guestName || "Você");
  put("eventName", config.eventName || "Uma celebração especial");
  put("eventDate", config.date || "Em breve");
  put("eventTime", config.time || "Horário a confirmar");
  put("eventPlace", config.place || "Local a confirmar");
  put("eventAddress", config.address || "Endereço em breve");
  put("message", config.message || "Sua presença tornará esse momento ainda mais especial.");
  put("giftNote", config.giftNote || "Sua presença é o melhor presente.");

  if (config.whatsapp) {
    const phone = String(config.whatsapp).replace(/\D/g, "");
    const text = encodeURIComponent("Olá! Quero confirmar minha presença no evento.");
    rsvp.href = `https://wa.me/${phone}?text=${text}`;
  } else {
    rsvp.hidden = true;
  }

  function openInvitation() {
    if (opened) return;
    opened = true;
    shell.setAttribute("aria-expanded", "true");
    invitation.setAttribute("aria-hidden", "false");
    ocean.classList.add("opened");
    window.setTimeout(() => {
      invitation.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 450);
  }

  function replay() {
    opened = false;
    shell.setAttribute("aria-expanded", "false");
    invitation.setAttribute("aria-hidden", "true");
    ocean.classList.remove("opened");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  shell.addEventListener("click", openInvitation);
  document.getElementById("replay").addEventListener("click", replay);
})();