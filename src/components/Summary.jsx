import React from "react";

function Summary({ transactions }) {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);
  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);
  const balance = income + expense;

  return (
    <div data-aos="zoom-in" style={{ marginBottom: "1.5rem", textAlign: "center" }}>
      <h4>Balance: ₹{balance}</h4>
      <div>
        <span style={{ marginRight: 24 }}>
          Income: <b className="income">₹{income}</b>
        </span>
        <span>
          Expense: <b className="expense">₹{Math.abs(expense)}</b>
        </span>
      </div>
    </div>
  );
}

export default Summary;
