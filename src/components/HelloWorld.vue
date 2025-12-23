<script setup>
// 从vue核心库中导入ref函数，用于创建响应式变量
import { ref } from 'vue'

// 定义组件的属性（Props），用于接收父组件传递过来的数据
defineProps({
  // 定义msg属性，类型为字符串，用于展示标题文本
  msg: String,
})

// 创建一个响应式变量count，初始值为0
// ref用于创建基本类型的响应式数据，修改和访问需要通过.value（模板中可直接使用）
const count = ref(0)
</script>

<template>
  <!-- 展示从父组件接收的msg属性值作为页面标题 -->
  <h1>{{ msg }}</h1>

  <!-- 卡片容器，包含计数器按钮和提示文本 -->
  <div class="card">
    <!-- 点击按钮时，响应式变量count自增1，并展示当前count的值 -->
    <button type="button" @click="count++">count is {{ count }}</button>
    <p>
      Edit
      <!-- 提示用户编辑该文件来测试热模块替换（HMR）功能 -->
      <code>components/HelloWorld.vue</code> to test HMR
    </p>
  </div>

  <!-- 外部链接：指向Vue官方的create-vue脚手架文档 -->
  <p>
    Check out
    <a href="https://vuejs.org/guide/quick-start.html#local" target="_blank"
      >create-vue</a
    >, the official Vue + Vite starter
  </p>
  <!-- 外部链接：指向Vue文档中关于IDE支持的内容 -->
  <p>
    Learn more about IDE Support for Vue in the
    <a
      href="https://vuejs.org/guide/scaling-up/tooling.html#ide-support"
      target="_blank"
      >Vue Docs Scaling up Guide</a
    >.
  </p>
  <!-- 提示文本：点击Vite和Vue图标了解更多信息 -->
  <p class="read-the-docs">Click on the Vite and Vue logos to learn more</p>
</template>

<style scoped>
/* 为.read-the-docs类的元素设置文字颜色，作用域仅在当前组件内（scoped） */
.read-the-docs {
  color: #888;
}
</style>