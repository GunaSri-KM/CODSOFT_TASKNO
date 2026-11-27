const transactionForm = document.getElementById("transactionForm");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const balanceElement = document.getElementById("balance");
const incomeElement = document.getElementById("income");
const expenseElement = document.getElementById("expense");

const transactionList = document.getElementById("transactionList");
const transactionCount = document.getElementById("transactionCount");
const emptyMessage = document.getElementById("emptyMessage");

const searchInput = document.getElementById("searchInput");
const filterType = document.getElementById("filterType");
const filterCategory = document.getElementById("filterCategory");

const submitBtn = document.getElementById("submitBtn");
const cancelEdit = document.getElementById("cancelEdit");

const STORAGE_KEY = "pennypilot_transactions";

let transactions = [];

try {
  transactions = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
} catch {
  transactions = [];
}

let editingId = null;
let financeChart = null;

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

dateInput.value = new Date().toISOString().split("T")[0];

function saveTransactions() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
}

function formatMoney(amount) {
  return currency.format(amount);
}

function updateSummary() {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const balance = income - expense;

  balanceElement.textContent = formatMoney(balance);
  incomeElement.textContent = formatMoney(income);
  expenseElement.textContent = formatMoney(expense);
}

function updateChart() {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + item.amount, 0);

  const expense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

  const canvas = document.getElementById("financeChart");

  if (!canvas || typeof Chart === "undefined") {
    return;
  }

  if (financeChart) {
    financeChart.destroy();
  }

  financeChart = new Chart(canvas, {
    type: "doughnut",
    data: {
      labels: ["Income", "Expenses"],
      datasets: [
        {
          data: [income, expense],
          backgroundColor: ["#22c55e", "#a78bfa"],
          borderWidth: 0,
          hoverOffset: 8,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
          labels: {
            color: "#cbd5e1",
            padding: 20,
          },
        },
      },
    },
  });
}

function renderTransactions() {
  transactionList.innerHTML = "";

  const searchText = searchInput.value.toLowerCase();
  const selectedType = filterType.value;
  const selectedCategory = filterCategory.value;

  const filteredTransactions = transactions.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchText);

    const matchesType = selectedType === "all" || item.type === selectedType;

    const matchesCategory =
      selectedCategory === "all" || item.category === selectedCategory;

    return matchesSearch && matchesType && matchesCategory;
  });

  transactionCount.textContent = `${filteredTransactions.length} transactions`;

  emptyMessage.classList.toggle("hidden", filteredTransactions.length !== 0);

  filteredTransactions.forEach((item) => {
    const row = document.createElement("tr");

    const titleCell = document.createElement("td");
    titleCell.textContent = item.title;

    const categoryCell = document.createElement("td");
    categoryCell.textContent = item.category;

    const dateCell = document.createElement("td");
    dateCell.textContent = item.date;

    const typeCell = document.createElement("td");
    typeCell.textContent =
      item.type.charAt(0).toUpperCase() + item.type.slice(1);

    const amountCell = document.createElement("td");
    amountCell.textContent = `${item.type === "income" ? "+" : "-"}${formatMoney(item.amount)}`;

    amountCell.className =
      item.type === "income" ? "income-text" : "expense-text";

    const actionCell = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-btn";
    editButton.addEventListener("click", () => editTransaction(item.id));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", () => deleteTransaction(item.id));

    actionCell.append(editButton, deleteButton);

    row.append(
      titleCell,
      categoryCell,
      dateCell,
      typeCell,
      amountCell,
      actionCell,
    );

    transactionList.appendChild(row);
  });
}

transactionForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;
  const category = categoryInput.value;
  const date = dateInput.value;

  if (!title || !Number.isFinite(amount) || amount <= 0 || !date) {
    alert("Please enter valid transaction details.");
    return;
  }

  if (editingId !== null) {
    transactions = transactions.map((item) => {
      if (item.id === editingId) {
        return {
          ...item,
          title,
          amount,
          type,
          category,
          date,
        };
      }

      return item;
    });
  } else {
    transactions.push({
      id: Date.now(),
      title,
      amount,
      type,
      category,
      date,
    });
  }

  saveTransactions();
  resetForm();
  renderApp();
});

function editTransaction(id) {
  const item = transactions.find((transaction) => transaction.id === id);

  if (!item) return;

  editingId = id;

  titleInput.value = item.title;
  amountInput.value = item.amount;
  typeInput.value = item.type;
  categoryInput.value = item.category;
  dateInput.value = item.date;

  submitBtn.textContent = "Update Transaction";
  cancelEdit.classList.remove("hidden");

  transactionForm.scrollIntoView({
    behavior: "smooth",
    block: "center",
  });
}

function deleteTransaction(id) {
  transactions = transactions.filter((item) => item.id !== id);

  if (editingId === id) {
    resetForm();
  }

  saveTransactions();
  renderApp();
}

function resetForm() {
  transactionForm.reset();
  editingId = null;

  dateInput.value = new Date().toISOString().split("T")[0];

  submitBtn.textContent = "Add Transaction";
  cancelEdit.classList.add("hidden");
}

cancelEdit.addEventListener("click", resetForm);

searchInput.addEventListener("input", renderTransactions);
filterType.addEventListener("change", renderTransactions);
filterCategory.addEventListener("change", renderTransactions);

function renderApp() {
  updateSummary();
  renderTransactions();
  updateChart();
}

renderApp();
