(() => {
  const config = window.INVITATION_CONFIG || {};
  const key = String(config.pixKey || "").trim();
  const recipientNode = document.getElementById("pixRecipient");
  if (recipientNode) recipientNode.textContent = String(config.pixReceiverName || "").trim();
  const label = String(config.pixKeyLabel || "Chave Pix").trim();
  const keyNode = document.getElementById("pixKey");
  const labelNode = document.getElementById("pixLabel");
  const button = document.getElementById("copyPix");
  const status = document.getElementById("pixStatus");
  if (labelNode) labelNode.textContent = label.toLocaleUpperCase("pt-BR");
  if (!key) return;
  keyNode.textContent = key;
  button.disabled = false;
  button.textContent = "COPIAR CHAVE PIX";
  status.textContent = "Toque no botão para copiar a chave.";
  button.addEventListener("click", async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(key);
      } else {
        const field = document.createElement("textarea");
        field.value = key;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        document.execCommand("copy");
        field.remove();
      }
      button.textContent = "CHAVE COPIADA ✓";
      status.textContent = "Pronto! A chave Pix foi copiada.";
    } catch (error) {
      status.textContent = "Não foi possível copiar automaticamente. Selecione e copie a chave acima.";
    }
  });
})();