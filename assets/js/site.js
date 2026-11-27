(function(){
  "use strict";
  var yearEl = document.getElementById("year");
  if (yearEl) { yearEl.textContent = String(new Date().getFullYear()); }

  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function(){
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });
    nav.addEventListener("click", function(e){
      if (e.target && e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
      }
    });
  }

  var form = document.getElementById("enquiry-form");
  var statusEl = document.getElementById("form-status");
  function buildMessage(){
    var name = document.getElementById("f-name").value.trim();
    var email = document.getElementById("f-email").value.trim();
    var product = document.getElementById("f-product").value;
    var qty = document.getElementById("f-qty").value.trim();
    var msg = document.getElementById("f-msg").value.trim();
    var lines = ["Hello SKP Sports, I'd like a quote."];
    if (name) { lines.push("Name: " + name); }
    if (email) { lines.push("Email: " + email); }
    lines.push("Product: " + product);
    if (qty) { lines.push("Quantity: " + qty); }
    if (msg) { lines.push("Details: " + msg); }
    return lines.join("\n");
  }
  function valid(){
    var name = document.getElementById("f-name");
    var email = document.getElementById("f-email");
    if (!name.value.trim()) { statusEl.textContent = "Please add your name first."; name.focus(); return false; }
    if (!email.value.trim() || email.value.indexOf("@") < 1) { statusEl.textContent = "Please add a valid email address."; email.focus(); return false; }
    return true;
  }
  if (form) {
    form.addEventListener("submit", function(e){
      e.preventDefault();
      if (!valid()) { return; }
      statusEl.textContent = "Opening WhatsApp with your enquiry ready to send…";
      window.open("https://wa.me/923075316428?text=" + encodeURIComponent(buildMessage()), "_blank");
    });
    var emailBtn = document.getElementById("send-email");
    if (emailBtn) {
      emailBtn.addEventListener("click", function(){
        if (!valid()) { return; }
        statusEl.textContent = "Opening your email app with the enquiry ready to send…";
        var subject = encodeURIComponent("Quote request from skpsports.net");
        var body = encodeURIComponent(buildMessage());
        window.location.href = "mailto:SkpSportss@gmail.com?subject=" + subject + "&body=" + body;
      });
    }
  }
})();

  // Catalogue filter (progressive enhancement; all products visible without JS)
  var filterBar = document.getElementById("catalog-filters");
  if (filterBar) {
    var cards = Array.prototype.slice.call(document.querySelectorAll("[data-category]"));
    filterBar.addEventListener("click", function(e){
      var btn = e.target && e.target.closest ? e.target.closest("[data-filter]") : null;
      if (!btn) { return; }
      var f = btn.getAttribute("data-filter");
      var buttons = filterBar.querySelectorAll("[data-filter]");
      buttons.forEach(function(b){ b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      cards.forEach(function(card){
        card.style.display = (f === "all" || card.getAttribute("data-category") === f) ? "" : "none";
      });
    });
  }

  // Header: transparent over the dark hero on the homepage, solid once scrolled
  var header = document.querySelector(".site-header");
  if (header && document.body.classList.contains("home")) {
    var onScroll = function(){
      if (window.scrollY > 20) { header.classList.add("scrolled"); }
      else { header.classList.remove("scrolled"); }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Global Reach region tabs (progressive enhancement: all panels are
  // visible without JS; with JS only the selected region shows)
  // Phase 1 D-29: tabs are real <button role="tab"> with aria-selected;
  // map dots are buttons with aria-current. aria-pressed is NOT used here:
  // the old code selected every [data-region] element — including the
  // panels themselves — and set aria-pressed on them (axe critical).
  var panels = Array.prototype.slice.call(document.querySelectorAll(".region-panel"));
  var regionTabs = Array.prototype.slice.call(document.querySelectorAll(".region-tab"));
  var regionDots = Array.prototype.slice.call(document.querySelectorAll(".region-dot"));
  if (panels.length && regionTabs.length) {
    var showRegion = function(name){
      panels.forEach(function(p){
        p.hidden = (p.getAttribute("data-region") !== name);
      });
      regionTabs.forEach(function(b){
        b.setAttribute("aria-selected", b.getAttribute("data-region") === name ? "true" : "false");
      });
      regionDots.forEach(function(b){
        b.setAttribute("aria-current", b.getAttribute("data-region") === name ? "true" : "false");
      });
    };
    regionTabs.concat(regionDots).forEach(function(b){
      b.addEventListener("click", function(){
        showRegion(b.getAttribute("data-region"));
      });
    });
    showRegion("Europe");
  }
