import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState, useEffect } from "react";

import Dashboard from "./pages/Dashboard";
import AddTransaction from "./pages/AddTransaction";
import TransactionHistory from "./pages/TransactionHistory";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import "./App.css";

function App() {
  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState({});

  useEffect(() => {
    const savedTransactions = JSON.parse(localStorage.getItem("transactions"));
    const savedGoals = JSON.parse(localStorage.getItem("goals"));

    if (savedTransactions) setTransactions(savedTransactions);
    if (savedGoals) setGoals(savedGoals);
  }, []);

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("goals", JSON.stringify(goals));
  }, [goals]);

  const addTransaction = (t) => {
    setTransactions([...transactions, t]);
  };

  const deleteTransaction = (index) => {
    const updated = [...transactions];
    updated.splice(index, 1);
    setTransactions(updated);
  };

  return (
    <Router>
      <nav>
        <Link to="/">Dashboard</Link>
        <Link to="/add">Add</Link>
        <Link to="/history">History</Link>
        <Link to="/reports">Reports</Link>
        <Link to="/settings">Settings</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard transactions={transactions} goals={goals} />} />
        <Route path="/add" element={<AddTransaction addTransaction={addTransaction} />} />
        <Route path="/history" element={<TransactionHistory transactions={transactions} deleteTransaction={deleteTransaction} />} />
        <Route path="/reports" element={<Reports transactions={transactions} />} />
        <Route
          path="/settings"
          element={
            <Settings
              goals={goals}
              setGoals={setGoals}
              setTransactions={setTransactions}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;