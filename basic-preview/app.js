const reviews = document.querySelector("[data-review-slider]");
if (reviews) {
  const track = reviews.querySelector(".reviews-track");
  const line = reviews.querySelector(".slider-line");
  const cards = [...track.children];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const moveReviews = (direction) => {
    const last = track.scrollWidth - track.clientWidth;
    const stride = cards[1].offsetLeft - cards[0].offsetLeft;
    let target = track.scrollLeft + direction * stride;
    if (direction > 0 && track.scrollLeft >= last - 2) target = 0;
    if (direction < 0 && track.scrollLeft <= 2) target = last;
    track.scrollTo({left: Math.max(0, Math.min(last, target)), behavior: reducedMotion.matches ? "instant" : "smooth"});
  };
  reviews.querySelector("[data-prev]").addEventListener("click", () => moveReviews(-1));
  reviews.querySelector("[data-next]").addEventListener("click", () => moveReviews(1));
  track.addEventListener("scroll", () => {
    const limit = track.scrollWidth - track.clientWidth;
    const offset = limit ? (47 * track.scrollLeft / limit) : 0;
    line.style.setProperty("--slider-offset", `${offset}%`);
  }, {passive: true});
}

const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(selected) {
  tabs.forEach((tab) => {
    const active = tab === selected;
    tab.setAttribute("aria-selected", active);
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  });
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", (event) => {
    const directions = {ArrowLeft: -1, ArrowRight: 1};
    let target = (index + (directions[event.key] || 0) + tabs.length) % tabs.length;
    if (event.key === "Home") target = 0;
    else if (event.key === "End") target = tabs.length - 1;
    else if (!(event.key in directions)) return;
    event.preventDefault();
    selectTab(tabs[target]);
    tabs[target].focus();
  });
});

const products = [...document.querySelectorAll("[data-product]")];
products.forEach((card) => {
  card.addEventListener("click", () => {
    products.forEach((item) => item.setAttribute("aria-pressed", item === card));
  });
});

function connectArrows(slider, previous, next) {
  slider.querySelector("[data-prev]").addEventListener("click", previous);
  slider.querySelector("[data-next]").addEventListener("click", next);
}

const capabilitySlider = document.querySelector("[data-cap-slider]");
if (capabilitySlider) {
  const cards = [...capabilitySlider.querySelectorAll("[data-cap]")];
  const toggle = () => cards.forEach((card) => { card.hidden = !card.hidden; });
  connectArrows(capabilitySlider, toggle, toggle);
}

const processSlider = document.querySelector("[data-process-slider]");
if (processSlider) {
  const track = processSlider.querySelector(".process-grid");
  connectArrows(processSlider,
    () => track.prepend(track.lastElementChild),
    () => track.append(track.firstElementChild));
}

const qualitySlider = document.querySelector("[data-quality-slider]");
if (qualitySlider) {
  const items = [...qualitySlider.querySelectorAll("li")];
  let selected = -1;
  function focusQuality(direction) {
    selected = selected === -1 && direction < 0 ? items.length - 1 : (selected + direction + items.length) % items.length;
    items.forEach((item, index) => item.classList.toggle("is-current", index === selected));
  }
  connectArrows(qualitySlider, () => focusQuality(-1), () => focusQuality(1));
}
