import { createRouter, createWebHistory } from "vue-router"
import { useUserStore } from "../stores/user"

// 配置路由规则
const routes = [
    {
        path: '/login',
        name: 'Login',
        // 懒加载组件
        component: () => import('../views/Login.vue'),
        meta: { title: '登录' }
    },
    {
        path: '/',
        name: 'Layout',
        component: () => import('../views/Layout.vue'),
        redirect: '/dashboard',
        children: [
            {
                path: 'dashboard',
                name: 'Dashboard',
                // component: { template: '<div>仪表盘（待开发）</div>' },
                component: () => import('../views/Dashboard.vue'),
                meta: {title: '仪表盘'}
            },
            {
                path: 'ledger',
                name: 'Ledger',
                // component: { template: '<div>账单管理（待开发）</div>' },
                component: () => import('../views/Ledger.vue'),
                meta: {title: '账单管理'}
            },
            {
                path: 'category',
                name: 'Category',
                component: () => import('../views/Category.vue'),
                meta: {title: '分类管理'}
            }
        ]
    }
]

// const routes = [
//     {
//         path: '/login',
//         name: 'Login',
//         // 懒加载组件
//         component: () => import('../views/Login.vue'),
//         meta: { title: '登录' }
//     },
//     {
//         path: '/',
//         name: 'Layout',
//         component: () => import('../views/Layout.vue'),
//         redirect: '/dashboard',
//         children: [
//             {
//                 path: 'dashboard',
//                 name: 'Dashboard',
//                 component: { template: '<div>仪表盘（待开发）</div>' },
//                 meta: {title: '仪表盘'}
//             },
//             {
//                 path: 'ledger',
//                 name: 'Ledger',
//                 component: { template: '<div>账单管理（待开发）</div>' },
//                 meta: {title: '账单管理'}
//             },
//             {
//                 path: 'category',
//                 name: 'Category',
//                 component: { template: '<div>分类管理（待开发）</div>' },
//                 meta: {title: '分类管理'}
//             }
//         ]
//     }
// ]
// 标准路由实例创建
const router = createRouter({
    history: createWebHistory(),
    routes
})

const whiteList = ['/login']

router.beforeEach((to, from, next) => {
    document.title = to.meta.title || '个人记账系统'

    const userStore = useUserStore();
    const hasToken = userStore.isLoggedIn();
    if (hasToken) {
        // 已经登录
        if (to.path === '/login') {
            // 若路由到登录界面,则直接跳转到首页
            next('/');
        } else {
            // 不是登录页, 正常跳转
            next();
        }
    } else {
        if (whiteList.includes(to.path)) {
            // 如果是想进入未登录时可访问的页面白名单中url,直接放行
            next();
        } else {
            // 否则rej掉并跳转登录界面
            next('/login');
        }
    }
})

export default router



