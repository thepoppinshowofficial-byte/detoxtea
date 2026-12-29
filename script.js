document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("cookieOverlay");
  const allow = document.getElementById("cookieAllow");
  const close = document.getElementById("cookieClose");

  // The dialogue is shown on every page load and refresh.
  overlay.style.display = "flex";

  allow.addEventListener("click", function () {
    overlay.style.display = "none";
    document.dispatchEvent(new CustomEvent("cookieConsentChanged", {
      detail: { choice: "accepted" }
    }));
  });

  close.addEventListener("click", function () {
    overlay.style.display = "none";
  });
});