<script setup>
import { computed } from 'vue';
import { useRouter, useRoute, routerKey } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useUserStore } from '../stores/user';


const router = useRouter();
const route = useRoute();
const userStore = useUserStore();

const activeMenu = computed(() => route.path);

const currentPageTitle = computed(() => route.meta.title || '');

const handleCommand = async (command) => {
    if (command === 'logout') {
        try {
            await ElMessageBox.confirm('确定要退出吗?', '提示', {
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            });

            // 退出登录
            userStore.logout(); // 更新持久化信息
            ElMessage.success('已退出登录');
            router.push('/login'); // 跳转到登录页
        } catch {
            // 取消操作
        }
    }
}
</script>

<template>
    <div class="layout-container">
        <!-- 侧边栏 -->
        <el-aside width="200px" class="layout-aside">
            <div class="logo">
                <h3>记账系统</h3>
            </div>
            <el-menu :default-active="activeMenu" router class="sidebar-menu">
                
                <el-menu-item index="/dashboard">
                    <el-icon>
                        <DataAnalysis />
                    </el-icon>
                    <span>仪表盘</span>
                </el-menu-item>
                
                <el-menu-item index="/ledger">
                    <el-icon>
                        <Tickets />
                    </el-icon>
                    <span>账目管理</span>
                </el-menu-item>

                <el-menu-item index="/category">
                    <el-icon>
                        <Management />
                    </el-icon>
                    <span>分类管理</span>
                </el-menu-item>
            </el-menu>
        </el-aside>
        <!-- 主体内容 -->
        <el-container class="layout-main">
            <!-- 顶部栏 -->
            <el-header class="layout-header">
                <div class="header-left">
                    <h4>{{ currentPageTitle }}</h4>
                </div>

                <div class="header-right">
                    <el-dropdown @command="handleCommand">
                        <div class="user-info">
                            <el-icon>
                                <UserFilled />
                            </el-icon>
                            <span>{{ userStore.userInfo?.nickname || '用户' }}</span>
                            <el-icon class="el-icon--right">
                                <ArrowDown />
                            </el-icon>
                        </div>

                        <template #dropdown>
                            <el-dropdown-menu>
                                <el-dropdown-item command="logout">
                                    <el-icon>
                                        <SwitchButton />
                                    </el-icon>
                                </el-dropdown-item>
                            </el-dropdown-menu>    
                        </template>
                    </el-dropdown>
                </div>
            </el-header>

            <!-- 内容区 -->
             <el-main class="layout-content">
                <router-view />
             </el-main>
        </el-container>
    </div>
</template>

<style scoped>
.layout-container {
  display: flex;
  height: 100vh;
}

.layout-aside {
  background-color: #304156;
  box-shadow: 2px 0 6px rgba(0, 0, 0, 0.1);
}

.logo {
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #2b3847;
}

.logo h3 {
  color: white;
  font-size: 18px;
  font-weight: 600;
}

.sidebar-menu {
  border: none;
  background-color: #304156;
}

.sidebar-menu .el-menu-item {
  color: #bfcbd9;
}

.sidebar-menu .el-menu-item.is-active {
  background-color: #409eff !important;
  color: white;
}

.sidebar-menu .el-menu-item:hover {
  background-color: #263445;
  color: white;
}

.layout-main {
  flex: 1;
  flex-direction: column;
  background-color: #f0f2f5;
}

.layout-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  border-bottom: 1px solid #e6e6e6;
  padding: 0 20px;
}

.header-left h4 {
  color: #333;
  font-size: 16px;
  font-weight: 600;
}

.header-right {
  display: flex;
  align-items: center;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background-color 0.3s;
}

.user-info:hover {
  background-color: #f5f5f5;
}

.layout-content {
  padding: 20px;
  overflow-y: auto;
}
</style>