import { useState, useEffect } from 'react';
import type { WalletAddress, Transaction } from '../types';

// 模拟monitorTransactions函数，因为实际的monadApi模块尚未创建
const monitorTransactions = async (
  walletAddresses: string[],
  onTransaction: (transaction: Transaction) => void
): Promise<() => void> => {
  console.log(`开始监控 ${walletAddresses.length} 个钱包地址的Monad交易`);
  
  // 模拟交易间隔 (5-15秒)
  const getRandomInterval = () => Math.floor(Math.random() * 10000) + 5000;
  
  // 设置定时器，定期生成模拟交易
  let timerId = setInterval(() => {
    // 生成随机交易
    const transaction: Transaction = {
      hash: '0x' + Math.random().toString(16).substring(2, 10),
      from: walletAddresses[Math.floor(Math.random() * walletAddresses.length)],
      to: '0x' + Math.random().toString(16).substring(2, 42),
      value: (Math.random() * 10).toFixed(4),
      timestamp: Date.now(),
      blockNumber: Math.floor(Math.random() * 1000000)
    };
    
    onTransaction(transaction);
  }, getRandomInterval());
  
  // 返回取消监控的函数
  return () => {
    clearInterval(timerId);
    console.log('已停止监控Monad交易');
  };
};

interface MonadTransactionMonitorProps {
  wallets: WalletAddress[];
  isActive: boolean;
}

const MonadTransactionMonitor = ({ wallets, isActive }: MonadTransactionMonitorProps) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let unsubscribe: (() => void) | null = null;

    const startMonitoring = async () => {
      if (!isActive || wallets.length === 0) {
        return;
      }

      setIsMonitoring(true);
      setError(null);

      try {
        // 开始监控交易
        unsubscribe = await monitorTransactions(
          wallets.map(w => w.address),
          (newTransaction) => {
            setTransactions(prev => [newTransaction, ...prev].slice(0, 50)); // 只保留最新的50条交易
            
            // 发送通知
            if (Notification.permission === 'granted') {
              const wallet = wallets.find(w => 
                w.address.toLowerCase() === newTransaction.from.toLowerCase() || 
                w.address.toLowerCase() === newTransaction.to.toLowerCase()
              );
              
              if (wallet) {
                const username = wallet.displayName || wallet.username;
                const action = newTransaction.from.toLowerCase() === wallet.address.toLowerCase() ? '发送' : '接收';
                
                new Notification('Monad交易提醒', {
                  body: `${username} 刚刚在Monad上${action}了一笔交易`,
                  icon: wallet.pfp || '/favicon.ico'
                });
              }
            }
          }
        );
      } catch (err) {
        console.error('Failed to monitor transactions:', err);
        setError('监控交易失败，请稍后重试');
        setIsMonitoring(false);
      }
    };

    startMonitoring();

    // 清理函数
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
      setIsMonitoring(false);
    };
  }, [wallets, isActive]);

  // 请求通知权限
  useEffect(() => {
    if (isActive && Notification.permission !== 'granted' && Notification.permission !== 'denied') {
      Notification.requestPermission();
    }
  }, [isActive]);

  if (!isActive) {
    return null;
  }

  if (wallets.length === 0) {
    return (
      <div className="p-4 bg-white rounded-lg shadow-md mt-4">
        <p className="text-gray-500">请先连接Farcaster账号并加载社交关系网络</p>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white rounded-lg shadow-md mt-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Monad交易监控</h2>
        <div className="flex items-center">
          <div className={`w-3 h-3 rounded-full mr-2 ${isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
          <span className="text-sm">{isMonitoring ? '监控中' : '已停止'}</span>
        </div>
      </div>

      {error && (
        <div className="mb-4 p-2 bg-red-100 text-red-700 rounded">
          {error}
          <button 
            onClick={() => window.location.reload()}
            className="ml-2 underline"
          >
            重试
          </button>
        </div>
      )}

      <div className="mb-4">
        <p className="text-sm text-gray-600">正在监控 {wallets.length} 个钱包地址的Monad交易</p>
      </div>

      <div className="max-h-96 overflow-y-auto">
        {transactions.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>暂无交易记录</p>
            <p className="text-sm mt-2">当你关注的用户在Monad上进行交易时，将会在这里显示</p>
          </div>
        ) : (
          <div className="space-y-3">
            {transactions.map((tx) => {
              const fromWallet = wallets.find(w => w.address.toLowerCase() === tx.from.toLowerCase());
              const toWallet = wallets.find(w => w.address.toLowerCase() === tx.to.toLowerCase());
              
              return (
                <div key={tx.hash} className="border border-gray-200 rounded-lg p-3 hover:bg-gray-50 transition-colors">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center">
                        {fromWallet ? (
                          <div className="flex items-center">
                            {fromWallet.pfp && (
                              <img src={fromWallet.pfp} alt="" className="w-5 h-5 rounded-full mr-1" />
                            )}
                            <span className="font-medium">{fromWallet.displayName || fromWallet.username}</span>
                          </div>
                        ) : (
                          <span className="font-mono text-sm">{tx.from.substring(0, 6)}...{tx.from.substring(tx.from.length - 4)}</span>
                        )}
                        <span className="mx-2 text-gray-400">→</span>
                        {toWallet ? (
                          <div className="flex items-center">
                            {toWallet.pfp && (
                              <img src={toWallet.pfp} alt="" className="w-5 h-5 rounded-full mr-1" />
                            )}
                            <span className="font-medium">{toWallet.displayName || toWallet.username}</span>
                          </div>
                        ) : (
                          <span className="font-mono text-sm">{tx.to.substring(0, 6)}...{tx.to.substring(tx.to.length - 4)}</span>
                        )}
                      </div>
                      <div className="mt-1">
                        <span className="text-sm font-medium">{tx.value} MONAD</span>
                        {tx.tokenTransfers && tx.tokenTransfers.length > 0 && (
                          <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full">
                            +{tx.tokenTransfers.length} 代币转账
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-gray-500">{new Date(tx.timestamp).toLocaleString()}</span>
                      <a 
                        href={`https://explorer.monad.xyz/tx/${tx.hash}`} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="block text-xs text-purple-600 hover:text-purple-800 mt-1"
                      >
                        查看详情
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MonadTransactionMonitor;