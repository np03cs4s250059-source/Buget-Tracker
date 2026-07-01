import React from 'react';

export default function TransactionItem({ transaction }) {
    const isIncome = transaction.type === 'income';
    const amountClass = isIncome ? 'text-green-400' : 'text-red-400';
    const indicatorClass = isIncome ? 'bg-green-500' : 'bg-red-500';
    const sign = isIncome ? '+' : '-';

    const formatMoney = (val) => '$' + parseFloat(val).toFixed(2);

    return (
        <div className="group flex justify-between items-center bg-white bg-opacity-5 p-4 rounded-xl border border-white border-opacity-5 hover:bg-opacity-10 transition-all transform hover:scale-[1.01] mb-3 shadow-md">
            <div className="flex items-center gap-4">
                <div className={`w-3 h-3 rounded-full ${indicatorClass} shadow-[0_0_8px_currentColor]`}></div>
                <div>
                    <p className="font-medium text-gray-100">{transaction.desc}</p>
                    <p className="text-xs text-gray-400">{transaction.date}</p>
                </div>
            </div>
            <div className="flex items-center gap-4">
                <span className={`font-bold ${amountClass} tracking-wide`}>
                    {sign}{formatMoney(transaction.amount)}
                </span>
            </div>
        </div>
    );
}
