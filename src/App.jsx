import React from 'react';
import BalanceSummary from './components/BalanceSummary';
import TransactionList from './components/TransactionList';

export default function App() {
    return (
        <div className="bg-gradient-to-br from-indigo-900 via-purple-900 to-black min-h-screen text-white antialiased flex flex-col justify-center items-center p-4 relative overflow-hidden">
            {/* Decorative Glows */}
            <div className="absolute -top-40 -left-40 w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 pointer-events-none"></div>
            <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[100px] opacity-30 pointer-events-none"></div>

            <div className="glass-panel w-full max-w-4xl p-8 flex flex-col md:flex-row gap-12 relative z-10">
                {/* Left Column: Summary */}
                <div className="flex-1 flex flex-col gap-6">
                    <div>
                        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 to-purple-400">Budget Tracker</h1>
                        <p className="text-sm text-gray-300 mt-1">Manage your expenses beautifully.</p>
                    </div>
                    <BalanceSummary />
                </div>

                {/* Right Column: Transactions */}
                <div className="flex-1">
                    <TransactionList />
                </div>
            </div>
        </div>
    );
}
