"use client";

import { useState } from "react";

type Expense = {
  id: number;
  title: string;
  amount: number;
};

export default function FinanceTracker() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const handleAddExpense = () => {
    if (!title || !amount) return;

    const newExpense: Expense = {
      id: Date.now(),
      title,
      amount: Number(amount),
    };

    setExpenses([...expenses, newExpense]);
    setTitle("");
    setAmount("");
  };

  const total = expenses.reduce((acc, exp) => acc + exp.amount, 0);

  return (
    <main
      style={{
        fontFamily: "Arial, sans-serif",
        background: "#f8f9fa",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <section
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            fontWeight: "bold",
            color: "#0d6efd",
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          💰 Personal Finance Tracker
        </h1>

        {/* Add Expense Form */}
        <div
          style={{
            display: "flex",
            gap: "10px",
            marginBottom: "20px",
          }}
        >
          <input
            type="text"
            placeholder="Expense Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              flex: 1,
              padding: "12px",
              border: "2px solid #dee2e6",
              borderRadius: "8px",
            }}
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            style={{
              width: "120px",
              padding: "12px",
              border: "2px solid #dee2e6",
              borderRadius: "8px",
            }}
          />
          <button
            onClick={handleAddExpense}
            style={{
              padding: "12px 20px",
              background: "#0d6efd",
              color: "white",
              border: "none",
              borderRadius: "8px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </div>

        {/* Expense List */}
        <ul style={{ listStyle: "none", padding: 0 }}>
          {expenses.map((exp) => (
            <li
              key={exp.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                padding: "12px",
                marginBottom: "10px",
                background: "#e9f5ff",
                borderRadius: "8px",
                border: "2px solid #0d6efd",
              }}
            >
              <span>{exp.title}</span>
              <strong>Rs. {exp.amount}</strong>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            background: "#06d6a0",
            color: "white",
            borderRadius: "8px",
            fontWeight: "bold",
            textAlign: "center",
          }}
        >
          Total Expenses: Rs. {total}
        </div>
      </section>
    </main>
  );
}
