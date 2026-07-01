import React from 'react';

export default function TransactionItem({ transaction, onDelete }) {
    const isIncome = transaction.type === 'income';
    const amountClass = isIncome ? 'text-green-600' : 'text-gray-900';
    const sign = isIncome ? '+' : '-';

    const formatMoney = (val) => '$' + parseFloat(val).toFixed(2);

    return (
        <div className="group flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors px-4 -mx-4 rounded-md">
            <div className="flex flex-col">
                <p className="text-sm font-medium text-gray-900">
                    {transaction.desc} 
                    <span className="text-xs font-normal text-gray-500 bg-gray-200 px-1.5 py-0.5 rounded ml-2">
                        {transaction.category}
                    </span>
                </p>
                <p className="text-xs text-gray-500">{transaction.date}</p>
            </div>
            <div className="flex items-center gap-4">
                <span className={`text-sm font-semibold ${amountClass}`}>
                    {sign}{formatMoney(transaction.amount)}
                </span>
                <button 
                    onClick={() => onDelete(transaction.id)}
                    className="text-gray-400 hover:text-red-600 transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100"
                    title="Delete"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                    </svg>
                </button>
            </div>
        </div>
    );
}
