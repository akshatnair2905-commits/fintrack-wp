import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import "chart.js/auto";

function Reports({ transactions }) {
    const [mode, setMode] = useState("year");
    const [type, setType] = useState("expense");
    const [chartData, setChartData] = useState({ labels: [], values: [] });

    useEffect(() => {
        let labels = [];
        let values = [];

        if (mode === "year") {
            const yearly = {};

            transactions.forEach(t => {
                if (t.type === type) {
                    const y = new Date(t.date).getFullYear();
                    if (!yearly[y]) yearly[y] = 0;
                    yearly[y] += t.amount;
                }
            });

            const sorted = Object.keys(yearly).sort((a, b) => b - a).slice(0, 5).reverse();
            labels = sorted;
            values = sorted.map(y => yearly[y]);
        }

        if (mode === "month") {
            const monthly = {};

            transactions.forEach(t => {
                if (t.type === type) {
                    const d = new Date(t.date);
                    const key = `${d.getFullYear()}-${d.getMonth()}`;
                    if (!monthly[key]) monthly[key] = 0;
                    monthly[key] += t.amount;
                }
            });

            const sorted = Object.keys(monthly)
                .sort((a, b) => {
                    const [y1, m1] = a.split("-").map(Number);
                    const [y2, m2] = b.split("-").map(Number);
                    return y2 === y1 ? m2 - m1 : y2 - y1;
                })
                .slice(0, 5)
                .reverse();

            labels = sorted.map(k => {
                const [y, m] = k.split("-");
                return new Date(y, m).toLocaleString("default", { month: "short", year: "numeric" });
            });
            values = sorted.map(k => monthly[k]);
        }

        if (mode === "week") {
            const weekly = {};

            transactions.forEach(t => {
                if (t.type === type) {
                    const d = new Date(t.date);
                    const start = new Date(d.setDate(d.getDate() - d.getDay()));
                    const key = start.toISOString().slice(0, 10);
                    if (!weekly[key]) weekly[key] = 0;
                    weekly[key] += t.amount;
                }
            });

            const sorted = Object.keys(weekly)
                .sort((a, b) => new Date(b) - new Date(a))
                .slice(0, 5)
                .reverse();

            labels = sorted.map(d => `Week of ${d}`);
            values = sorted.map(k => weekly[k]);
        }

        setChartData({ labels, values });
    }, [transactions, mode, type]);

    const color = type === "income" ? "rgba(52, 211, 153, 0.8)" : "rgba(248, 113, 113, 0.8)";
    const borderColor = type === "income" ? "rgba(52, 211, 153, 1)" : "rgba(248, 113, 113, 1)";

    const data = {
        labels: chartData.labels,
        datasets: [
            {
                label: type === "income" ? "Income" : "Expenses",
                data: chartData.values,
                backgroundColor: color,
                borderColor: borderColor,
                borderWidth: 1,
                borderRadius: 6,
            }
        ]
    };

    const options = {
        plugins: {
            legend: {
                labels: {
                    color: "#94a3b8"
                }
            }
        },
        scales: {
            x: {
                ticks: { color: "#94a3b8" },
                grid: { color: "rgba(255,255,255,0.05)" }
            },
            y: {
                ticks: { color: "#94a3b8" },
                grid: { color: "rgba(255,255,255,0.05)" }
            }
        }
    };

    return (
        <div>
            <h2>Reports</h2>

            <div className="filter-bar">
                <select value={type} onChange={e => setType(e.target.value)}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>

                <select value={mode} onChange={e => setMode(e.target.value)}>
                    <option value="year">Last 5 Years</option>
                    <option value="month">Last 5 Months</option>
                    <option value="week">Last 5 Weeks</option>
                </select>
            </div>

            <div className="chart-container">
                <Bar data={data} options={options} />
            </div>
        </div>
    );
}

export default Reports;