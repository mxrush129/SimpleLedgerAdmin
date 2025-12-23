<template>
    <div class="login-container">
        <div class="login-box">
            <!-- 标题部分 -->
            <div class="login-title">
                <h2>个人记账系统</h2>
                <p>Personal Ledger Admin</p>
            </div>
            <!-- 登录表单部分 -->
            <el-form ref="loginFormRef" :model="loginForm" :rules="loginRules" class="login-form">
                <el-form-item prop="username">
                    <el-input v-model="loginForm.username" placeholder="请输入用户名" prefix-icon="User" size="large" />
                </el-form-item>

                <el-form-item prop="password">
                    <el-input v-model="loginForm.password" type="password" placeholder="请输入密码" prefix-icon="Lock"
                        size="large" @keyup.enter="handleLogin" />
                </el-form-item>

                <el-form-item>
                    <el-button type="primary" size="large" class="login-button"
                    :loading="loading"
                    @click="handleLogin"
                    >
                    登录</el-button>
                </el-form-item>
            </el-form>

            <div class="login-tips">
                <p>tip: 用户名 admin, 密码 123456</p>
            </div>
        </div>
    </div>
</template>

<script setup>
    import {ref, reactive} from 'vue';
    import { useRouter } from 'vue-router';
    import { ElMessage } from 'element-plus';
    import { useUserStore } from '../stores/user';

    const router = useRouter();
    const userStore = useUserStore();

    // 表单引用
    const loginFormRef = ref(null);
    // 登录表单数据
    const loginForm = reactive({
        username: '',
        password: ''
    })
    // 规则
    const loginRules = {
        username: [
            { required: true, message: '请输入用户名', trigger: 'blur' }
        ],
        password: [
            { required: true, message: '请输入密码', trigger: 'blur' }
        ]
    }

    const loading = ref(false);

    // 登录处理
    const handleLogin = async () => {
        if (!loginFormRef.value) return;

        await loginFormRef.value.validate(async (valid) => {
            if (!valid) return;
            loading.value = true;

            // 模拟登录请求
            setTimeout(() => {
                if (loginForm.username === 'admin' && loginForm.password === '123456') {
                    const userData = {
                        id: '1',
                        username: 'admin',
                        nickname: '管理员'
                    }
                    const token = 'mock-token-' + Date.now();
                    // 保持登录信息
                    userStore.login(userData, token);
                    ElMessage.success('登录成功！');

                    // 跳转到首页
                    router.push('/');
                } else {
                    ElMessage.error('用户名或密码错误！');
                }
                loading.value = false;
            }, 1000);
        })
    }
</script>


<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
  width: 400px;
  padding: 40px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.login-title {
  text-align: center;
  margin-bottom: 30px;
}

.login-title h2 {
  font-size: 28px;
  color: #333;
  margin-bottom: 10px;
}

.login-title p {
  font-size: 14px;
  color: #999;
}

.login-form {
  margin-top: 20px;
}

.login-button {
  width: 100%;
}

.login-tips {
  margin-top: 20px;
  text-align: center;
}

.login-tips p {
  font-size: 12px;
  color: #999;
}
</style>