# 💰 Ledge Admin - 个人账单管理系统

一个仅仅用来学习Vue的简洁、实用的个人账单管理系统。

![Dashboard](./public/dashboard.png)
## ✨ 功能特性

- 📊 **数据统计**：可视化展示月度收入、支出和结余
- 📝 **账单管理**：新增、编辑、删除账单记录
- 🏷️ **分类管理**：自定义收入和支出分类
- 🔍 **多维筛选**：支持按月份、类型、分类、关键字筛选
- 📱 **响应式设计**：适配桌面和移动端设备
- 💾 **本地存储**：数据保存在浏览器，无需后端服务

## 🛠️ 技术栈

- **框架**：Vue 3 (Composition API)
- **构建工具**：Vite
- **UI 组件库**：Element Plus
- **状态管理**：Pinia
- **路由**：Vue Router
- **日期处理**：Day.js

## 📦 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

访问 `http://localhost:4009`

### 生产构建

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📂 项目结构

```
ledge-admin/
├── src/
│   ├── assets/          # 静态资源
│   ├── components/      # 公共组件
│   ├── router/          # 路由配置
│   ├── stores/          # Pinia 状态管理
│   │   ├── user.js      # 用户状态
│   │   ├── ledger.js    # 账单数据
│   │   └── category.js  # 分类数据
│   ├── utils/           # 工具函数
│   │   └── storage.js   # localStorage 封装
│   ├── views/           # 页面组件
│   │   ├── Login.vue    # 登录页
│   │   ├── Layout.vue   # 布局组件
│   │   ├── Dashboard.vue # 数据统计
│   │   ├── Ledger.vue   # 账单管理
│   │   └── Category.vue # 分类管理
│   ├── App.vue          # 根组件
│   └── main.js          # 入口文件
└── package.json
```

## 🎯 核心功能

### 1. 数据统计 (Dashboard)

- 本月收入/支出/结余统计卡片
- 收入分类排行（按金额降序）
- 支出分类排行（按金额降序）
- 未知分类自动聚合显示
- 月份选择器，可切换不同月份

### 2. 账单管理 (Ledger)

- 新增/编辑/删除账单
- 支持筛选条件：
  - 月份筛选
  - 类型筛选（收入/支出）
  - 分类筛选
  - 关键字搜索（备注）
- 分页显示
- 金额自动格式化（分/元转换）

### 3. 分类管理 (Category)

- 新增/编辑/删除分类
- 支持自定义分类名称和图标
- 分类类型区分（收入/支出）
- 默认分类：
  - 收入：工资、兼职、理财
  - 支出：餐饮、交通、购物、娱乐、医疗

## 💡 特色亮点

1. **统一的存储管理**：封装 localStorage 操作，统一前缀管理，自动 JSON 序列化
2. **错误处理**：storage 工具类内置 try-catch，避免数据损坏导致崩溃
3. **响应式设计**：使用 Vue 3 Composition API，数据变化自动更新视图
4. **用户体验优化**：
   - 表单验证
   - 删除确认
   - 加载状态
   - 空数据提示
   - 未知分类聚合

## 📝 默认账号

```
用户名：admin
密码：admin123
```

> 注意：这是一个纯前端项目，登录验证仅为演示用途

## 🔐 数据存储

所有数据使用 localStorage 存储，以 `ledger_` 为前缀：

- `ledger_token`：登录令牌
- `ledger_userInfo`：用户信息
- `ledger_ledgers`：账单数据
- `ledger_categories`：分类数据

清除数据：在浏览器控制台执行 `localStorage.clear()`

## 🚀 后续优化方向

- [ ] 导出账单数据（Excel/CSV）
- [ ] 数据可视化图表（ECharts）
- [ ] 预算管理功能
- [ ] 定期账单提醒
- [ ] 多账户支持
- [ ] 后端集成（可选）

## 📄 License

MIT

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

---

⭐ 如果这个项目对你有帮助，欢迎 Star！
