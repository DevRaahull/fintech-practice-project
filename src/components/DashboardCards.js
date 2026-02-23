import React from "react";
import { transactions } from "../data/transactions";
import "./DashboardCards.css";

function DashboardCards() {
  const successTransactions = transactions.filter(txn => txn.status === "Success");
  const totalRevenue = successTransactions.reduce((sum, txn) => sum + txn.amount, 0);
  const successCount = successTransactions.length;
  const failedCount = transactions.filter(txn => txn.status === "Failed").length;
  const pendingCount = transactions.filter(txn => txn.status === "Pending").length;

  return (
    <div className="cards-container">
      <div className="card">
        <h4>Total Revenue</h4>
        <p>₹{totalRevenue}</p>
      </div>
      <div className="card">
        <h4>Successful Transactions</h4>
        <p>{successCount}</p>
      </div>
      <div className="card">
        <h4>Failed Transactions</h4>
        <p>{failedCount}</p>
      </div>
      <div className="card">
        <h4>Pending Transactions</h4>
        <p>{pendingCount}</p>
      </div>
    </div>
  );
}

export default DashboardCards;