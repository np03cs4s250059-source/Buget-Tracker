import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function CategoryChart({ transactions }) {
    const data = useMemo(() => {
        const expenses = transactions.filter(t => t.type === 'expense');
        const categoryMap = {};

        expenses.forEach(tx => {
            const cat = tx.category || 'Uncategorized';
            if (!categoryMap[cat]) {
                categoryMap[cat] = 0;
            }
            categoryMap[cat] += tx.amount;
        });

        return Object.keys(categoryMap).map(cat => ({
            name: cat,
            amount: categoryMap[cat]
        })).sort((a, b) => b.amount - a.amount);
    }, [transactions]);

    if (data.length === 0) {
        return (
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mt-8 flex flex-col items-center justify-center h-64 text-gray-400">
                <p>No expenses to display in chart.</p>
            </div>
        );
    }

    return (
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm mt-8">
            <h2 className="text-lg font-medium text-gray-900 mb-4 border-b border-gray-200 pb-2">Expense by Category</h2>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#6b7280' }} tickFormatter={(val) => `$${val}`} />
                        <Tooltip 
                            cursor={{ fill: '#f3f4f6' }} 
                            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            formatter={(value) => [`$${value.toFixed(2)}`, 'Spend']}
                        />
                        <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
