const budgetForm = document.querySelector("#budget-form");
const budgetInput = document.querySelector("#budget-input");
const budgetDisplay = document.querySelector("#budget-display");
const resetBtn = document.querySelector("#reset-btn");

const expenseForm = document.querySelector("#expense-form");
const titleInput = document.querySelector("#title-input");
const amountInput = document.querySelector("#amount-input");
const categoryInput = document.querySelector("#category-input");
const expenseList = document.querySelector("#expense-list");
const expenseDisplay = document.querySelector("#expense-display");
const remainingDisplay = document.querySelector("#remaining-display");

const langTrBtn = document.querySelector("#lang-tr");
const langEnBtn = document.querySelector("#lang-en");

const STORAGE_BUDGET_KEY = "butce_takip_budget";
const STORAGE_EXPENSES_KEY = "butce_takip_expenses";
const STORAGE_LANG_KEY = "butce_takip_lang";

const translations = {
  tr: {
    pageTitle: "Öğrenci Bütçe Takipçisi",
    heading: "Bütçe & Gider Takipçisi",
    subtitle: "Aylık bütçeni ve harcamalarını tek ekranda takip et.",
    budgetLabel: "Aylık Bütçe",
    expenseLabel: "Toplam Harcama",
    remainingLabel: "Kalan Bütçe",
    budgetTitle: "Bütçe Belirle",
    budgetPlaceholder: "Örn: 5000",
    saveBtn: "Kaydet",
    resetBtn: "Tümünü Sıfırla",
    addExpenseTitle: "Yeni Harcama Ekle",
    titlePlaceholder: "Açıklama (örn. Öğle yemeği)",
    amountPlaceholder: "Tutar (₺)",
    catFood: "Yemek",
    catTransport: "Ulaşım",
    catSchool: "Kırtasiye / Okul",
    catOther: "Diğer",
    addBtn: "Ekle",
    expensesTitle: "Harcamalar",
    emptyExpenses: "Henüz harcama eklenmedi.",
    currency: "₺"
  },
  en: {
    pageTitle: "Student Budget Tracker",
    heading: "Budget & Expense Tracker",
    subtitle: "Track your monthly budget and expenses in one place.",
    budgetLabel: "Monthly Budget",
    expenseLabel: "Total Expenses",
    remainingLabel: "Remaining Budget",
    budgetTitle: "Set Budget",
    budgetPlaceholder: "e.g. 5000",
    saveBtn: "Save",
    resetBtn: "Reset All",
    addExpenseTitle: "Add New Expense",
    titlePlaceholder: "Description (e.g. Lunch)",
    amountPlaceholder: "Amount (₺)",
    catFood: "Food",
    catTransport: "Transport",
    catSchool: "Stationery / School",
    catOther: "Other",
    addBtn: "Add",
    expensesTitle: "Expenses",
    emptyExpenses: "No expenses added yet.",
    currency: "$"
  }
};

const categoryLabels = {
  tr: {
    Food: "Yemek",
    Transport: "Ulaşım",
    School: "Kırtasiye / Okul",
    Other: "Diğer"
  },
  en: {
    Food: "Food",
    Transport: "Transport",
    School: "Stationery / School",
    Other: "Other"
  }
};

let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || "tr";
let savedBudget = Number(localStorage.getItem(STORAGE_BUDGET_KEY)) || 0;
let expenses = JSON.parse(localStorage.getItem(STORAGE_EXPENSES_KEY)) || [];

function applyLanguage() {
  const dict = translations[currentLang] || translations.tr;
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach(function (el) {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.placeholder = dict[key];
    }
  });
}

function renderAll() {
  applyLanguage();

  const dict = translations[currentLang] || translations.tr;
  const totalExpense = expenses.reduce((sum, item) => sum + item.amount, 0);

  budgetDisplay.textContent = `${savedBudget.toFixed(2)} ${dict.currency}`;
  expenseDisplay.textContent = `${totalExpense.toFixed(2)} ${dict.currency}`;
  remainingDisplay.textContent = `${(savedBudget - totalExpense).toFixed(2)} ${dict.currency}`;

  expenseList.innerHTML = "";

  if (expenses.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "empty-state";
    emptyLi.textContent = dict.emptyExpenses;
    expenseList.appendChild(emptyLi);
    return;
  }

  expenses.forEach(function (item) {
    const li = document.createElement("li");
    const catName = categoryLabels[currentLang]?.[item.category] || item.category;
    li.textContent = `${item.title} (${catName}) - ${item.amount.toFixed(2)} ${dict.currency}`;
    expenseList.appendChild(li);
  });
}

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem(STORAGE_LANG_KEY, currentLang);
  renderAll();
}

langTrBtn.addEventListener("click", function () {
  setLanguage("tr");
});

langEnBtn.addEventListener("click", function () {
  setLanguage("en");
});

budgetForm.addEventListener("submit", function (event) {
  event.preventDefault();
  savedBudget = Number(budgetInput.value);
  localStorage.setItem(STORAGE_BUDGET_KEY, String(savedBudget));
  budgetInput.value = "";
  renderAll();
});

resetBtn.addEventListener("click", function () {
  savedBudget = 0;
  expenses = [];
  localStorage.removeItem(STORAGE_BUDGET_KEY);
  localStorage.removeItem(STORAGE_EXPENSES_KEY);
  renderAll();
});

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const category = categoryInput.value;

  if (!title || amount <= 0) {
    return;
  }

  expenses.push({
    id: Date.now(),
    title: title,
    amount: amount,
    category: category
  });

  localStorage.setItem(STORAGE_EXPENSES_KEY, JSON.stringify(expenses));

  titleInput.value = "";
  amountInput.value = "";

  renderAll();
});

renderAll();