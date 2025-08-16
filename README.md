# Monad 交易监控 - Farcaster 小程序

这是一个 Farcaster 小程序，用于监控用户社交关系网中的钱包在 Monad 区块链上的交易活动，并在发生交易时发出提醒。

## 功能特点

- **Farcaster 用户认证**：使用 Farcaster Auth Kit 进行用户认证
- **社交关系网络**：获取用户的关注列表及其关联的钱包地址
- **Monad 交易监控**：实时监控社交关系网中的钱包在 Monad 上的交易
- **交易提醒**：当关注的用户在 Monad 上进行交易时，发送浏览器通知
- **交易历史**：显示最近的交易记录和详情

## 技术栈

- **前端框架**：React + TypeScript + Vite
- **样式**：Tailwind CSS
- **认证**：Farcaster Auth Kit
- **API 集成**：
  - Neynar API (Farcaster 数据)
  - Monad 区块链 API

## 开发设置

### 前提条件

- Node.js 16+
- npm 或 yarn

### 安装

```bash
# 克隆仓库
git clone https://github.com/yourusername/monad-miniapp.git
cd monad-miniapp

# 安装依赖
npm install
```

### 开发

```bash
# 启动开发服务器
npm run dev
```

访问 http://localhost:5173 查看应用。

### 构建

```bash
# 构建生产版本
npm run build
```

## 使用说明

1. 连接你的 Farcaster 账号
2. 应用将自动加载你的社交关系网络和关联的钱包地址
3. 开始监控这些钱包在 Monad 上的交易
4. 当有新交易时，你将收到浏览器通知

## 注意事项

- 当前版本使用模拟数据进行演示
- 在实际部署中，需要替换为真实的 API 调用
- 需要配置 Neynar API 密钥和 Monad RPC URL

## 许可证

MIT
