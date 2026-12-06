(function () {
  "use strict";

  var RELEASES = "https://github.com/MehdiCodeX/hamta/releases/latest";
  var kind = document.body.getAttribute("data-link-kind") || "";
  var params = new URLSearchParams(window.location.search);
  var value = "";
  var valid = false;

  function cleanRoom(raw) {
    return (raw || "").toUpperCase().replace(/[^A-HJ-NP-Z2-9]/g, "").slice(0, 6);
  }

  function cleanInvite(raw) {
    return (raw || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
  }

  function cleanHandle(raw) {
    return (raw || "").toLowerCase().replace(/[^a-z0-9_]/g, "").slice(0, 20);
  }

  if (kind === "room") {
    value = cleanRoom(params.get("code"));
    valid = value.length >= 4;
  } else if (kind === "invite") {
    value = cleanInvite(params.get("code"));
    valid = value.length >= 4;
  } else if (kind === "profile") {
    value = cleanHandle(params.get("u") || params.get("handle"));
    valid = value.length >= 3;
  }

  var status = document.getElementById("status");
  var fallback = document.getElementById("fallback");
  var openApp = document.getElementById("open-app");
  var valueLabel = document.getElementById("link-value");
  var title = document.getElementById("link-title");
  var download = document.getElementById("download");

  if (download) download.href = RELEASES;

  if (!valid) {
    if (status) {
      status.textContent = "لینک کامل نیست یا معتبر نیست.";
      status.classList.add("error");
    }
    if (openApp) openApp.style.display = "none";
    if (valueLabel) valueLabel.textContent = "—";
    if (fallback) fallback.classList.add("show");
    return;
  }

  var scheme = "";
  if (kind === "room") {
    scheme = "hamta://room/" + value;
    if (title) title.textContent = "ورود به اتاق";
    if (valueLabel) valueLabel.textContent = value;
  } else if (kind === "invite") {
    scheme = "hamta://invite/" + value;
    if (title) title.textContent = "دعوت دوستی";
    if (valueLabel) valueLabel.textContent = value;
  } else {
    scheme = "hamta://u/" + value;
    if (title) title.textContent = "پروفایل همتا";
    if (valueLabel) valueLabel.textContent = "@" + value;
  }

  if (openApp) {
    openApp.href = scheme;
    openApp.addEventListener("click", function (event) {
      event.preventDefault();
      window.location.href = scheme;
    });
  }

  if (status) status.textContent = "در حال باز کردن برنامه…";

  // A custom scheme must be triggered from the page; mobile browsers may still
  // ask for confirmation, so the manual button and download stay visible.
  window.setTimeout(function () {
    window.location.href = scheme;
  }, 500);

  window.setTimeout(function () {
    if (document.hidden) return;
    if (status) {
      status.textContent = "اگر همتا باز نشد، دکمهٔ زیر را بزن یا نسخهٔ جدید را نصب کن.";
    }
    if (fallback) fallback.classList.add("show");
  }, 1800);
})();
