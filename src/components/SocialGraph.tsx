import { useState, useEffect } from 'react';
import { fetchUserFollowing, fetchUserData } from '../services/neynarApi';
import type { WalletAddress } from '../types';

interface SocialGraphProps {
  fid: number;
  onWalletsLoaded: (wallets: WalletAddress[]) => void;
}

const SocialGraph = ({ fid, onWalletsLoaded }: SocialGraphProps) => {
  const [loading, setLoading] = useState(true);
  const [followingUsers, setFollowingUsers] = useState<Array<{
    fid: number;
    username: string;
    displayName?: string;
    pfp?: string;
    wallets?: string[];
  }>>([]);
  const [wallets, setWallets] = useState<WalletAddress[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadSocialGraph = async () => {
      if (!fid) return;
      
      setLoading(true);
      setError(null);
      
      try {
        // 获取用户关注的账户
        const following = await fetchUserFollowing(fid);
        setFollowingUsers(following);
        
        // 获取每个关注账户的钱包地址
        const walletPromises = following.map(async (user) => {
          try {
            const userData = await fetchUserData(user.fid);
            return userData.wallets?.map(wallet => ({
              address: wallet,
              username: user.username,
              displayName: user.displayName,
              pfp: user.pfp,
              fid: user.fid
            })) || [];
          } catch (err) {
            console.error(`Failed to fetch wallet for user ${user.fid}:`, err);
            return [];
          }
        });
        
        const walletsArrays = await Promise.all(walletPromises);
        const allWallets = walletsArrays.flat();
        
        setWallets(allWallets);
        onWalletsLoaded(allWallets);
      } catch (err) {
        console.error('Failed to load social graph:', err);
        setError('加载社交关系网络失败，请稍后重试');
      } finally {
        setLoading(false);
      }
    };
    
    loadSocialGraph();
  }, [fid, onWalletsLoaded]);

  if (loading) {
    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <div className="flex items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-700"></div>
          <span className="ml-2">加载社交关系网络中...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 bg-white rounded-lg shadow-md">
        <div className="text-red-500">{error}</div>
        <button 
          onClick={() => window.location.reload()}
          className="mt-2 bg-purple-600 hover:bg-purple-700 text-white font-bold py-1 px-3 rounded-full text-sm"
        >
          重试
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">社交关系网络</h2>
      <p className="mb-2">你正在关注 <span className="font-bold">{followingUsers.length}</span> 个用户</p>
      <p className="mb-4">监控中的钱包地址: <span className="font-bold">{wallets.length}</span> 个</p>
      
      {followingUsers.length > 0 && (
        <div className="mt-4">
          <h3 className="text-lg font-semibold mb-2">关注列表</h3>
          <div className="max-h-60 overflow-y-auto">
            {followingUsers.map((user) => (
              <div key={user.fid} className="flex items-center py-2 border-b border-gray-100">
                {user.pfp && (
                  <img src={user.pfp} alt={user.username} className="w-8 h-8 rounded-full mr-2" />
                )}
                <div>
                  <p className="font-medium">{user.displayName || user.username}</p>
                  <p className="text-sm text-gray-500">@{user.username}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default SocialGraph;