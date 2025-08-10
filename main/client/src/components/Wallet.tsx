import React from 'react';
import { useBalance } from './BalanceContext';

const Wallet: React.FC = () => {
  const { balance } = useBalance();

  return (
    <div className="wallet-container">
      <div className="wallet-content">
        <h2>Wallet Balance: ${balance !== null ? balance.toFixed(2) : 'Loading...'}</h2>
      </div>
    </div>
  );
};

export default Wallet;