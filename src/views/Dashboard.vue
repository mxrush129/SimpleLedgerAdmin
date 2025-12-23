<template>
    <!-- 月份选项 -->
    <div class="dashboard-page">
        <el-card class="month-selector">
            <el-date-picker v-model="selectedMonth" type="month" placeholder="选择月份" format="YYYY 年 MM 月"
                value-format="YYYY-MM" @change="handleMonthChange" />
        </el-card>

        <!-- 统计卡片 -->
        <el-row :gutter="20" class="statistics-cards">
        <el-col :span="8">
            <el-card class="stat-card income-card">
                <div class="stat-content">
                    <div class="stat-icon">
                        <el-icon>
                            <TrendCharts />
                        </el-icon>
                    </div>

                    <div class="stat-info">
                        <div class="stat-label">本月收入</div>
                        <div class="stat-value income">
                            ¥{{ formatAmount(statistics.income) }}
                        </div>
                    </div>
                </div>
            </el-card>
        </el-col>

        <el-col :span="8">
            <el-card class="stat-card expense-card">
                <div class="stat-content">
                    <div class="stat-icon">
                        <el-icon :size="40">
                            <ShoppingCart />
                        </el-icon>
                    </div>
                    <div class="stat-info">
                        <div class="stat-label">本月支出</div>
                        <div class="stat-value expense">
                            ¥{{ formatAmount(statistics.expense) }}
                        </div>
                    </div>
                </div>
            </el-card>
        </el-col>

        <el-col :span="8">
            <el-card class="stat-card balance-card">
                <div class="stat-content">
                    <div class="stat-icon">
                        <el-icon :size="40">
                            <Wallet />
                        </el-icon>
                    </div>
                    <div class="stat-info">
                        <div class="stat-label">本月结余</div>
                        <div class="stat-value" :class="statistics.balance >= 0 ? 'income' : 'expense'">
                            ¥{{ formatAmount(statistics.balance) }}
                        </div>
                    </div>
                </div>
            </el-card>
        </el-col>
    </el-row>

    <!-- 分类统计 -->
    <el-row :gutter="20" class="category-statistics">
        <el-col :span="12">
            <el-card>
                <template #header>
                    <div class="card-header">
                        <span>收入分类统计</span>
                    </div>
                </template>
                <div v-if="incomeStats.length > 0">
                    <div v-for="item in incomeStats" :key="item.categoryId" class="category-item">
                        <div class="category-info">
                            <span class="category-icon">
                                {{ getCategoryIcon(item.categoryId) }}
                            </span>
                            <span class="category-name">
                                {{ getCategoryName(item.categoryId) }}
                            </span>
                        </div>
                        <div class="category-amount income">
                            ¥{{ formatAmount(item.amount) }}
                        </div>
                    </div>
                </div>
                <el-empty v-else description="暂无数据" :image-size="100" />
            </el-card>
        </el-col>

        <el-col :span="12">
            <el-card>
                <template #header>
                    <div class="card-header">
                        <span>支出分类统计</span>
                    </div>
                </template>
                <div v-if="expenseStats.length > 0">
                    <div v-for="item in expenseStats" :key="item.categoryId" class="category-item">
                        <div class="category-info">
                            <span class="category-icon">
                                {{ getCategoryIcon(item.categoryId) }}
                            </span>
                            <span class="category-name">
                                {{ getCategoryName(item.categoryId) }}
                            </span>
                        </div>
                        <div class="category-amount expense">
                            ¥{{ formatAmount(item.amount) }}
                        </div>
                    </div>
                </div>
                <el-empty v-else description="暂无支出数据" :image-size="100" />
            </el-card>
        </el-col>
    </el-row>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import dayjs from 'dayjs'
import { useLedgerStore } from '../stores/ledger'
import { useCategoryStore } from '../stores/category'


// 格式化金额（分转元）
const formatAmount = (amount) => {
    return (amount / 100).toFixed(2)
}

const ledgerStore = useLedgerStore();
const categoryStore = useCategoryStore();

// 选中的月份
const selectedMonth = ref(dayjs().format('YYYY-MM'));

const statistics = computed(() => {
    return ledgerStore.getMonthStatistics(selectedMonth.value);
});

// 收入分类统计（聚合未知分类）
const incomeStats = computed(() => {
    const stats = ledgerStore.getCategoryStatistics(selectedMonth.value, 'income');
    return aggregateUnknownCategories(stats);
});

// 支出分类统计（聚合未知分类）
const expenseStats = computed(() => {
    const stats = ledgerStore.getCategoryStatistics(selectedMonth.value, 'expense');
    return aggregateUnknownCategories(stats);
});

// 聚合未知分类
const aggregateUnknownCategories = (stats) => {
    const result = [];
    let unknownTotal = 0;

    stats.forEach(item => {
        const category = categoryStore.getCategoryById(item.categoryId);
        if (category) {
            // 已知分类，保留原样
            result.push(item);
        } else {
            // 未知分类，累加金额
            unknownTotal += item.amount;
        }
    });

    // 如果有未知分类，添加聚合条目
    if (unknownTotal > 0) {
        result.push({
            categoryId: 'unknown',
            amount: unknownTotal
        });
    }

    // 按金额降序排序
    return result.sort((a, b) => b.amount - a.amount);
};

const getCategoryName = (catId) => {
    const category = categoryStore.getCategoryById(catId);
    return category ? category.name : '未知分类';
};

const getCategoryIcon = (catId) => {
    const category = categoryStore.getCategoryById(catId);
    return category ? category.icon : '📝';
};

// 月份变化处理
const handleMonthChange = () => {
    // 统计数据会自动更新
}
</script>


<style scoped>
.dashboard-page {
    max-width: 1400px;
}

.month-selector {
    margin-bottom: 20px;
}

.statistics-cards {
    margin-bottom: 20px;
}

.stat-card {
    height: 140px;
}

.stat-content {
    display: flex;
    align-items: center;
    gap: 20px;
    height: 100%;
}

.stat-icon {
    width: 70px;
    height: 70px;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
}

.income-card .stat-icon {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
}

.expense-card .stat-icon {
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
}

.balance-card .stat-icon {
    background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
    color: white;
}

.stat-info {
    flex: 1;
}

.stat-label {
    font-size: 14px;
    color: #909399;
    margin-bottom: 10px;
}

.stat-value {
    font-size: 28px;
    font-weight: bold;
}

.stat-value.income {
    color: #67C23A;
}

.stat-value.expense {
    color: #F56C6C;
}

.category-statistics {
    margin-top: 20px;
}

.card-header {
    font-weight: 600;
}

.category-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;
}

.category-item:last-child {
    border-bottom: none;
}

.category-info {
    display: flex;
    align-items: center;
    gap: 10px;
}

.category-icon {
    font-size: 24px;
}

.category-name {
    font-size: 14px;
    color: #333;
}

.category-amount {
    font-size: 16px;
    font-weight: bold;
}

.category-amount.income {
    color: #67C23A;
}

.category-amount.expense {
    color: #F56C6C;
}
</style>