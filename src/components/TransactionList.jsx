import React from 'react';
import TransactionItem from './TransactionItem';

export default function TransactionList() {
    // 5 sample transactions for week 1
    const sampleTransactions = [
        { id: 1, desc: 'Monthly Salary', amount: 4500.00, type: 'income', date: 'Jul 01, 2026' },
        { id: 2, desc: 'Apartment Rent', amount: 1200.00, type: 'expense', date: 'Jul 02, 2026' },
        { id: 3, desc: 'Freelance Project', amount: 700.00, type: 'income', date: 'Jul 05, 2026' },
        { id: 4, desc: 'Groceries', amount: 150.50, type: 'expense', date: 'Jul 06, 2026' },
        { id: 5, desc: 'Electricity Bill', amount: 95.00, type: 'expense', date: 'Jul 08, 2026' }
    ];

    return (
        <div className="flex flex-col h-full">
            <h2 className="text-xl font-semibold mb-4 border-b border-white border-opacity-20 pb-2 text-gray-200">
                Recent Transactions
            </h2>
            <div className="flex-1 overflow-y-auto pr-2">
                {sampleTransactions.map(tx => (
                    <TransactionItem key={tx.id} transaction={tx} />
                ))}
            </div>
        </div>
    );
}
