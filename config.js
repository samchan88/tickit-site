// Tickit Website Configuration
// Update these values once you create your dedicated support Gmail, Google Group, and Feedback Form.
window.TICKIT_CONFIG = {
  appName: "Chimit",
  packageId: "com.samchan88.tickit",
  developerName: "Sam Chan",
  // Replace with your dedicated public support Gmail (e.g., tickit.app.support@gmail.com)
  supportEmail: "tickitclock.support@gmail.com",
  // Replace with your Google Group URL once created (e.g., https://groups.google.com/g/tickit-testers)
  googleGroupUrl: "https://groups.google.com/g/tickit-testers",
  // Official Google Play Closed Testing opt-in URL for com.samchan88.tickit
  playOptInUrl: "https://play.google.com/apps/testing/com.samchan88.tickit",
  // Official Google Play Store listing URL (works once opted-in or publicly launched)
  playStoreUrl: "https://play.google.com/store/apps/details?id=com.samchan88.tickit",
  // Windows PC installer / release download URL (points directly to the latest published release)
  windowsDownloadUrl: "https://github.com/samchan88/tickit-site/releases/latest",
  // Google Form URL for tester feedback
  feedbackFormUrl: "https://forms.gle/6dzbNXbfPJuJaP7z6",
  lastUpdated: "December 31, 2026"
};

document.addEventListener("DOMContentLoaded", function () {
  var cfg = window.TICKIT_CONFIG;
  // Auto-hide the seasonal Happy New Year 2027 banner after Jan 7, 2027 (local time).
  var nyBanner = document.getElementById("ny2027-banner");
  if (nyBanner) {
    var nyCutoff = new Date(2027, 0, 7, 23, 59, 59);
    if (new Date() > nyCutoff) {
      nyBanner.style.display = "none";
    }
  }
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var key = el.getAttribute("data-config");
    if (!cfg[key]) return;
    if (el.tagName === "A") {
      if (key === "supportEmail") {
        el.href = "mailto:" + cfg[key];
        el.textContent = cfg[key];
      } else {
        el.href = cfg[key];
      }
    } else {
      el.textContent = cfg[key];
    }
  });
});
