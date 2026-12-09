(function () {
  "use strict";
  var key = "zp-affiliate-consent-v1";
  var box = document.getElementById("affiliate-preferences");
  var open = document.getElementById("open-preferences");
  if (!box || !open) return;
  var saved = null;
  try { saved = localStorage.getItem(key); } catch (e) {}
  if (saved !== "allow" && saved !== "deny") box.hidden = false;
  open.addEventListener("click", function () { box.hidden = false; box.scrollIntoView({block:"nearest"}); box.querySelector("button").focus(); });
  box.querySelectorAll("[data-consent]").forEach(function (button) {
    button.addEventListener("click", function () {
      var choice = button.getAttribute("data-consent");
      try { localStorage.setItem(key, choice); } catch (e) { box.hidden = true; return; }
      location.reload();
    });
  });
})();