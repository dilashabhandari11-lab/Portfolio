// Mobile nav toggle
(function () {
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;
  toggle.addEventListener("click", function () {
    var isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
})();

// Active link on scroll
(function () {
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav__menu a"));
  if (!sections.length || !links.length) return;
  function onScroll() {
    var scrollPos = window.scrollY + 90; // offset for sticky header
    var currentId = "";
    for (var i = 0; i < sections.length; i++) {
      var s = sections[i];
      if (s.offsetTop <= scrollPos) {
        currentId = s.id;
      } else {
        break;
      }
    }
    links.forEach(function (a) {
      if (a.getAttribute("href") === "#" + currentId) {
        a.classList.add("is-active");
      } else {
        a.classList.remove("is-active");
      }
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", onScroll);
})();

// Reveal on view (fade-in)
(function () {
  var els = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!els.length) return;
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  } else {
    // Fallback
    els.forEach(function (el) { el.classList.add("reveal--visible"); });
  }
})();

// Contact form demo handling
(function () {
  var form = document.querySelector(".contact__form");
  var btn = document.getElementById("sendBtn");
  if (!form || !btn) return;
  form.addEventListener("submit", function () {
    btn.disabled = true;
    var name = document.getElementById("name");
    var email = document.getElementById("email");
    var message = document.getElementById("message");
    var valid = name.value.trim() && email.validity.valid && message.value.trim();
    if (!valid) {
      btn.disabled = false;
      alert("Please complete the form correctly.");
      return false;
    }
    setTimeout(function () {
      alert("Thank you, " + name.value.trim() + "! Your message was received (demo).");
      btn.disabled = false;
      form.reset();
    }, 500);
    return false;
  });
})();

