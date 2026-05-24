
## 1. Architecture Design

```mermaid
graph TB
  subgraph Frontend
    A[React + TypeScript]
    B[React Router]
    C[Tailwind CSS]
    D[Recharts]
    E[Zustand]
  end
  
  subgraph Data
    F[Mock Data]
    G[Local State]
  end
  
  A --&gt; B
  A --&gt; C
  A --&gt; D
  A --&gt; E
  E --&gt; G
  A --&gt; F
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Vite
- Routing: React Router DOM@6
- Styling: Tailwind CSS@3
- Charts: Recharts@2
- State Management: Zustand
- Icons: Lucide React
- No backend needed - use mock data for demonstration

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 资产概览页 - 首页 |
| /asset/:id | 资产详情页 |
| /transactions | 交易历史页 |
| /analytics | 财务分析页 |
| /exchange | 货币兑换页 |

## 4. API Definitions
本项目使用模拟数据，无需后端 API。

## 5. Data Model

### 5.1 数据模型定义

```typescript
interface Asset {
  id: string;
  name: string;
  type: string;
  value: number;
  change: number;
  changePercent: number;
}

interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  type: 'income' | 'expense';
  category: string;
  status: 'completed' | 'pending';
}

interface ExchangeRate {
  from: string;
  to: string;
  rate: number;
}
```

### 5.2 状态管理
使用 Zustand 进行全局状态管理，存储用户资产、交易记录、汇率等数据。
