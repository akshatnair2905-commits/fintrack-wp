import { useState } from "react";

function AddTransaction({ addTransaction }) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("expense");
    const [date, setDate] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const t = {
            title,
            amount: Number(amount),
            type,
            date
        };

        addTransaction(t);

        setTitle("");
        setAmount("");
        setType("expense");
        setDate("");
    };

    return (
        <div>
            <h2>Add Transaction</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
                <input placeholder="Amount" value={amount} onChange={e => setAmount(e.target.value)} />

                <select value={type} onChange={e => setType(e.target.value)}>
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                </select>

                <input type="date" value={date} onChange={e => setDate(e.target.value)} />

                <button type="submit">Add</button>
            </form>
        </div>
    );
}

export default AddTransaction;