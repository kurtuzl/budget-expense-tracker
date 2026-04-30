import { useEffect, useState } from "react";
import api from "../services/api";

export default function ExpenseList() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/expenses", {
        headers: { Authorization: token },
      });

      setExpenses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const removeExpense = async (id) => {
    try {
      const token = localStorage.getItem("token");

      await api.delete(`/expenses/${id}`, {
        headers: { Authorization: token },
      });

      fetchExpenses();
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  return (
    <div>
      <h3>Expense History</h3>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Title</th>
            <th style={styles.th}>Amount</th>
            <th style={styles.th}>Category</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {expenses.map((expense) => (
            <tr key={expense._id}>
              <td style={styles.td}>{expense.title}</td>
              <td style={styles.td}>₱{expense.amount}</td>
              <td style={styles.td}>{expense.category}</td>
              <td style={styles.td}>
                <button
                  onClick={() => removeExpense(expense._id)}
                  style={styles.deleteBtn}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "10px",
  },
  th: {
    background: "#1976d2",
    color: "white",
    padding: "10px",
    textAlign: "left",
  },
  td: {
    padding: "10px",
    borderBottom: "1px solid #ddd",
  },
  deleteBtn: {
    background: "#d32f2f",
    color: "white",
    border: "none",
    padding: "6px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};