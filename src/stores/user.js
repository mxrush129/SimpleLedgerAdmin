// 文件路径：src/stores/user.js
// 目标：实现用户状态的集中管理（登录/登出/持久化/响应式共享）
// 技术选型依据：
//   - Vue 3 + Composition API → 选用 Pinia（官方推荐，轻量、类型友好）
//   - 需跨组件共享状态 → 使用 defineStore 创建可复用 Store
//   - 需页面刷新保持状态 → 结合 localStorage 持久化

import { defineStore } from 'pinia';
import { ref } from 'vue';
import { storage } from '../utils/storage';

/**
 * 用户状态 Store
 * 命名规范：'user' 为唯一 store ID（用于调试工具识别与 SSR hydration）
 * 实现策略：组合式 API 风格（返回响应式引用与方法）
 */
export const useUserStore = defineStore('user', () => {

    // ———————— 1. 状态定义 ————————
    // 原则：仅声明必要状态；敏感信息（如 token）不存原始密码
    
    /**
     * 当前用户信息（响应式）
     * - 类型：Ref<UserData | null>
     * - 初始值：null（未登录态）
     * - 注意：不直接从 localStorage 初始化，避免模块加载时 JSON.parse 失败阻塞
     */
    const userInfo = ref(null);

    /**
     * 认证令牌（响应式）
     * - 类型：Ref<string>
     * - 初始值：优先从 localStorage 读取，无则为空字符串（falsy 值）
     * - 安全提示：生产环境建议改用 HttpOnly Cookie，此处为简化演示
     */
    const token = ref(storage.get('token', ''));


    // ———————— 2. 核心操作 ————————
    // 原则：封装状态变更逻辑，禁止外部直接修改 .value

    /**
     * 登录操作
     * @param {Object} userData - 服务端返回的用户数据（需含必要字段如 id, name）
     * @param {string} userToken - 服务端签发的有效认证令牌（如 JWT）
     * 
     * 执行流程：
     *   1. 更新内存响应式状态 → 触发依赖组件重渲染
     *   2. 持久化到 localStorage → 支持页面刷新后恢复
     * 
     * 待改进点：
     *   - 缺少输入校验（如 userToken 是否为非空字符串）
     *   - 未清除旧状态（严格应先 logout 再 login）
     *   - 敏感操作无错误边界处理（如 localStorage 配额超限）
     */
    const login = (userData, userToken) => {
        userInfo.value = userData;
        token.value = userToken;
        storage.set('token', userToken);
        storage.set('userInfo', userData);
    };

    /**
     * 登出操作
     * 执行流程：
     *   1. 重置内存状态为初始值
     *   2. 清除 localStorage 对应项
     * 
     * 注意：未向服务端发起 token 失效请求（需后端支持黑名单/短 token 有效期）
     */
    const logout = () => {
        userInfo.value = null;
        token.value = '';
        storage.remove('token');
        storage.remove('userInfo');
    };

    /**
     * 初始化用户信息
     * 使用场景：应用启动时（如 main.js 或 App.vue 中调用）
     * 为何不自动执行？
     *   - 避免模块加载副作用（ESM 模块应无副作用）
     *   - 允许控制初始化时机（如等待 i18n 加载完成）
     * 
     * 安全处理：
     *   - JSON.parse 包裹 try-catch 更健壮（此处简化）
     */
    const initUserInfo = () => {
        const savedUserInfo = storage.get('userInfo');
        if (savedUserInfo) {
            userInfo.value = savedUserInfo;
        }
    };

    /**
     * 检查登录状态
     * 判定逻辑：token 非空且非空字符串（即 truthy）
     * 技巧：!! 强制转布尔（等价于 Boolean(token.value)）
     * 限制：不验证 token 有效性（需配合请求拦截器做 401 处理）
     */
    const isLoggedIn = () => {
        return !!token.value;
    };


    // ———————— 3. 接口暴露 ————————
    // 原则：最小化公开 API，隐藏内部实现细节
    return {
        // 状态（只读推荐，修改应走 login/logout）
        userInfo,
        token,
        // 方法（操作入口）
        login,
        logout,
        initUserInfo,
        isLoggedIn
    };
});