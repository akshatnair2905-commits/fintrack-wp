import { useState } from "react";

function Settings({ goals, setGoals, setTransactions }) {
    const [value, setValue] = useState("");
    const [goalMonth, setGoalMonth] = useState(new Date().getMonth());
    const [goalYear, setGoalYear] = useState(new Date().getFullYear());

    const handleGoal = (e) => {
        e.preventDefault();
        const key = `${goalYear}-${goalMonth}`;
        setGoals({ ...goals, [key]: Number(value) });
        setValue("");
    };

    const handleCSV = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onload = (event) => {
            const text = event.target.result;
            const rows = text.split("\n").slice(1);

            const data = rows.map(r => {
                const [title, amount, type, date] = r.split(",");
                return { title, amount: Number(amount), type, date };
            }).filter(t => t.title);

            setTransactions(data);
        };

        reader.readAsText(file);
    };

    const resetAll = () => {
        setGoals({});
        setTransactions([]);
        localStorage.removeItem("goals");
        localStorage.removeItem("transactions");
    };

    const years = [2024, 2025, 2026, 2027];

    return (
        <div>
            <h2>Settings</h2>

            <form onSubmit={handleGoal}>
                <select value={goalMonth} onChange={e => setGoalMonth(e.target.value)}>
                    {[...Array(12)].map((_, i) => (
                        <option key={i} value={i}>
                            {new Date(0, i).toLocaleString("default", { month: "long" })}
                        </option>
                    ))}
                </select>

                <select value={goalYear} onChange={e => setGoalYear(e.target.value)}>
                    {years.map((y, i) => (
                        <option key={i} value={y}>{y}</option>
                    ))}
                </select>

                <input
                    placeholder="Set Monthly Goal"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                <button type="submit">Set Goal</button>
            </form>

            <h3 className="settings-section">Upload CSV</h3>
            <input type="file" accept=".csv" onChange={handleCSV} />


            <button className="secondary" style={{ marginTop: "20px" }} onClick={resetAll}>
                Reset All
            </button>
        </div>
    );
}

export default Settings;