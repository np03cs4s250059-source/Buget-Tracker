import React, { useState } from 'react';

export default function AddTransactionForm({ onAdd }) {
    const [desc, setDesc] = useState('');
    const [amount, setAmount] = useState('');
    const [type, setType] = useState('expense');
    const [category, setCategory] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        const numAmount = parseFloat(amount);
        if (!desc.trim() || isNaN(numAmount) || numAmount <= 0 || !category.trim()) return;

        const newTx = {
            id: Date.now(),
            desc: desc.trim(),
            amount: numAmount,
            type,
            category: category.trim(),
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })
        };

        onAdd(newTx);
        
        // Reset form
        setDesc('');
        setAmount('');
        setCategory('');
        setType('expense');
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col gap-4 mt-8">
            <h2 className="text-lg font-medium text-gray-900 border-b border-gray-200 pb-2">Add New Transaction</h2>
            
            <div className="flex gap-4">
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                    <select 
                        value={type} 
                        onChange={(e) => setType(e.target.value)}
                        className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                </div>
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                    <input 
                        type="number" 
                        step="0.01" 
                        min="0.01" 
                        value={amount} 
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>
            </div>

            <div className="flex gap-4">
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                    <input 
                        type="text" 
                        value={desc} 
                        onChange={(e) => setDesc(e.target.value)}
                        placeholder="e.g. Salary, Groceries"
                        className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>
                <div className="flex-1">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                    <input 
                        type="text" 
                        value={category} 
                        onChange={(e) => setCategory(e.target.value)}
                        placeholder="e.g. Food, Utilities"
                        className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500"
                    />
                </div>
            </div>

            <button type="submit" className="mt-2 w-full bg-gray-900 text-white font-medium py-2 rounded-md hover:bg-gray-800 transition-colors">
                Add Transaction
            </button>
        </form>
    );
}
