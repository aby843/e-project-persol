// Visitor counter
let visits = localStorage.getItem("visits") || 0;
visits = parseInt(visits) + 1;
localStorage.setItem("visits", visits);
document.getElementById("count").textContent = visits;

// Product filtering
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    document.querySelectorAll(".product-card").forEach((card) => {
      card.classList.remove("show");
      if (
        filter === "all" ||
        card.dataset.brand === filter ||
        card.dataset.category === filter
      ) {
        card.classList.add("show");
      }
    });
  });
});

// Product comparison
const compareCheckboxes = document.querySelectorAll(".compare-checkbox");
const table = document.getElementById("comparisonTable");
const headers = document.getElementById("compareHeaders");
const body = document.getElementById("compareBody");

compareCheckboxes.forEach((cb) =>
  cb.addEventListener("change", updateComparison)
);

function updateComparison() {
  const selected = Array.from(compareCheckboxes)
    .filter((cb) => cb.checked)
    .map((cb) => ({
      id: cb.dataset.id,
      card: cb.closest(".product-card"),
      img: cb.closest(".product-card").querySelector("img").src,
      name: cb.closest(".product-info").querySelector("h3").textContent,
      brand: cb.closest(".product-info").querySelector(".brand-tag")
        .textContent,
      price: cb.closest(".product-info").querySelector(".price").textContent,
      desc: cb.closest(".product-info").querySelector(".short-desc")
        .textContent,
    }));

  if (selected.length < 2) {
    table.classList.remove("show");
    return;
  }

  table.classList.add("show");
  headers.innerHTML =
    "<th>Feature</th>" +
    selected
      .map(
        (p) =>
          `<th><img src="${p.img}" alt="${p.name}"><br>${p.name}<br>${p.price}</th>`
      )
      .join("");
  const rows = [
    ["Brand", ...selected.map((p) => p.brand)],
    ["Price", ...selected.map((p) => p.price)],
    ["Category", ...selected.map((p) => p.card.dataset.category)],
    ["Short Description", ...selected.map((p) => p.desc)],
  ];
  body.innerHTML = rows
    .map(
      (row) =>
        `<tr><td><strong>${row[0]}</strong></td>${row
          .slice(1)
          .map((cell) => `<td>${cell}</td>`)
          .join("")}</tr>`
    )
    .join("");
}

function clearComparison() {
  compareCheckboxes.forEach((cb) => (cb.checked = false));
  table.classList.remove("show");
}

// to Show all products
document.querySelector('[data-filter="all"]').click();

// Navbar active link
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll("nav a");

function setActiveLink() {
  let scrollPos = window.scrollY + 120;
  sections.forEach((section) => {
    if (
      scrollPos >= section.offsetTop &&
      scrollPos < section.offsetTop + section.offsetHeight
    ) {
      navLinks.forEach((link) => link.classList.remove("active"));
      const activeLink = document.querySelector(`nav a[href="#${section.id}"]`);
      if (activeLink) activeLink.classList.add("active");
    }
  });
}

window.addEventListener("scroll", setActiveLink);
navLinks.forEach((link) =>
  link.addEventListener("click", () => {
    navLinks.forEach((l) => l.classList.remove("active"));
    link.classList.add("active");
  })
);

// Bottom ticker
const tickerContent = document.getElementById("tickerContent");
function updateTicker() {
  const now = new Date();
  let dateTimeStr = now.toLocaleString();
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(4);
        const lon = pos.coords.longitude.toFixed(4);
        tickerContent.textContent = `Date & Time: ${dateTimeStr} | Location: Lat ${lat}, Lon ${lon}`;
      },
      () => {
        tickerContent.textContent = `Date & Time: ${dateTimeStr} | Location: Unable to retrieve location`;
      }
    );
  } else {
    tickerContent.textContent = `Date & Time: ${dateTimeStr} | Location: Not supported`;
  }
}
updateTicker();
setInterval(updateTicker, 1000);

// Scroll ticker animation
let pos = 100;
function scrollTicker() {
  pos -= 1;
  if (pos < -tickerContent.offsetWidth) pos = window.innerWidth;
  tickerContent.style.transform = `translateX(${pos}px)`;
  requestAnimationFrame(scrollTicker);
}
scrollTicker();

// test
