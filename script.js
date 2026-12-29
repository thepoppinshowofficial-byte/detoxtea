document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("cookieOverlay");
  const allow = document.getElementById("cookieAllow");
  const close = document.getElementById("cookieClose");

  if (!overlay || !allow || !close) return;

  // Show on each page load. The overlay blurs and blocks the page behind it.
  overlay.style.display = "flex";

  allow.addEventListener("click", function () {
    overlay.style.display = "none";
    document.dispatchEvent(new CustomEvent("cookieConsentChanged", {
      detail: { choice: "accepted" }
    }));
  });

  close.addEventListener("click", function () {
    overlay.style.display = "none";
    document.dispatchEvent(new CustomEvent("cookieConsentChanged", {
      detail: { choice: "rejected" }
    }));
  });
});
