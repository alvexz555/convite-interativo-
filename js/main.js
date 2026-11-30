(() => {
  const config = window.INVITATION_CONFIG || {};
  const ocean = document.querySelector(".ocean");
  const shell = document.getElementById("openShell");
  const invitation = document.getElementById("invitation");
  const book = document.getElementById("book");
  const openLetter = document.getElementById("openLetter");
  const openDetails = document.getElementById("openDetails");
  const detailsCard = document.getElementById("detailsCard");
  const rsvp = document.getElementById("rsvpButton");
  const put = (id,value) => { const node=document.getElementById(id); if(node&&value) node.textContent=value; };
  put("guestName",config.guestName||"Você");
  put("eventName",config.eventName||"Uma celebração especial");
  put("eventDate",config.date||"Em breve");
  put("eventTime",config.time||"Horário a confirmar");
  put("eventPlace",config.place||"Local a confirmar");
  put("eventAddress",config.address||"Rua Solange, 123 · CEP 08180-633");
  put("eventReference",config.reference||"Ao lado do Parque do Jardim Helena");
  put("message",config.message||"Sua presença tornará esse momento ainda mais especial.");
  put("giftNote",config.giftNote||"Sua presença é o melhor presente.");
  if(config.whatsapp){
    const phone=String(config.whatsapp).replace(/\\D/g,"");
    const message=encodeURIComponent("Olá! Quero confirmar minha presença no evento.");
    rsvp.href="https://wa.me/"+phone+"?text="+message;
  }else{rsvp.hidden=true;}
  const addressText = [config.address, config.place, config.reference, "São Paulo, SP"].filter(Boolean).join(", ");
  const mapButton = document.getElementById("mapButton");
  const copyAddressButton = document.getElementById("copyAddressButton");
  if(mapButton) mapButton.href = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(addressText);
  if(copyAddressButton) copyAddressButton.addEventListener("click", async () => {
    const original = copyAddressButton.textContent;
    try {
      if(navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(addressText);
      } else {
        const field = document.createElement("textarea");
        field.value = addressText;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }
      copyAddressButton.textContent = "ENDEREÇO COPIADO ✓";
      window.setTimeout(() => copyAddressButton.textContent = original, 2200);
    } catch(error) {
      copyAddressButton.textContent = "NÃO FOI POSSÍVEL COPIAR";
      window.setTimeout(() => copyAddressButton.textContent = original, 2200);
    }
  });
  function revealLetter(){
    shell.disabled=true;
    invitation.setAttribute("aria-hidden","false");
    ocean.classList.add("opened");
    window.setTimeout(()=>invitation.scrollIntoView({behavior:"smooth",block:"center"}),350);
  }
  function showSecondCard(){
    if(book.classList.contains("stage-two")) return;
    book.classList.add("stage-two");
    detailsCard.setAttribute("aria-hidden","false");
    document.getElementById("messageCard").setAttribute("aria-hidden","true");
    window.setTimeout(()=>openDetails.focus({preventScroll:true}),750);
  }
  function tearFirstCard(event){
    if(event) event.stopPropagation();
    if(openLetter.classList.contains("torn")) return;
    openLetter.classList.add("torn");
  }
  function tearSecondCard(event){
    if(event) event.stopPropagation();
    if(openDetails.classList.contains("torn")) return;
    openDetails.classList.add("torn");
  }
  function replay(){
    book.classList.remove("stage-two");
    openLetter.classList.remove("torn");
    openDetails.classList.remove("torn");
    detailsCard.setAttribute("aria-hidden","true");
    document.getElementById("messageCard").setAttribute("aria-hidden","false");
    invitation.setAttribute("aria-hidden","true");
    ocean.classList.remove("opened");
    shell.disabled=false;
    window.scrollTo({top:0,behavior:"smooth"});
  }
  shell.addEventListener("click",revealLetter);
  openLetter.addEventListener("click",tearFirstCard);
  document.getElementById("messageCard").addEventListener("click", () => {
    if(openLetter.classList.contains("torn") && !book.classList.contains("stage-two")) {
      showSecondCard();
    }
  });
  openDetails.addEventListener("click",tearSecondCard);
  document.getElementById("replay").addEventListener("click",replay);
})();