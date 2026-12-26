var html = document.documentElement;
var sections = document.querySelectorAll("section[id]");
var links = document.querySelectorAll(".nav-link");
var toTop = document.getElementById("to-top");
function handleScroll() {
  var activeId = "";
  for (var i = 0; i < sections.length; i++) {
    if (window.scrollY >= sections[i].offsetTop - window.innerHeight / 3) {
      activeId = sections[i].id;
    }
  }
  for (var i = 0; i < links.length; i++) {
    links[i].classList.remove("active");
    if (links[i].getAttribute("href") == "#" + activeId) {
      links[i].classList.add("active");
    }
  }
  if (window.scrollY > 400) {
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
}
window.addEventListener("scroll", handleScroll);
handleScroll();
toTop.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};
var menu = document.getElementById("menu");
document.getElementById("menu-btn").onclick = function () {
  menu.classList.toggle("open");
};
menu.onclick = function () {
  menu.classList.remove("open");
};
if (localStorage.getItem("theme") == "light") {
  html.classList.remove("dark");
}
document.getElementById("theme-btn").onclick = function () {
  html.classList.toggle("dark");
  if (html.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
};
var filters = document.querySelectorAll(".filter");
var cards = document.querySelectorAll(".project");
for (var i = 0; i < filters.length; i++) {
  filters[i].onclick = function () {
    for (var j = 0; j < filters.length; j++) {
      filters[j].classList.remove("active");
    }
    this.classList.add("active");
    var type = this.getAttribute("data-filter");
    for (var j = 0; j < cards.length; j++) {
      if (type == "all" || cards[j].getAttribute("data-category") == type) {
        cards[j].classList.remove("hide");
      } else {
        cards[j].classList.add("hide");
      }
    }
  };
}
var track = document.querySelector(".track");
var slides = document.querySelectorAll(".slide");
var dotsBox = document.getElementById("dots");
var current = 0;
function getLast() {
  if (window.innerWidth <= 600) {
    return slides.length - 1;
  } else if (window.innerWidth <= 992) {
    return slides.length - 2;
  }
  return slides.length - 3;
}
function showSlide(number) {
  current = number;
  if (current > getLast()) {
    current = 0;
  }
  if (current < 0) {
    current = getLast();
  }
  var move = current * slides[0].offsetWidth;
  track.style.transform = "translateX(" + move + "px)";
  var dots = document.querySelectorAll(".dot");
  for (var i = 0; i < dots.length; i++) {
    dots[i].classList.remove("active");
  }
  dots[current].classList.add("active");
}
function makeDots() {
  dotsBox.innerHTML = "";
  for (var i = 0; i <= getLast(); i++) {
    dotsBox.innerHTML += '<button class="dot" onclick="showSlide(' + i + ')"></button>';
  }
  showSlide(0);
}
document.getElementById("next").onclick = function () {
  showSlide(current + 1);
};
document.getElementById("prev").onclick = function () {
  showSlide(current - 1);
};
window.addEventListener("resize", makeDots);
makeDots();
var sidebar = document.getElementById("sidebar");
var fontBtns = document.querySelectorAll(".font-btn");
var colorsBox = document.getElementById("colors");
var colors = [
  ["#6366f1", "#a855f7"],
  ["#ec4899", "#f97316"],
  ["#10b981", "#059669"],
  ["#3b82f6", "#06b6d4"],
  ["#f43f5e", "#ef4444"],
  ["#f59e0b", "#ea580c"]
];
document.getElementById("gear").onclick = function () {
  sidebar.classList.toggle("open");
};
document.getElementById("close-sidebar").onclick = function () {
  sidebar.classList.remove("open");
};
function setFont(font) {
  html.style.setProperty("--font", font);
  localStorage.setItem("font", font);
  for (var i = 0; i < fontBtns.length; i++) {
    fontBtns[i].classList.remove("active");
    if (fontBtns[i].getAttribute("data-font") == font) {
      fontBtns[i].classList.add("active");
    }
  }
}
function setColor(number) {
  html.style.setProperty("--primary", colors[number][0]);
  html.style.setProperty("--secondary", colors[number][1]);
  localStorage.setItem("color", number);
}
for (var i = 0; i < fontBtns.length; i++) {
  fontBtns[i].onclick = function () {
    setFont(this.getAttribute("data-font"));
  };
}
for (var i = 0; i < colors.length; i++) {
  colorsBox.innerHTML +=
    '<button class="color" onclick="setColor(' + i + ')" ' +
    'style="background:linear-gradient(135deg,' + colors[i][0] + ',' + colors[i][1] + ')"></button>';
}
document.getElementById("reset").onclick = function () {
  setFont("Tajawal");
  setColor(0);
};
setFont(localStorage.getItem("font") || "Tajawal");
setColor(localStorage.getItem("color") || 0);
var contactForm = document.getElementById("contact-form");
var userName = document.getElementById("user-name");
var userEmail = document.getElementById("user-email");
var userPhone = document.getElementById("user-phone");
var userMessage = document.getElementById("user-message");
var errorText = document.getElementById("error");
function validate() {
  var name = userName.value.trim();
  var email = userEmail.value.trim();
  var phone = userPhone.value.replaceAll(" ", "");
  var text = userMessage.value.trim();
  if (name.length < 3) {
    return "الاسم لازم 3 حروف على الأقل";
  }
  var at = email.indexOf("@");
  var dot = email.lastIndexOf(".");
  if (at < 1 || dot < at + 2 || dot == email.length - 1 || email.includes(" ")) {
    return "الإيميل مش صحيح";
  }
  if (phone.startsWith("+20")) {
    phone = "0" + phone.slice(3);
  }
  if (phone.length != 11 || !phone.startsWith("01") || isNaN(phone)) {
    return "رقم الموبايل مش صحيح";
  }

  if (text.length < 10) {
    return "الرسالة لازم 10 حروف على الأقل";
  }
  return "";
}
contactForm.onsubmit = function (event) {
  event.preventDefault();
  var error = validate();
  if (error != "") {
    errorText.style.color = "#ef4444";
    errorText.textContent = error;
    return;
  }
  errorText.style.color = "#10b981";
  errorText.textContent = "البيانات صحيحة";
  contactForm.reset();
};