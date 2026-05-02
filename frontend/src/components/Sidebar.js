import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const nav = useNavigate();

  return (
    <div className="sidebar">
      <h2>Ano name ng app?</h2>

      <button onClick={()=>nav("/dashboard")}>Dashboard</button>

      <button onClick={()=>{
        localStorage.clear();
        nav("/");
      }}>
        Logout
      </button>
    </div>
  );
}