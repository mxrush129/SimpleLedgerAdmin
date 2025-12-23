<template>
  <router-view />
</template>

<script setup>
import { onMounted } from 'vue'
import { useUserStore } from './stores/user'
import { useCategoryStore } from './stores/category'
import { useLedgerStore } from './stores/ledger'

const userStore = useUserStore()
const categoryStore = useCategoryStore()
const ledgerStore = useLedgerStore()

// 初始化数据
onMounted(() => {
  userStore.initUserInfo()
  categoryStore.initCategories()
  ledgerStore.initLedgers()
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

#app {
  font-family: 'Helvetica Neue', Helvetica, 'PingFang SC', 'Hiragino Sans GB',
    'Microsoft YaHei', Arial, sans-serif;
}
</style>