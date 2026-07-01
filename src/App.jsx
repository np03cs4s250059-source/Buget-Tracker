import React, { useState, useEffect, useMemo } from 'react';
import BalanceSummary from './components/BalanceSummary';
import TransactionList from './components/TransactionList';
import AddTransactionForm from './components/AddTransactionForm';
import CategoryChart from './components/CategoryChart';

export default function App() {
    // 1. useState for transactions array
    const [transactions, setTransactions] = useState(() => {
        const saved = localStorage.getItem('budget_transactions');
        return saved ? JSON.parse(saved) : [
            { id: 1, desc: 'Monthly Salary', amount: 4500.00, type: 'income', category: 'Salary', date: 'Jul 01, 2026' },
            { id: 2, desc: 'Apartment Rent', amount: 1200.00, type: 'expense', category: 'Housing', date: 'Jul 02, 2026' },
            { id: 3, desc: 'Freelance Project', amount: 700.00, type: 'income', category: 'Freelance', date: 'Jul 05, 2026' },
            { id: 4, desc: 'Groceries', amount: 150.50, type: 'expense', category: 'Food', date: 'Jul 06, 2026' },
            { id: 5, desc: 'Electricity Bill', amount: 95.00, type: 'expense', category: 'Utilities', date: 'Jul 08, 2026' }
        ];
    });

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem('budget_transactions', JSON.stringify(transactions));
    }, [transactions]);

    // 3. Compute totals with useMemo
    const { income, expense, balance } = useMemo(() => {
        const income = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
        const expense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
        return { income, expense, balance: income - expense };
    }, [transactions]);

    // 4. useEffect: update document title with current balance
    useEffect(() => {
        document.title = `Balance: $${balance.toFixed(2)}`;
    }, [balance]);

    // Handlers
    const handleAddTransaction = (newTx) => {
        setTransactions([...transactions, newTx]);
    };

    // 5. Delete transaction from state
    const handleDeleteTransaction = (id) => {
        setTransactions(transactions.filter(t => t.id !== id));
    };

    return (
        <div className="bg-blue-50 bg-[radial-gradient(#bfdbfe_1px,transparent_1px)] [background-size:20px_20px] min-h-screen text-gray-900 font-sans p-4 md:p-8">
            <div className="max-w-6xl mx-auto flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col border-b border-gray-200 pb-6">
                    <h1 className="text-2xl font-semibold text-gray-900">Budget Overview</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage your incomes and expenses.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column: Summary & Forms & Charts */}
                    <div className="flex-1 flex flex-col">
                        <BalanceSummary income={income} expense={expense} balance={balance} />
                        
                        <AddTransactionForm onAdd={handleAddTransaction} />
                        
                        {/* 6. Render bar chart with Recharts */}
                        <CategoryChart transactions={transactions} />
                    </div>

                    {/* Right Column: Transactions */}
                    <div className="flex-1 bg-white border border-gray-200 rounded-lg shadow-sm h-fit max-h-[800px] overflow-hidden flex flex-col">
                        <TransactionList transactions={transactions} onDelete={handleDeleteTransaction} />
                    </div>
                </div>
            </div>
        </div>
    );
}
