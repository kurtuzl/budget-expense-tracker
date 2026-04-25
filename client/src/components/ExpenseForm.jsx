import { useState } from "react";
import api from "../services/api";

export default function ExpenseForm() {
  const [data, setData] = useState({
    title: "",
    amount: "",
    category: "Food",
  });

  const submit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    await api.post("/expenses", data, {
      headers: { Authorization: token },
    });

    alert("Added!");
  };

  return (
    <form onSubmit={submit} style={styles.form}>
      <h2>Add Expense</h2>

      <input
        placeholder="Title"
        value={data.title}
        onChange={(e) => setData({ ...data, title: e.target.value })}
        style={styles.input}
      />

      <input
        type="number"
        placeholder="Amount"
        value={data.amount}
        onChange={(e) => setData({ ...data, amount: e.target.value })}
        style={styles.input}
      />

      {/* ✅ CATEGORY DROPDOWN */}
      <select
        value={data.category}
        onChange={(e) => setData({ ...data, category: e.target.value })}
        style={styles.input}
      >
        <option>Food</option>
        <option>Transport</option>
        <option>School</option>
        <option>Bills</option>
        <option>Others</option>
      </select>

      <button type="submit" style={styles.button}>
        Add Expense
      </button>
    </form>
  );
}

const styles = {
  form: {
    maxWidth: "400px",
    margin: "40px auto",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    padding: "20px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    background: "#f9f9f9",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
  },
  button: {
    padding: "10px",
    background: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
};