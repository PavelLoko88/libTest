const slidesContainer = document.getElementById("slides");
const slides = Array.from(slidesContainer.children);
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const paginationContainer = document.getElementById("pagination");
const slider = document.getElementById("slider");

let currentIndex = 0;
let slidesPerView = 1;

const items = [
  {
    id: 1,
    image: "image/user1.png",
    name: "Иван Иванов",
    city: "Москва",
    text: "Это пример текста для первого айтема.111",
  },
  {
    id: 2,
    image: "image/user2.png",
    name: "Мария Петрова",
    city: "Санкт-Петербург",
    text: "Каждый из нас понимает очевидную вещь: перспективное планирование предоставляет широкие возможности для анализа существующих паттернов поведения. В своём стремлении улучшить пользовательский опыт мы упускаем, что активно развивающиеся страны третьего мира призваны к ответу..",
  },
  {
    id: 3,
    image: "image/user3.png",
    name: "Алексей Смирнов",
    city: "Новосибирск",
    text: "Каждый из нас понимает очевидную вещь: перспективное планирование предоставляет широкие возможности для анализа существующих паттернов поведения. В своём стремлении улучшить пользовательский опыт мы",
  },
  {
    id: 4,
    image: "image/user1.png",
    name: "Иван Иванов",
    city: "Москва",
    text: "Это пример текста для первого айтема.22222",
  },
  {
    id: 5,
    image: "image/user2.png",
    name: "Мария Петрова",
    city: "Санкт-Петербург",
    text: "Каждый из нас понимает очевидную вещь: перспективное планирование предоставляет широкие возможности для анализа существующих паттернов поведения. В своём стремлении улучшить пользовательский опыт мы",
  },
  {
    id: 6,
    image: "image/user3.png",
    name: "Алексей Смирнов",
    city: "Новосибирск",
    text: "Каждый из нас понимает очевидную вещь: перспективное планирование предоставляет широкие возможности для анализа существующих паттернов поведения. В своём стремлении улучшить пользовательский опыт мы упускаем, что активно развивающиеся страны третьего мира призваны к ответу..",
  },
  {
    id: 7,
    image: "image/user1.png",
    name: "Иван Иванов",
    city: "Москва",
    text: "Каждый из нас понимает очевидную вещь: перспективное планирование предоставляет широкие возможности для анализа существующих паттернов поведения. В своём стремлении улучшить пользовательский опыт мы упускаем, что активно развивающиеся страны третьего мира призваны к ответу..",
  },
  {
    id: 8,
    image: "image/user2.png",
    name: "Мария Петрова",
    city: "Санкт-Петербург",
    text: "Это пример текста для второго айтема.22222",
  },
  {
    id: 9,
    image: "image/user3.png",
    name: "Алексей Смирнов",
    city: "Новосибирск",
    text: "Каждый из нас понимает очевидную вещь: перспективное планирование предоставляет широкие возможности для анализа существующих паттернов поведения. В своём стремлении улучшить пользовательский опыт мы",
  },
  {
    id: 10,
    image: "image/user1.png",
    name: "Иван Иванов",
    city: "Москва",
    text: "Это пример текста для первого айтема.",
  },
  {
    id: 11,
    image: "image/user2.png",
    name: "Мария Петрова",
    city: "Санкт-Петербург",
    text: "Это пример текста для второго айтема.",
  },
  {
    id: 12,
    image: "image/user3.png",
    name: "Алексей Смирнов",
    city: "Новосибирск",
    text: "Это пример текста для третьего айтема.aaaa",
  },
  {
    id: 13,
    image: "image/user1.png",
    name: "Иван Иванов",
    city: "Москва",
    text: "Это пример текста для первого айтема.",
  },
  {
    id: 14,
    image: "image/user2.png",
    name: "Мария Петрова",
    city: "Санкт-Петербург",
    text: "Это пример текста для второго айтема.",
  },
  {
    id: 15,
    image: "image/user3.png",
    name: "Алексей Смирнов",
    city: "Новосибирск",
    text: "Это пример текста для третьего айтема.aaaa",
  },
];

const allCards = [];
for (let i = 0; i < items.length; i++) {
  allCards.push(items[i]);
}
let startX = 0;

function createCardHTML(item) {
  return `
    <div class="card">
      <div class="cardTop">
        <img class="cardImage" src="${item.image}" alt="user-icon" />
        <div class="cardDescription">
          <p class="cardName">${item.name}</p>
          <p class="cardCity">${item.city}</p>
        </div>
      </div>
      <p class="cardText">${item.text}</p>
    </div>`;
}

function updateSlides() {
  if (window.innerWidth >= 1280) {
    slidesPerView = 3;
  } else if (window.innerWidth >= 768) {
    slidesPerView = 2;
  } else {
    slidesPerView = 1;
  }

  let cardIndex = 0;
  for (let slide of slides) {
    slide.innerHTML = "";
    for (let i = 0; i < slidesPerView && cardIndex < items.length; i++) {
      slide.innerHTML += createCardHTML(items[cardIndex]);
      cardIndex++;
    }
  }

  createPagination();
  goToSlide(0);
}

function createPagination() {
  paginationContainer.innerHTML = "";
  const totalPages = 5;
  console.log(totalPages, slidesPerView, items.length);
  const maxDots = Math.min(totalPages, 5);

  for (let i = 0; i < maxDots; i++) {
    const span = document.createElement("span");
    if (i === 0) span.classList.add("active");
    span.dataset.index = i;
    paginationContainer.appendChild(span);
  }
}

function updatePagination() {
  const dots = paginationContainer.querySelectorAll("span");
  dots.forEach((dot) => dot.classList.remove("active"));

  const totalPages = 5;
  const maxDots = Math.min(totalPages, 5);
  const currentPage = Math.floor(currentIndex);

  let activeDotIndex = currentPage;
  if (totalPages > 5) {
    if (currentPage > 2 && currentPage < totalPages - 2) {
      activeDotIndex = 2;
    } else if (currentPage >= totalPages - 2) {
      activeDotIndex = maxDots - 1;
    } else {
      activeDotIndex = currentPage;
    }
  }

  if (dots[activeDotIndex]) dots[activeDotIndex].classList.add("active");
}

function goToSlide(index) {
  const totalPages = Math.ceil(items.length / slidesPerView);
  const maxPageIndex = Math.min(totalPages - 1, 4);
  if (index < 0) index = 0;
  if (index > maxPageIndex) index = maxPageIndex;
  currentIndex = index;

  const offset = -index * 100;
  slidesContainer.style.transform = `translateX(${offset}%)`;
  updatePagination();
}

document.getElementById("prevBtn").addEventListener("click", () => {
  goToSlide(currentIndex - 1);
});
document.getElementById("nextBtn").addEventListener("click", () => {
  goToSlide(currentIndex + 1);
});
paginationContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "SPAN") {
    const index = parseInt(e.target.dataset.index);
    goToSlide(index);
  }
});

slidesContainer.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});
slidesContainer.addEventListener("touchend", (e) => {
  const endX = e.changedTouches[0].clientX;
  const delta = endX - startX;
  if (Math.abs(delta) > 50) {
    if (delta > 0) {
      goToSlide(currentIndex - 1);
    } else {
      goToSlide(currentIndex + 1);
    }
  }
});

window.addEventListener("resize", () => {
  updateSlides();
});

updateSlides();
