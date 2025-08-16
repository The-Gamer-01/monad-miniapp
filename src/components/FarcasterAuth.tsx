import { useState, useEffect, createContext, useContext } from 'react';
import type { ReactNode } from 'react';

// 模拟Farcaster Auth Kit，因为实际的@farcaster/auth-kit模块尚未安装
interface UserData {
  fid: number;
  username: string;
  displayName?: string;
  pfp?: string;
}

interface ConnectHook {
  connect: () => Promise<void>;
  disconnect: () => void;
  connected: boolean;
  userData: UserData | null;
}

const useConnect = (): ConnectHook => {
  const [connected, setConnected] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);

  const connect = async () => {
    // 模拟连接过程
    setTimeout(() => {
      setConnected(true);
      setUserData({
        fid: 12345,
        username: 'monad_user',
        displayName: 'Monad User',
        pfp: 'https://i.pravatar.cc/150?u=monad_user'
      });
    }, 1000);
  };

  const disconnect = () => {
    setConnected(false);
    setUserData(null);
  };

  return { connect, disconnect, connected, userData };
};

interface AuthContextType {
  children: ReactNode;
  config?: {
    domain: string;
    siweUri: string;
    rpcUrl: string;
  };
}

export const AuthKitProvider = ({ children, config }: AuthContextType) => {
  // 在实际应用中，这里会使用config配置AuthKit
  // 但在我们的模拟实现中，我们只是简单地渲染children
  return <>{children}</>;
};

interface FarcasterAuthProps {
  onAuthSuccess: (userData: {
    fid: number;
    username: string;
    displayName?: string;
    pfp?: string;
  }) => void;
}

const FarcasterAuth = ({ onAuthSuccess }: FarcasterAuthProps) => {
  const [isConnecting, setIsConnecting] = useState(false);
  const { connect, disconnect, connected, userData } = useConnect();

  useEffect(() => {
    if (connected && userData) {
      onAuthSuccess({
        fid: userData.fid,
        username: userData.username,
        displayName: userData.displayName,
        pfp: userData.pfp
      });
    }
  }, [connected, userData, onAuthSuccess]);

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      await connect();
    } catch (error) {
      console.error('Failed to connect:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleDisconnect = () => {
    disconnect();
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">Farcaster 认证</h2>
      {!connected ? (
        <button
          onClick={handleConnect}
          disabled={isConnecting}
          className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isConnecting ? '连接中...' : '连接 Farcaster'}
        </button>
      ) : (
        <div className="flex flex-col items-center">
          <div className="flex items-center mb-4">
            {userData?.pfp && (
              <img
                src={userData.pfp}
                alt="Profile"
                className="w-10 h-10 rounded-full mr-2"
              />
            )}
            <div>
              <p className="font-bold">{userData?.displayName || userData?.username}</p>
              <p className="text-sm text-gray-500">@{userData?.username}</p>
            </div>
          </div>
          <button
            onClick={handleDisconnect}
            className="bg-red-500 hover:bg-red-600 text-white font-bold py-1 px-3 rounded-full text-sm transition duration-300 ease-in-out"
          >
            断开连接
          </button>
        </div>
      )}
    </div>
  );
};

export default FarcasterAuth;

export const FarcasterAuthProvider = ({ children }: { children: ReactNode }) => {
  return (
    <AuthKitProvider
      config={{
        domain: window.location.host,
        siweUri: `https://${window.location.host}/login`,
        rpcUrl: 'https://mainnet.optimism.io', // Farcaster 使用 Optimism
      }}
    >
      {children}
    </AuthKitProvider>
  );
};