import React from 'react';
import BalanceSummary from './components/BalanceSummary';
import TransactionList from './components/TransactionList';

export default function App() {
    return (
        <div className="bg-slate-50 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:20px_20px] min-h-screen text-gray-900 font-sans p-4 md:p-8">
            <div className="max-w-5xl mx-auto flex flex-col gap-8">
                {/* Header */}
                <div className="flex flex-col border-b border-gray-200 pb-6">
                    <h1 className="text-2xl font-semibold text-gray-900">Budget Overview</h1>
                    <p className="text-sm text-gray-500 mt-1">Manage your incomes and expenses.</p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Left Column: Summary */}
                    <div className="flex-1">
                        <BalanceSummary />
                    </div>

                    {/* Right Column: Transactions */}
                    <div className="flex-1 bg-white border border-gray-200 rounded-lg shadow-sm">
                        <TransactionList />
                    </div>
                </div>
            </div>
        </div>
    );
}
