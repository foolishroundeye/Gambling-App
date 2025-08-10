import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { auth } from '../firebase'; // Assuming you have a firebase.ts exporting auth
import { onAuthStateChanged } from 'firebase/auth';

interface BalanceContextType {
  balance: number | null;
  fetchBalance: () => Promise<void>;
  updateBalance: (change: number) => Promise<void>;
}

const BalanceContext = createContext<BalanceContextType | undefined>(undefined);

export const BalanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [balance, setBalance] = useState<number | null>(null);
  const [user, setUser] = useState(auth.currentUser);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });
    return () => unsubscribe();
  }, []);

  const getAuthToken = useCallback(async () => {
    if (!user) return null;
    return await user.getIdToken();
  }, [user]);

  const fetchBalance = useCallback(async () => {
    const token = await getAuthToken();
    if (!token) return;

    try {
      const response = await fetch('http://localhost:3000/api/balance', {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (response.ok) {
        const data = await response.json();
        setBalance(data.balance);
      } else {
        console.error('Failed to fetch balance');
      }
    } catch (error) {
      console.error('Error fetching balance:', error);
    }
  }, [getAuthToken]);

  const updateBalance = useCallback(async (change: number) => {
    const token = await getAuthToken();
    if (!token) return;

    try {
      const response = await fetch('http://localhost:3000/api/balance', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ change })
      });

      if (response.ok) {
        // After updating, fetch the new balance to ensure consistency
        fetchBalance();
      } else {
        console.error('Failed to update balance');
      }
    } catch (error) {
      console.error('Error updating balance:', error);
    }
  }, [getAuthToken, fetchBalance]);

  useEffect(() => {
    if (user) {
      fetchBalance();
    } else {
      setBalance(null);
    }
  }, [user, fetchBalance]);

  return (
    <BalanceContext.Provider value={{ balance, fetchBalance, updateBalance }}>
      {children}
    </BalanceContext.Provider>
  );
};

export const useBalance = () => {
  const context = useContext(BalanceContext);
  if (context === undefined) {
    throw new Error('useBalance must be used within a BalanceProvider');
  }
  return context;
};
