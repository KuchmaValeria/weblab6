/*jslint browser */

"use strict";

// Допустимое количество: целое число от 1 (без букв, пробелов, минуса, точки)
const QUANTITY_PATTERN = /^[1-9][0-9]*$/;

// Цены: ключи совпадают со значениями (value) элементов формы
const PRICES = {
    services: {
        consult: 1000,
        setup: 2000,
        network: 3000
    },
    options: {
        normal: 0,
        urgent: 500,
        express: 1000
    },
    property: 1500
};

function showResult(text, isError) {
    const result = document.getElementById("result");
    result.textContent = text;
    result.className = (
        isError
        ? "result error"
        : "result ok"
    );
}

function getServiceType() {
    return document.querySelector("input[name=service]:checked").value;
}

// Показываем только те элементы, которые относятся к выбранному типу услуги:
// 1-й тип - ничего, 2-й - только список, 3-й - только чекбокс.
function updateVisibility(type) {
    const optionsField = document.getElementById("options-field");
    const propertyField = document.getElementById("property-field");

    optionsField.hidden = (type !== "setup");
    propertyField.hidden = (type !== "network");
}

function calculate() {
    const type = getServiceType();
    const quantityText = document.getElementById("quantity").value.trim();

    updateVisibility(type);

    if (!QUANTITY_PATTERN.test(quantityText)) {
        showResult(
            "Ошибка: введите количество — целое число больше нуля, " +
            "только цифры.",
            true
        );
        return;
    }

    let price = PRICES.services[type];

    if (type === "setup") {
        const option = document.getElementById("option").value;
        price += PRICES.options[option];
    }

    if (type === "network") {
        if (document.getElementById("property").checked) {
            price += PRICES.property;
        }
    }

    const total = price * parseInt(quantityText, 10);

    showResult("Стоимость услуги: " + total + " руб.", false);
}

document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("calc-form");

    // Пересчет при любом изменении элементов формы
    form.addEventListener("input", calculate);
    form.addEventListener("change", calculate);

    // Enter в поле количества не должен отправлять форму и перезагружать страницу
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        calculate();
    });

    calculate();
});