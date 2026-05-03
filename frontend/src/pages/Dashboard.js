import { useEffect, useState } from "react";
import API from "../api";
import Sidebar from "../components/Sidebar";
import Swal from "sweetalert2";

/* CHART */
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

export default function Dashboard(){

  const today = new Date();

  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(
    String(today.getMonth() + 1).padStart(2, "0")
  );

  const [data,setData]=useState({});
  const [budget,setBudget]=useState("");
  const [exp,setExp]=useState({});
  const [editId,setEditId]=useState(null);
  const [editAllowanceId,setEditAllowanceId]=useState(null);

  const selectedDate = `${year}-${month}`;

  const formattedDate = new Date(`${year}-${month}-01`)
    .toLocaleString("default", {
      month: "long",
      year: "numeric"
    });

  const load = async()=>{
    const res = await API.get(`/budget/${selectedDate}`);
    setData(res.data || {});
  };

  useEffect(()=>{ load(); },[month, year]);

  // ================= ALLOWANCE =================

  const handleAllowance = async () => {

  // VALIDATION
  if (!budget || Number(budget) <= 0) {
    return Swal.fire("Invalid Input", "Please enter a valid amount.", "warning");
  }

  // CONFIRMATION
  const result = await Swal.fire({
    title: editAllowanceId ? "Update allowance?" : "Add allowance?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Yes",
    confirmButtonColor: "#3085d6"
  });

  if (!result.isConfirmed) return;

  // PROCESS
  if (editAllowanceId) {
    await API.put(`/budget/allowance/${editAllowanceId}`, {
      month: selectedDate,
      amount: Number(budget)
    });
    setEditAllowanceId(null);
  } else {
    await API.post("/budget", {
      month: selectedDate,
      totalBudget: Number(budget)
    });
  }

  setBudget("");
  load();

  // SUCCESS
  Swal.fire("Success", "Allowance saved successfully.", "success");
};

  const deleteAllowance = async (id) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "This allowance will be deleted.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it"
  });

  if (!result.isConfirmed) return;

  await API.delete(`/budget/allowance/${id}/${selectedDate}`);
  load();

  Swal.fire("Deleted!", "Allowance has been removed.", "success");
};
  const resetAllowance = async () => {
  const result = await Swal.fire({
    title: "Reset all data?",
    text: "This will remove all allowance and cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, reset"
  });

  if (!result.isConfirmed) return;

  await API.post("/budget/reset", { month: selectedDate });
  load();

  Swal.fire("Reset!", "All data has been cleared.", "success");
};

  // ================= EXPENSE =================

  const addExpense = async e => {
  e.preventDefault();

  // VALIDATION
  if (!exp.title || !exp.amount || Number(exp.amount) <= 0) {
    return Swal.fire("Invalid Input", "Please enter valid expense details.", "warning");
  }

  // CONFIRM
  const result = await Swal.fire({
    title: "Add this expense?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Add"
  });

  if (!result.isConfirmed) return;

  await API.post("/budget/expense", {
    month: selectedDate,
    title: exp.title,
    amount: Number(exp.amount),
    category: exp.category
  });

  setExp({});
  load();

  Swal.fire("Added!", "Expense added successfully.", "success");
};

  const updateExpense = async e => {
  e.preventDefault();

  if (!exp.title || !exp.amount || Number(exp.amount) <= 0) {
    return Swal.fire("Invalid Input", "Please enter valid expense details.", "warning");
  }

  const result = await Swal.fire({
    title: "Update this expense?",
    icon: "question",
    showCancelButton: true,
    confirmButtonText: "Update"
  });

  if (!result.isConfirmed) return;

  await API.put(`/budget/expense/${editId}`, {
    month: selectedDate,
    title: exp.title,
    amount: Number(exp.amount),
    category: exp.category
  });

  setEditId(null);
  setExp({});
  load();

  Swal.fire("Updated!", "Expense updated successfully.", "success");
};

  const del = async (id) => {
  const result = await Swal.fire({
    title: "Delete expense?",
    text: "This action cannot be undone.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    confirmButtonText: "Delete"
  });

  if (!result.isConfirmed) return;

  await API.delete(`/budget/expense/${id}/${selectedDate}`);
  load();

  Swal.fire("Deleted!", "Expense removed successfully.", "success");
};

  // ================= CHART =================

  const categoryTotals = {};
  data.expenses?.forEach(e=>{
    const cat = e.category || "Other";
    categoryTotals[cat] = (categoryTotals[cat] || 0) + e.amount;
  });

  const chartData = {
    labels: Object.keys(categoryTotals),
    datasets: [{
      label: "Expenses by Category",
      data: Object.values(categoryTotals),
      backgroundColor: [
        "#3b82f6",
        "#22c55e",
        "#f59e0b",
        "#ef4444",
        "#8b5cf6",
        "#14b8a6"
      ],
      borderRadius: 6
    }]
  };

  return(
    <div className="app">

      <Sidebar/>

      <div className="main">

        <div className="header">
          <h2>Budget Tracker</h2>
          <span className="date">{formattedDate}</span>
        </div>

        <div className="card selector">

  <div>
    <label>Month</label>
    <select
      value={month}
      onChange={(e)=>setMonth(e.target.value)}
    >
      {["01","02","03","04","05","06","07","08","09","10","11","12"].map(m=>(
        <option key={m} value={m}>
          {new Date(0, m-1).toLocaleString("default",{month:"long"})}
        </option>
      ))}
    </select>
  </div>

  <div>
    <label>Year</label>
    <select
      value={year}
      onChange={(e)=>setYear(Number(e.target.value))}
    >
      {Array.from({ length: 10 }, (_, i) => {
        const y = new Date().getFullYear() - 0 + i;
        return <option key={y} value={y}>{y}</option>;
        })}
    </select>
  </div>

</div>

        {/* SUMMARY */}
        <div className="grid">
          <div className="card">
            <h4>Budget</h4>
            <p>{data.totalBudget || 0}</p>
          </div>

          <div className="card">
            <h4>Expenses</h4>
            <p>{data.totalExpenses || 0}</p>
          </div>

          <div className="card">
            <h4>Remaining</h4>
            <p>{(data.totalBudget||0)-(data.totalExpenses||0)}</p>
          </div>
        </div>

        <div className="grid">

          {/* ALLOWANCE */}
          <div className="card">
            <h4>Allowance</h4>

            <input
              placeholder="Enter amount"
              value={budget}
              onChange={e=>setBudget(e.target.value)}
            />

            <div className="btn-group">
              <button className="primary" onClick={handleAllowance}>
                {editAllowanceId ? "Update" : "Add"}
              </button>

              <button className="reset" onClick={resetAllowance}>
                Reset
              </button>
            </div>

            <div className="list">
              {data.allowances?.length > 0 ? (
                data.allowances.map(a=>(
                  <div key={a._id} className="list-item">
                    <strong>₱ {a.amount}</strong>

                    <div className="actions">
                      <button className="edit"
                        onClick={()=>{
                          setBudget(a.amount);
                          setEditAllowanceId(a._id);
                        }}>
                        Edit
                      </button>

                      <button className="danger"
                        onClick={()=>deleteAllowance(a._id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="empty">No allowance entries</p>
              )}
            </div>
          </div>

          {/* EXPENSE */}
          <div className="card">
            <h4>{editId ? "Edit Expense" : "Add Expense"}</h4>

            <form onSubmit={editId ? updateExpense : addExpense} className="form">
              <input
                placeholder="Title"
                value={exp.title||""}
                onChange={e=>setExp({...exp,title:e.target.value})}
              />

              <input
                placeholder="Amount"
                value={exp.amount||""}
                onChange={e=>setExp({...exp,amount:e.target.value})}
              />

              <select
                value={exp.category||""}
                onChange={e=>setExp({...exp,category:e.target.value})}
              >
                <option value="">Select Category</option>
                <option>Food</option>
                <option>Bills</option>
                <option>Transport</option>
                <option>Shopping</option>
                <option>Other</option>
              </select>

              <button className="primary">
                {editId ? "Update Expense" : "Add Expense"}
              </button>
            </form>
          </div>

        </div>

        {/* TABLE */}
        <div className="card">
          <h4>Expenses</h4>
          <table>
            <thead>
              <tr>
                <th>Title</th>
                <th>Amount</th>
                <th>Category</th>
                <th></th>
              </tr>
            </thead>

            <tbody>
              {data.expenses?.map(e=>(
                <tr key={e._id}>
                  <td>{e.title}</td>
                  <td>{e.amount}</td>
                  <td>{e.category || "—"}</td>
                  <td>
                    <button className="edit"
                      onClick={()=>{ setExp(e); setEditId(e._id); }}>
                      Edit
                    </button>

                    <button className="danger"
                      onClick={()=>del(e._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* CHART */}
        <div className="card">
          {Object.keys(categoryTotals).length > 0 && (
            <Bar data={chartData}/>
          )}
        </div>

      </div>
    </div>
  );
}