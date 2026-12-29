document.addEventListener("DOMContentLoaded", function () {
  const overlay = document.getElementById("cookieOverlay");
  const allowButton = document.getElementById("cookieAllow");
  const closeButton = document.getElementById("cookieClose");

  // This version intentionally displays the popup on every page load/refresh.
  overlay.style.display = "flex";

  allowButton.addEventListener("click", function () {
    overlay.style.display = "none";
    // Connect consent-aware analytics/advertising tags here if applicable.
    document.dispatchEvent(new CustomEvent("cookieConsentChanged", {
      detail: { choice: "accepted" }
    }));
  });

  closeButton.addEventListener("click", function () {
    overlay.style.display = "none";
  });
});