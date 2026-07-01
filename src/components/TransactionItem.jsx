import React from 'react';

export default function TransactionItem({ transaction }) {
    const isIncome = transaction.type === 'income';
    const amountClass = isIncome ? 'text-green-600' : 'text-gray-900';
    const sign = isIncome ? '+' : '-';

    const formatMoney = (val) => '$' + parseFloat(val).toFixed(2);

    return (
        <div className="flex justify-between items-center py-3 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors px-4 -mx-4 rounded-md">
            <div className="flex flex-col">
                <p className="text-sm font-medium text-gray-900">{transaction.desc}</p>
                <p className="text-xs text-gray-500">{transaction.date}</p>
            </div>
            <div className="text-right">
                <span className={`text-sm font-semibold ${amountClass}`}>
                    {sign}{formatMoney(transaction.amount)}
                </span>
            </div>
        </div>
    );
}
