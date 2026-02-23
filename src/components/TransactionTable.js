import { useState } from "react";
import { transactions } from "../data/transactions";
import "./TransactionTable.css";

function TransactionTable() {

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredTransactions = transactions.filter((txn) => {

    const matchesSearch =
      txn.user.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || txn.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="table-container">
      <h3>Recent Transactions</h3>

      <div style={{ marginBottom: "15px" }}>
        <input
          type="text"
          placeholder="Search by user..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{ padding: "8px" }}
        >
          <option value="All">All</option>
          <option value="Success">Success</option>
          <option value="Failed">Failed</option>
          <option value="Pending">Pending</option>
        </select>
      </div>

      <table className="transaction-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>User</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.map((txn) => (
            <tr key={txn.id}>
              <td>{txn.id}</td>
              <td>{txn.user}</td>
              <td>₹{txn.amount}</td>
              <td className={txn.status.toLowerCase()}>
                {txn.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionTable;