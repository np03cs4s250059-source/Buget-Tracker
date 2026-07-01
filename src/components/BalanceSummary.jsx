import React from 'react';

export default function BalanceSummary() {
    // Hardcoded for week 1
    const income = 5200.00;
    const expense = 1850.50;
    const balance = income - expense;

    const formatMoney = (val) => '$' + parseFloat(val).toFixed(2);

    return (
        <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white bg-opacity-10 p-4 rounded-xl border border-white border-opacity-10 shadow-lg">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Total Income</p>
                <p className="text-2xl font-semibold text-green-400">{formatMoney(income)}</p>
            </div>
            <div className="bg-white bg-opacity-10 p-4 rounded-xl border border-white border-opacity-10 shadow-lg">
                <p className="text-xs text-gray-400 uppercase tracking-wider">Total Expense</p>
                <p className="text-2xl font-semibold text-red-400">{formatMoney(expense)}</p>
            </div>
            <div className="col-span-2 bg-gradient-to-r from-purple-800 to-indigo-800 p-6 rounded-xl shadow-xl border border-white border-opacity-20 flex flex-col items-center justify-center">
                <p className="text-sm text-gray-300 uppercase tracking-wider">Current Balance</p>
                <p className="text-4xl font-bold text-white mt-1">{formatMoney(balance)}</p>
            </div>
        </div>
    );
}
