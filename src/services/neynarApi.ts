import type { UserData } from '../types';

// 模拟API密钥，实际应用中应该从环境变量获取或通过后端服务提供
const NEYNAR_API_KEY = 'NEYNAR_API_KEY';
const API_BASE_URL = 'https://api.neynar.com/v2';

/**
 * 获取用户关注的账户列表
 * @param fid Farcaster用户ID
 * @returns 关注的用户列表
 */
export async function fetchUserFollowing(fid: number): Promise<UserData[]> {
  try {
    // 在实际应用中，这里应该调用Neynar API
    // 为了演示，我们使用模拟数据
    // const response = await fetch(`${API_BASE_URL}/user/${fid}/following?limit=100`, {
    //   headers: {
    //     'Accept': 'application/json',
    //     'api_key': NEYNAR_API_KEY
    //   }
    // });
    // if (!response.ok) throw new Error('Failed to fetch following');
    // const data = await response.json();
    // return data.users;
    
    // 模拟数据
    return [
      { fid: 1001, username: 'vitalik', displayName: 'Vitalik Buterin', pfp: 'https://i.imgur.com/rVCvl7F.jpeg' },
      { fid: 1002, username: 'danromero', displayName: 'Dan Romero', pfp: 'https://i.imgur.com/7V5Wh5X.jpeg' },
      { fid: 1003, username: 'varunsrin', displayName: 'Varun Srinivasan', pfp: 'https://i.imgur.com/8dU5Yt1.jpeg' },
      { fid: 1004, username: 'dwr', displayName: 'dwr', pfp: 'https://i.imgur.com/9JLJHyy.jpeg' },
      { fid: 1005, username: 'jessepollak', displayName: 'Jesse Pollak', pfp: 'https://i.imgur.com/QY5JYtK.jpeg' },
    ];
  } catch (error) {
    console.error('Error fetching user following:', error);
    throw error;
  }
}

/**
 * 获取用户详细信息，包括钱包地址
 * @param fid Farcaster用户ID
 * @returns 用户详细信息
 */
export async function fetchUserData(fid: number): Promise<UserData> {
  try {
    // 在实际应用中，这里应该调用Neynar API
    // 为了演示，我们使用模拟数据
    // const response = await fetch(`${API_BASE_URL}/user/${fid}`, {
    //   headers: {
    //     'Accept': 'application/json',
    //     'api_key': NEYNAR_API_KEY
    //   }
    // });
    // if (!response.ok) throw new Error('Failed to fetch user data');
    // const data = await response.json();
    // return data.user;
    
    // 模拟数据 - 为每个用户分配一个模拟的以太坊地址
    const mockWallets: Record<number, string[]> = {
      1001: ['0x388c818ca8b9251b393131c08a736a67ccb19297'], // vitalik
      1002: ['0x71c7656ec7ab88b098defb751b7401b5f6d8976f'], // danromero
      1003: ['0xd8da6bf26964af9d7eed9e03e53415d37aa96045'], // varunsrin
      1004: ['0x1a5cdcfba600e0c669795e0b65c344d5a37a4d5a'], // dwr
      1005: ['0x3e8734ec146c981e3ed1f5501cc66129e948a3dd']  // jessepollak
    };
    
    const userData = await fetchUserFollowing(fid);
    const user = userData.find(u => u.fid === fid) || {
      fid,
      username: `user${fid}`,
      displayName: `User ${fid}`
    };
    
    return {
      ...user,
      wallets: mockWallets[fid] || []
    };
  } catch (error) {
    console.error('Error fetching user data:', error);
    throw error;
  }
}

/**
 * 通过钱包地址获取Farcaster用户
 * @param address 钱包地址
 * @returns 用户信息
 */
export async function fetchUserByWallet(address: string): Promise<UserData | null> {
  try {
    // 在实际应用中，这里应该调用Neynar API
    // 为了演示，我们使用模拟数据
    // const response = await fetch(`${API_BASE_URL}/user-by-verification?address=${address}`, {
    //   headers: {
    //     'Accept': 'application/json',
    //     'api_key': NEYNAR_API_KEY
    //   }
    // });
    // if (!response.ok) throw new Error('Failed to fetch user by wallet');
    // const data = await response.json();
    // return data.user;
    
    // 模拟数据 - 反向查找钱包地址对应的用户
    const mockWalletToFid: Record<string, number> = {
      '0x388c818ca8b9251b393131c08a736a67ccb19297': 1001, // vitalik
      '0x71c7656ec7ab88b098defb751b7401b5f6d8976f': 1002, // danromero
      '0xd8da6bf26964af9d7eed9e03e53415d37aa96045': 1003, // varunsrin
      '0x1a5cdcfba600e0c669795e0b65c344d5a37a4d5a': 1004, // dwr
      '0x3e8734ec146c981e3ed1f5501cc66129e948a3dd': 1005  // jessepollak
    };
    
    const fid = mockWalletToFid[address.toLowerCase()];
    if (!fid) return null;
    
    return fetchUserData(fid);
  } catch (error) {
    console.error('Error fetching user by wallet:', error);
    return null;
  }
}