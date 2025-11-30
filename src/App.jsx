import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import AddTransaction from "./components/AddTransaction";
import TransactionList from "./components/TransactionList";
import Summary from "./components/Summary";
import PieChart from "./components/PieChart";
import "./styles.css";




function App() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    AOS.init({ once: true, duration: 800 });
  }, []);

  const addTransaction = (transaction) => {
    setTransactions([transaction, ...transactions]);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter((t) => t.id !== id));
  };

  return (
  <div className="container" data-aos="fade-up">
    <h2>Smart Personal Finance Tracker</h2>
    <div className="summary">
      <Summary transactions={transactions} />
    </div>
    <div className="piechart">
      <PieChart transactions={transactions} />
    </div>
    <div className="form">
      <AddTransaction addTransaction={addTransaction} />
    </div>
    <div className="list">
      <TransactionList transactions={transactions} deleteTransaction={deleteTransaction} />
    </div>
  </div>
);

}

export default App;
