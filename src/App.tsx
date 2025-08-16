import { useState, useEffect } from 'react';
import { AuthKitProvider as FarcasterAuthProvider, default as FarcasterAuth } from './components/FarcasterAuth';
import SocialGraph from './components/SocialGraph';
import MonadTransactionMonitor from './components/MonadTransactionMonitor';
import type { WalletAddress } from './types';

function App() {
  const [user, setUser] = useState<{
    fid: number;
    username: string;
    displayName?: string;
    pfp?: string;
  } | null>(null);
  
  const [wallets, setWallets] = useState<WalletAddress[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);

  const handleAuthSuccess = (userData: {
    fid: number;
    username: string;
    displayName?: string;
    pfp?: string;
  }) => {
    setUser(userData);
  };

  const handleWalletsLoaded = (loadedWallets: WalletAddress[]) => {
    setWallets(loadedWallets);
    setIsMonitoring(true);
  };

  return (
    <FarcasterAuthProvider>
      <div className="min-h-screen bg-gray-100 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <header className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Monad 交易监控</h1>
            <p className="text-gray-600">监控你的 Farcaster 社交关系网中的钱包在 Monad 上的交易</p>
          </header>
          
          <div className="space-y-6">
            <FarcasterAuth onAuthSuccess={handleAuthSuccess} />
            
            {user && (
              <SocialGraph 
                fid={user.fid} 
                onWalletsLoaded={handleWalletsLoaded} 
              />
            )}
            
            <MonadTransactionMonitor 
              wallets={wallets} 
              isActive={isMonitoring} 
            />
          </div>
          
          <footer className="mt-12 text-center text-sm text-gray-500">
            <p>Farcaster 小程序 - Monad 交易监控</p>
            <p className="mt-1">当你的社交关系网中的钱包在 Monad 上进行交易时，你将收到提醒</p>
          </footer>
        </div>
      </div>
    </FarcasterAuthProvider>
  );
}

export default App
