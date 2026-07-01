import React from 'react';
import TransactionItem from './TransactionItem';

export default function TransactionList({ transactions, onDelete }) {
    return (
        <div className="flex flex-col h-full p-6">
            <h2 className="text-lg font-medium text-gray-900 mb-4 border-b border-gray-200 pb-3">
                Recent Transactions
            </h2>
            <div className="flex-1 overflow-y-auto">
                {transactions.length === 0 ? (
                    <div className="text-center text-gray-500 mt-8">
                        No transactions yet. Add one!
                    </div>
                ) : (
                    transactions.map(tx => (
                        <TransactionItem key={tx.id} transaction={tx} onDelete={onDelete} />
                    ))
                )}
            </div>
        </div>
    );
}
