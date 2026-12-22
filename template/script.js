(() => {
  "use strict";

  const config = window.LANDING_CONFIG || {};
  const status = document.querySelector("#form-status");
  const form = document.querySelector("#lead-form");
  const fields = document.querySelector("#lead-fields");

  document.querySelectorAll("[data-brand]").forEach((node) => {
    node.textContent = config.brand || "[MARCA DE DEMOSTRACIÓN]";
  });

  const phone = document.querySelector("[data-phone]");
  phone.textContent = config.phoneDisplay || "[TELÉFONO]";
  if (config.phoneHref) {
    phone.href = `tel:${String(config.phoneHref).replace(/[^+\d]/g, "")}`;
    phone.setAttribute("aria-label", `Llamar al ${phone.textContent}`);
    phone.addEventListener("click", () => track("phone_click"));
  }

  document.querySelectorAll("[data-track]").forEach((node) => {
    node.addEventListener("click", () => track(node.dataset.track));
  });

  const endpoint = httpsUrl(config.formEndpoint);
  const privacyUrl = httpsUrl(config.privacyUrl);
  if (!endpoint || !privacyUrl) return;
  document.querySelector("[data-privacy]").href = privacyUrl.href;

  let started = false;
  let sending = false;
  form.addEventListener("input", () => {
    if (!started) {
      started = true;
      track("form_start");
    }
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (sending || fields.disabled) return;
    status.textContent = "";

    if (!form.reportValidity()) return;
    const button = form.querySelector("button[type='submit']");
    sending = true;
    button.disabled = true;
    try {
      const response = await fetch(endpoint.href, {
        method: "POST",
        redirect: "error",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error("Submission rejected");
      const result = await response.json();
      if (result?.accepted !== true) throw new Error("Submission not confirmed");
      form.reset();
      started = false;
      status.textContent = "Solicitud enviada correctamente.";
      track("form_submit_success");
    } catch {
      status.textContent = "No se ha podido enviar. Inténtalo de nuevo más tarde.";
      track("form_submit_error");
    } finally {
      sending = false;
      button.disabled = false;
    }
  });
  fields.disabled = false;
  status.textContent = "";

  function httpsUrl(value) {
    if (typeof value !== "string" || !value.trim()) return null;
    try {
      const url = new URL(value, document.baseURI);
      return url.protocol === "https:" && !url.username && !url.password ? url : null;
    } catch {
      return null;
    }
  }

  function track(eventName) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: eventName });
  }
})();
