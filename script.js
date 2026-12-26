const form = document.querySelector("form");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const tableBody = document.querySelector("tbody");
const balanceText = document.querySelectorAll(".card p")[0];
const incomeText = document.querySelectorAll(".card p")[1];
const expenseText = document.querySelectorAll(".card p")[2];
const resetButton = document.querySelector("#resetButton");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function formatMoney(amount) {
  return "₹" + amount.toFixed(2);
}

function updateSummary() {
  let income = 0;
  let expense = 0;

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].type === "Income") {
      income = income + transactions[i].amount;
    } else {
      expense = expense + transactions[i].amount;
    }
  }

  balanceText.textContent = formatMoney(income - expense);
  incomeText.textContent = formatMoney(income);
  expenseText.textContent = formatMoney(expense);
}

function showTransactions() {
  tableBody.innerHTML = "";

  if (transactions.length === 0) {
    tableBody.innerHTML =
      '<tr class="empty-row"><td colspan="4">No transactions yet</td></tr>';
    return;
  }

  for (let i = transactions.length - 1; i >= 0; i--) {
    const transaction = transactions[i];
    const typeClass = transaction.type.toLowerCase();
    const sign = transaction.type === "Income" ? "+" : "-";
    const row = document.createElement("tr");

    const dateCell = document.createElement("td");
    dateCell.textContent = transaction.date;

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = transaction.description;

    const amountCell = document.createElement("td");
    amountCell.textContent = sign + formatMoney(transaction.amount);
    amountCell.className = "amount " + typeClass;

    const typeCell = document.createElement("td");
    const typeBadge = document.createElement("span");
    typeBadge.textContent = transaction.type;
    typeBadge.className = "badge " + typeClass;
    typeCell.appendChild(typeBadge);

    row.appendChild(dateCell);
    row.appendChild(descriptionCell);
    row.appendChild(amountCell);
    row.appendChild(typeCell);
    tableBody.appendChild(row);
  }
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const description = descriptionInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;

  if (description === "") {
    alert("Please enter a description.");
    return;
  }

  if (amount <= 0) {
    alert("Please enter an amount greater than zero.");
    return;
  }

  const transaction = {
    description: description,
    amount: amount,
    type: type,
    date: new Date().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    })
  };

  transactions.push(transaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateSummary();
  showTransactions();
  form.reset();
});

resetButton.addEventListener("click", function () {
  const shouldReset = confirm("Reset everything? This will delete all transactions.");

  if (shouldReset) {
    transactions = [];
    localStorage.removeItem("transactions");
    form.reset();
    updateSummary();
    showTransactions();
  }
});

updateSummary();
showTransactions();
