import { useState } from "react";
import Login from "./components/Login";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem("token"));

  const logout = () => {
    localStorage.removeItem("token");
    setLoggedIn(false);
  };

  // Show login first
  if (!loggedIn) {
    return <Login setLoggedIn={setLoggedIn} />;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Budget Tracker System</h1>

      <div style={styles.main}>
        {/* LEFT SIDE */}
        <div style={styles.left}>
          {/* Add Budget */}
          <div style={styles.card}>
            <h3>Add Budget</h3>
            <input placeholder="Enter Budget" style={styles.input} />
            <button style={styles.blueBtn}>Add Budget</button>
          </div>

          {/* Add Expense */}
          <ExpenseForm />

          {/* Logout */}
          <button onClick={logout} style={styles.redBtn}>
            Logout
          </button>
        </div>

        {/* RIGHT SIDE */}
        <div style={styles.right}>
          {/* Summary */}
          <div style={styles.summary}>
            <div><strong>Total Budget:</strong></div>
            <div><strong>Total Expenses:</strong></div>
            <div><strong>Budget Left:</strong></div>
          </div>

          {/* Expense Table */}
          <ExpenseList />
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#a9c3db",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    marginBottom: "20px",
  },
  main: {
    display: "flex",
    gap: "20px",
  },
  left: {
    width: "30%",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  right: {
    width: "70%",
    background: "#fff",
    padding: "20px",
    borderRadius: "10px",
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    fontSize: "14px",
  },
  blueBtn: {
    width: "100%",
    padding: "10px",
    background: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  redBtn: {
    width: "100%",
    padding: "10px",
    background: "#d32f2f",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  summary: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
    background: "#e3f2fd",
    padding: "15px",
    borderRadius: "8px",
  },
};

export default App;

/*function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <h1 style={{ marginTop: "20px" }}>💰 Student Expense Tracker</h1>
      <ExpenseForm />
    </div>
  );
}

export default App;*/