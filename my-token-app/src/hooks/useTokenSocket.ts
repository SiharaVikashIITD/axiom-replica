// src/hooks/useTokenSocket.ts
import { useEffect, useState } from 'react';

export interface Token {
  id: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  volume: number;
  marketCap: number;
}

// This hook simulates receiving live data updates
export const useTokenSocket = () => {
  const [tokens, setTokens] = useState<Token[]>([]);

  // 1. Create initial dummy data
  useEffect(() => {
    const initialData = Array.from({ length: 10 }).map((_, i) => ({
      id: `token-${i}`,
      name: `Token ${i + 1}`,
      symbol: `TKN${i}`,
      price: (Math.random() * 100) + 10,
      change24h: (Math.random() * 20) - 10,
      volume: Math.random() * 1000000,
      marketCap: Math.random() * 10000000,
    }));
    setTokens(initialData);
  }, []);

  // 2. Simulate live updates every second
  useEffect(() => {
    const interval = setInterval(() => {
      setTokens((currentTokens) =>
        currentTokens.map((token) => {
          // 30% chance to update price
          if (Math.random() > 0.7) {
            const change = (Math.random() - 0.5) * 2; // Move price up or down
            return {
              ...token,
              price: Math.max(0.01, token.price + change), // Ensure positive price
            };
          }
          return token;
        })
      );
    }, 1000); // Update every 1000ms (1 second)

    return () => clearInterval(interval);
  }, []);

  return tokens;
};