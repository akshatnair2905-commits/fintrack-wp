import { useEffect, useState } from "react";

function Dashboard({ transactions, goals }) {
    const [income, setIncome] = useState(0);
    const [expense, setExpense] = useState(0);
    const [month, setMonth] = useState(new Date().getMonth());
    const [year, setYear] = useState(new Date().getFullYear());

    useEffect(() => {
        let inc = 0, exp = 0;

        transactions.forEach(t => {
            const d = new Date(t.date);

            if (
                d.getMonth() === Number(month) &&
                d.getFullYear() === Number(year)
            ) {
                if (t.type === "income") inc += t.amount;
                if (t.type === "expense") exp += t.amount;
            }
        });

        setIncome(inc);
        setExpense(exp);
    }, [transactions, month, year]);

    const key = `${year}-${month}`;
    const goal = goals[key] || 0;
    const percent = goal ? ((expense / goal) * 100).toFixed(1) : 0;

    let color = "green";
    let message = "Well within your goal 😊";

    if (percent > 100) {
        color = "red";
        message = "Over budget, need to keep it together 😢";
    } else if (percent >= 95) {
        color = "orange";
        message = "That was close 😟";
    }

    const years = [...new Set(transactions.map(t => new Date(t.date).getFullYear()))];

    return (
        <div>
            <h2>Dashboard</h2>

            <div className="filter-bar">
                <select value={month} onChange={e => setMonth(e.target.value)}>
                    {[...Array(12)].map((_, i) => (
                        <option key={i} value={i}>
                            {new Date(0, i).toLocaleString("default", { month: "long" })}
                        </option>
                    ))}
                </select>

                <select value={year} onChange={e => setYear(e.target.value)}>
                    {years.map((y, i) => (
                        <option key={i} value={y}>{y}</option>
                    ))}
                </select>
            </div>

            <div className="top-summary">
                <div className="balance-box">
                    <h3>Balance</h3>
                    <p>{income - expense}</p>
                </div>

                <div className="income-expense">
                    <div className="mini-box">
                        <h4>Income</h4>
                        <p>{income}</p>
                    </div>
                    <div className="mini-box">
                        <h4>Expense</h4>
                        <p>{expense}</p>
                    </div>
                </div>
            </div>

            <div className="grid">
                <div className="box">
                    <h4>Goal Limit</h4>
                    <p>{goal}</p>
                </div>

                <div className="box">
                    <h4>Status</h4>
                    <p>{percent}%</p>
                </div>
            </div>

            <div style={{ textAlign: "center", marginTop: "20px" }}>
                <p style={{ fontWeight: "bold" }}>{message}</p>

                <div style={{ background: "#ddd", width: "300px", margin: "10px auto", overflow: "hidden" }}>
                    <div
                        style={{
                            width: `${Math.min(percent, 100)}%`,
                            background: color,
                            color: "white"
                        }}
                    >
                        {percent}%
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Dashboard;