export interface WalletAddress {
  address: string;
  username: string;
  displayName?: string;
  pfp?: string;
  fid: number;
}

export interface UserData {
  fid: number;
  username: string;
  displayName?: string;
  pfp?: string;
  wallets?: string[];
}

export interface TokenTransfer {
  token: string;
  from: string;
  to: string;
  value: string;
  tokenName?: string;
  tokenSymbol?: string;
  decimals?: number;
}

export interface Transaction {
  hash: string;
  from: string;
  to: string;
  value: string;
  timestamp: number;
  blockNumber: number;
  tokenTransfers?: TokenTransfer[];
}