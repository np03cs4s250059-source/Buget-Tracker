import React from 'react';

export default function BalanceSummary() {
    // Hardcoded for week 1
    const income = 5200.00;
    const expense = 1850.50;
    const balance = income - expense;

    const formatMoney = (val) => '$' + parseFloat(val).toFixed(2);

    return (
        <div className="flex flex-col gap-4">
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col items-start">
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Current Balance</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{formatMoney(balance)}</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex flex-col">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Income</p>
                    <p className="text-xl font-semibold text-green-600 mt-1">{formatMoney(income)}</p>
                </div>
                <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm flex flex-col">
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">Total Expense</p>
                    <p className="text-xl font-semibold text-red-600 mt-1">{formatMoney(expense)}</p>
                </div>
            </div>
        </div>
    );
}
