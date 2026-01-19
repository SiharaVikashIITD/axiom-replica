// src/components/TokenRow.tsx
import React, { useEffect, useState } from 'react';
import { Token } from '../hooks/useTokenSocket';

export const TokenRow = ({ token }: { token: Token }) => {
  const [flash, setFlash] = useState('');
  const [prevPrice, setPrevPrice] = useState(token.price);

  // Detect price changes to trigger flash color
  useEffect(() => {
    if (token.price > prevPrice) {
      setFlash('bg-green-100 text-green-700'); // Green flash
    } else if (token.price < prevPrice) {
      setFlash('bg-red-100 text-red-700'); // Red flash
    }
    
    // Reset flash after 500ms
    const timer = setTimeout(() => setFlash(''), 500);
    setPrevPrice(token.price);
    return () => clearTimeout(timer);
  }, [token.price]);

  return (
    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
      <td className="p-4 flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-600 text-xs font-bold">
          {token.symbol[0]}
        </div>
        <div>
          <div className="font-bold text-gray-900">{token.name}</div>
          <div className="text-xs text-gray-400">{token.symbol}</div>
        </div>
      </td>
      
      {/* Price Cell with Flash Effect */}
      <td className={`p-4 text-right font-mono transition-colors duration-300 ${flash}`}>
        ${token.price.toFixed(2)}
      </td>

      <td className={`p-4 text-right ${token.change24h >= 0 ? 'text-green-500' : 'text-red-500'}`}>
        {token.change24h > 0 ? '+' : ''}{token.change24h.toFixed(2)}%
      </td>
      <td className="p-4 text-right text-gray-600">${(token.volume / 1000).toFixed(0)}k</td>
    </tr>
  );
};