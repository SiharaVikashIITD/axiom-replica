// src/app/page.tsx
"use client"; // This is required for interactivity

import { useTokenSocket } from '../hooks/useTokenSocket';
import { TokenRow } from '../components/TokenRow';

export default function Home() {
  const tokens = useTokenSocket(); // Get live data

  return (
    <main className="min-h-screen bg-white p-8 font-sans">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Token Discovery</h1>
          <p className="text-gray-500">Live feed of new token pairs</p>
        </div>

        {/* The Table */}
        <div className="border rounded-xl overflow-hidden shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-semibold">
              <tr>
                <th className="p-4">Token Name</th>
                <th className="p-4 text-right">Price (USD)</th>
                <th className="p-4 text-right">24h Change</th>
                <th className="p-4 text-right">Volume</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {tokens.length === 0 ? (
                // Loading State
                <tr>
                  <td colSpan={4} className="p-8 text-center text-gray-400">
                    Loading live market data...
                  </td>
                </tr>
              ) : (
                // Render Rows
                tokens.map((token) => (
                  <TokenRow key={token.id} token={token} />
                ))
              )}
            </tbody>
          </table>
        </div>
        
      </div>
    </main>
  );
}