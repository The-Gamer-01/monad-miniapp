import { Transaction, TokenTransfer } from '../types';
import { fetchUserByWallet } from './neynarApi';

// Monad区块链RPC URL
const MONAD_RPC_URL = 'https://rpc.monad.xyz/mainnet';

// 模拟交易数据生成器
function generateMockTransaction(walletAddresses: string[]): Transaction {
  const fromIndex = Math.floor(Math.random() * walletAddresses.length);
  let toIndex = Math.floor(Math.random() * walletAddresses.length);
  // 确保发送方和接收方不是同一个地址
  while (toIndex === fromIndex && walletAddresses.length > 1) {
    toIndex = Math.floor(Math.random() * walletAddresses.length);
  }
  
  const from = walletAddresses[fromIndex];
  const to = walletAddresses[toIndex];
  
  // 生成随机交易金额 (0.01 - 10 MONAD)
  const value = (Math.random() * 9.99 + 0.01).toFixed(4);
  
  // 生成随机交易哈希
  const hash = '0x' + Array.from({length: 64}, () => 
    Math.floor(Math.random() * 16).toString(16)).join('');
  
  // 生成随机区块号
  const blockNumber = Math.floor(Math.random() * 1000000) + 1000000;
  
  // 随机决定是否包含代币转账
  const includeTokenTransfers = Math.random() > 0.7;
  let tokenTransfers: TokenTransfer[] | undefined;
  
  if (includeTokenTransfers) {
    const numTransfers = Math.floor(Math.random() * 3) + 1;
    tokenTransfers = Array.from({length: numTransfers}, () => ({
      token: '0x' + Array.from({length: 40}, () => 
        Math.floor(Math.random() * 16).toString(16)).join(''),
      from,
      to,
      value: (Math.random() * 100).toFixed(2),
      tokenName: ['USDC', 'WETH', 'USDT', 'DAI', 'LINK'][Math.floor(Math.random() * 5)],
      tokenSymbol: ['USDC', 'WETH', 'USDT', 'DAI', 'LINK'][Math.floor(Math.random() * 5)],
      decimals: 18
    }));
  }
  
  return {
    hash,
    from,
    to,
    value,
    timestamp: Date.now(),
    blockNumber,
    tokenTransfers
  };
}

/**
 * 监控指定钱包地址在Monad上的交易
 * @param walletAddresses 要监控的钱包地址数组
 * @param onTransaction 新交易回调函数
 * @returns 取消监控的函数
 */
export async function monitorTransactions(
  walletAddresses: string[],
  onTransaction: (transaction: Transaction) => void
): Promise<() => void> {
  // 在实际应用中，这里应该使用WebSocket或轮询方式监控Monad区块链上的交易
  // 为了演示，我们使用定时器模拟新交易
  
  console.log(`开始监控 ${walletAddresses.length} 个钱包地址的Monad交易`);
  
  // 模拟交易间隔 (5-15秒)
  const getRandomInterval = () => Math.floor(Math.random() * 10000) + 5000;
  
  // 设置定时器，定期生成模拟交易
  let timerId = setInterval(() => {
    const transaction = generateMockTransaction(walletAddresses);
    onTransaction(transaction);
  }, getRandomInterval());
  
  // 返回取消监控的函数
  return () => {
    clearInterval(timerId);
    console.log('已停止监控Monad交易');
  };
}

/**
 * 获取指定钱包地址的历史交易
 * @param walletAddress 钱包地址
 * @param limit 限制返回的交易数量
 * @returns 交易列表
 */
export async function getTransactionHistory(
  walletAddress: string,
  limit: number = 10
): Promise<Transaction[]> {
  // 在实际应用中，这里应该调用Monad区块链API或索引服务
  // 为了演示，我们生成模拟数据
  
  const transactions: Transaction[] = [];
  
  for (let i = 0; i < limit; i++) {
    const isOutgoing = Math.random() > 0.5;
    const otherAddress = '0x' + Array.from({length: 40}, () => 
      Math.floor(Math.random() * 16).toString(16)).join('');
    
    const from = isOutgoing ? walletAddress : otherAddress;
    const to = isOutgoing ? otherAddress : walletAddress;
    
    // 生成随机交易金额 (0.01 - 5 MONAD)
    const value = (Math.random() * 4.99 + 0.01).toFixed(4);
    
    // 生成随机交易哈希
    const hash = '0x' + Array.from({length: 64}, () => 
      Math.floor(Math.random() * 16).toString(16)).join('');
    
    // 生成随机区块号
    const blockNumber = Math.floor(Math.random() * 1000000) + 1000000;
    
    // 生成随机时间戳 (过去7天内)
    const timestamp = Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000);
    
    transactions.push({
      hash,
      from,
      to,
      value,
      timestamp,
      blockNumber
    });
  }
  
  // 按时间戳排序，最新的在前
  return transactions.sort((a, b) => b.timestamp - a.timestamp);
}