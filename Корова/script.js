// =======================================
// MOOTECH — INTERACTIVE WEBSITE
// =======================================

// Данные демонстрационной фермы

let farmData = {
    cows: 120,
    milk: 850,
    status: "Активна"
};

// =======================================
// АДМИНИСТРАТОР
// =======================================

function toggleAdmin() {
    const panel = document.getElementById("adminPanel");

    panel.classList.toggle("show");

    if (panel.classList.contains("show")) {
        document.getElementById("inputCows").value = farmData.cows;
        document.getElementById("inputMilk").value = farmData.milk;
        document.getElementById("inputStatus").value = farmData.status;

        panel.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });
    }
}

// =======================================
// СОХРАНЕНИЕ ДАННЫХ
// =======================================

function saveData() {

    const cows = Number(document.getElementById("inputCows").value);
    const milk = Number(document.getElementById("inputMilk").value);
    const status = document.getElementById("inputStatus").value;

    if (
        !Number.isInteger(cows) ||
        !Number.isInteger(milk) ||
        cows < 0 ||
        milk < 0
    ) {
        alert("Введите корректные положительные числа.");
        return;
    }

    farmData.cows = cows;
    farmData.milk = milk;
    farmData.status = status;

    updateDashboard();

    alert("Демонстрационные данные обновлены!");
}

// =======================================
// ОБНОВЛЕНИЕ ПАНЕЛИ
// =======================================

function updateDashboard() {

    document.getElementById("cowCount").textContent = farmData.cows;

    document.getElementById("milkCount").textContent = farmData.milk;

    document.getElementById("systemStatus").textContent = farmData.status;
}

// =======================================
// ЭТАПЫ ПРОЦЕССА ДОЕНИЯ
// =======================================

const steps = [
    {
        title: "Подготовка животного",
        text: "Перед началом доения проверяется состояние животного, подготавливается оборудование и обеспечивается чистота.",
        label: "ЭТАП 01"
    },
    {
        title: "Автоматизированное доение",
        text: "Доильная система выполняет процесс с использованием специализированного оборудования и контроля рабочих параметров.",
        label: "ЭТАП 02"
    },
    {
        title: "Передача молока",
        text: "После доения молоко поступает по специальной системе в оборудование для дальнейшей обработки и хранения.",
        label: "ЭТАП 03"
    },
    {
        title: "Охлаждение и хранение",
        text: "Молоко поступает в резервуар, где поддерживаются условия охлаждения и временного хранения.",
        label: "ЭТАП 04"
    }
];

// Выбор этапа

function selectStep(index) {

    const allSteps = document.querySelectorAll(".flow-step");

    allSteps.forEach(step => {
        step.classList.remove("active");
    });

    allSteps[index].classList.add("active");

    const detail = document.getElementById("stepDetails");

    detail.innerHTML = `
        <span class="section-tag">${steps[index].label}</span>
        <h3>${steps[index].title}</h3>
        <p>${steps[index].text}</p>
    `;

    detail.style.animation = "none";

    void detail.offsetWidth;

    detail.style.animation = "appear 0.3s ease";
}

// =======================================
// ИНФОРМАЦИЯ ОБ ОБОРУДОВАНИИ
// =======================================

function showEquipment(name) {

    const modal = document.getElementById("modal");

    const title = document.getElementById("modalTitle");

    const text = document.getElementById("modalText");

    title.textContent = name;

    const descriptions = {

        "Доильная установка":
            "Доильная установка предназначена для механизированного получения молока. Она включает доильные компоненты, вакуумную систему и элементы управления процессом.",

        "Охлаждающий резервуар":
            "Охлаждающий резервуар используется для охлаждения и временного хранения молока. Он помогает поддерживать необходимый температурный режим.",

        "Контрольная система":
            "Контрольная система предназначена для отображения информации о работе оборудования, состоянии системы и демонстрационных параметрах фермы."
    };

    text.textContent = descriptions[name] || "Информация об оборудовании.";

    modal.classList.add("show");
}

// =======================================
// ЗАКРЫТИЕ ОКНА
// =======================================

function closeModal() {
    document.getElementById("modal").classList.remove("show");
}

// Закрытие при нажатии вне окна

document.getElementById("modal").addEventListener("click", function(event) {

    if (event.target === this) {
        closeModal();
    }

});

// Закрытие клавишей Escape

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeModal();
    }

});

// =======================================
// ПЛАВНАЯ НАВИГАЦИЯ
// =======================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function(event) {

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });
        }

    });

});

// =======================================
// ЗАПУСК
// =======================================

updateDashboard();

console.log("MooTech успешно запущен!");