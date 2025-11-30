import React from "react";

function TransactionList({ transactions, deleteTransaction }) {
  return (
    <div data-aos="fade-left">
      <h4>Recent Transactions</h4>
      <ul>
        {transactions.map((tx) => (
          <li key={tx.id}>
            <span>{tx.text} ({tx.type})</span>
            <span className={tx.type === "income" ? "income" : "expense"}>
              ₹{Math.abs(tx.amount)}
              &nbsp;
              <button onClick={() => deleteTransaction(tx.id)} style={{ color: "red", background: "none", border: "none", cursor: "pointer", fontWeight: "bold" }}>
                x
              </button>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TransactionList;
