async function loadDashboard() {
  try {
    // Fetch data from MySQL database
    const response = await fetch("http://localhost:3000/transactions");

    if (!response.ok) {
      throw new Error("Unable to fetch transactions");
    }

    const transactions = await response.json();

    // Calculate dashboard values
    const totalTransactions = transactions.length;

    const totalAmount = transactions.reduce(
      (sum, t) => sum + Number(t.amount),
      0,
    );

    const suspiciousTransactions = transactions.filter(
      (t) => Number(t.amount) > 50000,
    ).length;

    const criticalTransactions = transactions.filter(
      (t) => Number(t.amount) > 200000,
    ).length;

    // Display values in dashboard cards
    document.getElementById("totalTransactions").textContent =
      totalTransactions;

    document.getElementById("totalAmount").textContent =
      "₹" + totalAmount.toLocaleString("en-IN");

    document.getElementById("suspiciousTransactions").textContent =
      suspiciousTransactions;

    document.getElementById("criticalTransactions").textContent =
      criticalTransactions;

    // Display recent transactions
    const table = document.getElementById("transactionTable");

    table.innerHTML = "";

    const recentTransactions = [...transactions]
      .sort((a, b) => b.transaction_id - a.transaction_id)
      .slice(0, 5);

    recentTransactions.forEach((t) => {
      const row = document.createElement("tr");

      row.innerHTML = `
                <td>${t.transaction_id}</td>
                <td>${t.account_id}</td>
                <td>₹${Number(t.amount).toLocaleString("en-IN")}</td>
                <td>${t.transaction_type}</td>
                <td>${t.transaction_status}</td>
            `;

      table.appendChild(row);
    });
  } catch (error) {
    console.error("Dashboard Error:", error);

    document.getElementById("transactionTable").innerHTML =
      '<tr><td colspan="5">Unable to load transactions</td></tr>';
  }
}

// Load dashboard
loadDashboard();


async function loadTransactionChart() {
  try {
    const response = await fetch("http://localhost:3000/transactions");

    const transactions = await response.json();

    const deposit = transactions.filter(
      (t) => t.transaction_type === "Deposit",
    ).length;

    const withdrawal = transactions.filter(
      (t) => t.transaction_type === "Withdrawal",
    ).length;

    const transfer = transactions.filter(
      (t) => t.transaction_type === "Transfer",
    ).length;

    const ctx = document.getElementById("transactionChart");

    new Chart(ctx, {
      type: "bar",

      data: {
        labels: ["Deposit", "Withdrawal", "Transfer"],

        datasets: [
          {
            label: "Number of Transactions",
            data: [deposit, withdrawal, transfer],
            backgroundColor: ["#2563eb", "#f59e0b", "#16a34a"],
          },
        ],
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });
  } catch (error) {
    console.error("Chart Error:", error);
  }
}

loadTransactionChart();

