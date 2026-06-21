/* ===== Sultani Persian - main.js ===== */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ---- Preloader (always resolves) ---- */
  var preloader = document.getElementById("preloader");
  function hidePreloader() {
    if (!preloader || preloader.dataset.done) return;
    preloader.dataset.done = "1";
    preloader.classList.add("hide");
    setTimeout(function () { preloader.style.display = "none"; }, 550);
  }
  window.addEventListener("load", hidePreloader);
  setTimeout(hidePreloader, 1200); // fallback

  /* ---- Year ---- */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---- Header scroll state ---- */
  var header = document.getElementById("header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 40);
  }
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---- Pattern path lengths (for draw) ---- */
  try {
    document.querySelectorAll(".hero__pattern .pat-draw").forEach(function (p) {
      var len = Math.ceil(p.getTotalLength());
      p.style.setProperty("--len", len);
    });
  } catch (e) {}

  /* ---- Saffron grains ---- */
  var grains = document.getElementById("heroGrains");
  if (grains && !reduceMotion) {
    var n = window.innerWidth < 600 ? 14 : 24;
    var frag = document.createDocumentFragment();
    for (var i = 0; i < n; i++) {
      var g = document.createElement("span");
      var dur = 6 + Math.random() * 7;
      g.style.left = Math.random() * 100 + "%";
      g.style.animationDuration = dur + "s";
      g.style.animationDelay = (-Math.random() * dur) + "s";
      var sz = 3 + Math.random() * 3;
      g.style.width = sz + "px";
      g.style.height = sz + "px";
      if (Math.random() > 0.5) g.style.background = "var(--terra)";
      frag.appendChild(g);
    }
    grains.appendChild(frag);
  }

  /* ---- Mobile menu ---- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("mobileMenu");
  var menuClose = document.getElementById("menuClose");

  function openMenu() {
    if (!menu) return;
    menu.classList.add("open");
    menu.setAttribute("aria-hidden", "false");
    if (burger) burger.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("open");
    menu.setAttribute("aria-hidden", "true");
    if (burger) burger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (burger) burger.addEventListener("click", openMenu);
  if (menuClose) menuClose.addEventListener("click", closeMenu);
  if (menu) {
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeMenu(); closeLightbox(); }
  });

  /* ---- Scroll reveal ---- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add("in"); });
  }
  // safety: ensure visible after 2.5s no matter what
  setTimeout(function () {
    reveals.forEach(function (r) { r.classList.add("in"); });
  }, 2500);

  /* ---- Count-up ---- */
  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-target"));
    var dec = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (reduceMotion) { el.textContent = target.toFixed(dec); return; }
    var start = null, dur = 1400;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(step);
  }
  var counted = false;
  var countEls = document.querySelectorAll(".count-up");
  if ("IntersectionObserver" in window && countEls.length) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !counted) {
          counted = true;
          countEls.forEach(countUp);
          cio.disconnect();
        }
      });
    }, { threshold: 0.5 });
    cio.observe(countEls[0]);
  }

  /* ---- Magnetic buttons + hero parallax ---- */
  if (!isTouch && !reduceMotion) {
    document.querySelectorAll(".magnetic").forEach(function (btn) {
      btn.addEventListener("mousemove", function (e) {
        var r = btn.getBoundingClientRect();
        var x = e.clientX - r.left - r.width / 2;
        var y = e.clientY - r.top - r.height / 2;
        btn.style.transform = "translate(" + (x * 0.18) + "px," + (y * 0.22) + "px)";
      });
      btn.addEventListener("mouseleave", function () {
        btn.style.transform = "";
      });
    });

    var heroImg = document.querySelector(".hero__img");
    var heroPattern = document.querySelector(".hero__pattern");
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      if (y < window.innerHeight) {
        if (heroImg) heroImg.style.transform = "translateY(" + (y * 0.12) + "px) scale(1.04)";
        if (heroPattern) heroPattern.style.transform = "translateY(calc(-50% + " + (y * -0.06) + "px))";
      }
    }, { passive: true });

    // pointer parallax on pattern (<=12px)
    window.addEventListener("mousemove", function (e) {
      if (!heroPattern) return;
      var dx = (e.clientX / window.innerWidth - 0.5) * 12;
      var dy = (e.clientY / window.innerHeight - 0.5) * 12;
      heroPattern.style.setProperty("transform", "translate(" + dx + "px, calc(-50% + " + dy + "px))");
    });
  }

  /* ---- Lightbox ---- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");
  var lastFocused = null;

  function openLightbox(src, alt) {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    lightboxImg.src = src;
    lightboxImg.alt = alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }
  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("open")) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setTimeout(function () { lightboxImg.src = ""; }, 300);
    if (lastFocused) lastFocused.focus();
  }
  document.querySelectorAll(".shot").forEach(function (s) {
    s.addEventListener("click", function () {
      openLightbox(s.getAttribute("data-src"), s.getAttribute("data-alt"));
    });
  });
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  /* ---- Toast ---- */
  var toast = document.getElementById("toast");
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    toast.setAttribute("aria-hidden", "false");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("show");
      toast.setAttribute("aria-hidden", "true");
    }, 4200);
  }

  /* ---- Reservation form ---- */
  var form = document.getElementById("reserveForm");
  var WA = "966505188282";

  function setError(name, msg) {
    var span = document.querySelector('.field__error[data-for="' + name + '"]');
    var field = document.getElementById(name);
    if (span) span.textContent = msg || "";
    if (field) {
      var wrap = field.closest(".field") || field.parentElement;
      if (wrap) wrap.classList.toggle("invalid", !!msg);
    }
  }

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.name.value.trim();
      var phone = form.phone.value.trim();
      var date = form.date.value;
      var guests = form.guests.value;
      var notes = form.notes.value.trim();
      var ok = true;

      setError("r-name", ""); setError("r-phone", ""); setError("r-date", ""); setError("r-guests", "");

      if (!name) { setError("r-name", "الرجاء كتابة الاسم"); ok = false; }
      if (!/^0?5\d{8}$/.test(phone.replace(/\s/g, ""))) { setError("r-phone", "أدخل رقم جوال سعودي صحيح"); ok = false; }
      if (!date) { setError("r-date", "اختر تاريخ الحجز"); ok = false; }
      if (!guests) { setError("r-guests", "اختر عدد الأشخاص"); ok = false; }

      if (!ok) {
        var firstInvalid = form.querySelector(".field.invalid input, .field.invalid select");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      var btn = document.getElementById("reserveSubmit");
      if (btn) { btn.disabled = true; btn.textContent = "جارٍ التحضير..."; }

      // localStorage demo
      try {
        var bookings = JSON.parse(localStorage.getItem("sultani_bookings") || "[]");
        bookings.push({ name: name, phone: phone, date: date, guests: guests, notes: notes, at: Date.now() });
        localStorage.setItem("sultani_bookings", JSON.stringify(bookings));
      } catch (err) {}

      var msg =
        "السلام عليكم، أرغب بحجز طاولة في مطعم سلطاني.\n" +
        "الاسم: " + name + "\n" +
        "الجوال: " + phone + "\n" +
        "التاريخ: " + date + "\n" +
        "عدد الأشخاص: " + guests +
        (notes ? "\nملاحظات: " + notes : "");

      var url = "https://wa.me/" + WA + "?text=" + encodeURIComponent(msg);

      showToast("تم تجهيز حجزك، يفتح واتساب الآن لتأكيده.");
      setTimeout(function () {
        window.open(url, "_blank", "noopener");
        if (btn) { btn.disabled = false; btn.textContent = "أرسل الحجز عبر واتساب"; }
        form.reset();
      }, 700);
    });
  }
})();
