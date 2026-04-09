import { useState } from "react";

function TransactionHistory({ transactions, deleteTransaction }) {
    const [year, setYear] = useState("all");
    const [month, setMonth] = useState("all");

    const years = [...new Set(transactions.map(t => new Date(t.date).getFullYear()))];

    const filtered = transactions.filter((t) => {
        const d = new Date(t.date);
        const y = d.getFullYear();
        const m = d.getMonth();

        if (year !== "all" && y !== Number(year)) return false;
        if (month !== "all" && m !== Number(month)) return false;
        return true;
    });

    return (
        <div>
            <h2>Transaction History</h2>

            <div className="filter-bar">
                <select value={year} onChange={e => setYear(e.target.value)}>
                    <option value="all">All Years</option>
                    {years.map((y, i) => (
                        <option key={i} value={y}>{y}</option>
                    ))}
                </select>

                <select value={month} onChange={e => setMonth(e.target.value)}>
                    <option value="all">All Months</option>
                    {[...Array(12)].map((_, i) => (
                        <option key={i} value={i}>
                            {new Date(0, i).toLocaleString("default", { month: "long" })}
                        </option>
                    ))}
                </select>
            </div>

            {filtered.map((t, i) => (
                <div key={i} className={`transaction-item ${t.type}`}>
                    <p>
                        {t.title} - {t.amount} ({t.type}) - {t.date}
                    </p>
                    <button
                        className="secondary"
                        onClick={() => deleteTransaction(i)}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </div>
    );
}

export default TransactionHistory;