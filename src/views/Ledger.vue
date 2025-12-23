<template>
    <div class="ledger-page">
        <el-card>
            <!-- button -->
            <template #header>
                <div class="card-header">
                    <span>账单管理</span>
                    <el-button type="primary" @click="handleAdd">
                        <el-icon>
                            <Plus />
                        </el-icon>
                        新增账单
                    </el-button>
                </div>
            </template>

            <!-- 筛选条件 -->
            <div class="filter-container">
                <el-form :inline="true" :model="filters">
                    <el-form-item label="月份">
                        <el-date-picker v-model="filters.month" type="month" placeholder="选择月份" format="YYYY-MM"
                            value-format="YYYY-MM" clearable @change="handleFilter" style="width: 140px" />
                    </el-form-item>

                    <el-form-item label="类型">
                        <el-select v-model="filters.type" placeholder="请选择" clearable @change="handleFilter"
                            style="width: 120px">
                            <el-option label="收入" value="income" />
                            <el-option label="支出" value="expense" />
                        </el-select>
                    </el-form-item>

                    <el-form-item label="分类">
                        <el-select v-model="filters.categoryId" placeholder="请选择" clearable @change="handleFilter"
                            style="width: 150px">
                            <el-option v-for="cat in allCategories" :key="cat.id" :label="cat.name" :value="cat.id" />
                        </el-select>
                    </el-form-item>

                    <el-form-item label="关键字">
                        <el-input v-model="filters.keyword" placeholder="搜索备注" clearable @change="handleFilter"
                            style="width: 200px" />
                    </el-form-item>

                    <el-form-item>
                        <el-button type="primary" @click="handleFilter">查询</el-button>
                        <el-button @click="handleReset">重置</el-button>
                    </el-form-item>
                </el-form>
            </div>

            <el-table v-loading="loading" :data="paginatedData" border style="width: 100%">
                <el-table-column prop="happenedAt" label="日期" width="120" />
                <el-table-column label="类型" width="80" align="center">
                    <template #default="{ row }">
                        <el-tag :type="row.type === 'income' ? 'success' : 'danger'">
                            {{ row.type === 'income' ? '收入' : '支出' }}
                        </el-tag>
                    </template>
                </el-table-column>
                <el-table-column label="分类" width="120">
                    <template #default="{ row }">
                        {{ getCategoryName(row.categoryId) }}
                    </template>
                </el-table-column>
                <el-table-column label="金额" width="120" align="right">
                    <template #default="{ row }">
                        <span :style="{ color: row.type === 'income' ? '#67C23A' : '#F56C6C' }">
                            {{ row.type === 'income' ? '+' : '-' }}{{ formatAmount(row.amount) }}
                        </span>
                    </template>
                </el-table-column>
                <el-table-column prop="note" label="备注" />
                <el-table-column label="操作" width="150" align="center" fixed="right">
                    <template #default="{ row }">
                        <el-button type="primary" link @click="handleEdit(row)">
                            编辑
                        </el-button>
                        <el-button type="danger" link @click="handleDelete(row)">
                            删除
                        </el-button>
                    </template>
                </el-table-column>
            </el-table>

            <!-- 分页 -->
            <div class="pagination-container">
                <el-pagination v-model:current-page="pagination.currentPage" v-model:page-size="pagination.pageSize"
                    :total="filteredData.length" :page-sizes="[10, 20, 50, 100]"
                    layout="total, sizes, prev, pager, next, jumper" @size-change="handleSizeChange"
                    @current-change="handleCurrentChange" />
            </div>
        </el-card>

        <!-- 新增/编辑账单对话框 -->
        <el-dialog v-model="dialogVisible" :title="dialogTitle" width="600px">
            <el-form ref="formRef" :model="ledgerForm" :rules="formRules" label-width="80px">
                <el-form-item label="类型" prop="type">
                    <el-radio-group v-model="ledgerForm.type">
                        <el-radio label="income">收入</el-radio>
                        <el-radio label="expense">支出</el-radio>
                    </el-radio-group>
                </el-form-item>

                <el-form-item label="分类" prop="categoryId">
                    <el-select v-model="ledgerForm.categoryId" placeholder="请选择分类" style="width: 100%">
                        <el-option v-for="cat in currentTypeCategories" :key="cat.id" :label="cat.name" :value="cat.id">
                            <span>{{ cat.icon }} {{ cat.name }}</span>
                        </el-option>
                    </el-select>
                </el-form-item>

                <el-form-item label="金额" prop="amount">
                    <el-input v-model.number="ledgerForm.amount" placeholder="请输入金额(元)">
                        <template #append>元</template>
                    </el-input>
                </el-form-item>

                <el-form-item label="日期" prop="happenedAt">
                    <el-date-picker v-model="ledgerForm.happenedAt" type="date" placeholder="选择日期" format="YYYY-MM-DD"
                        value-format="YYYY-MM-DD" style="width: 100%" />
                </el-form-item>

                <el-form-item label="备注" prop="note">
                    <el-input v-model="ledgerForm.note" type="textarea" :rows="3" placeholder="请输入备注信息(可选)" />
                </el-form-item>
            </el-form>

            <template #footer>
                <el-button @click="dialogVisible = false">取消</el-button>
                <el-button type="primary" @click="handleSubmit">确定</el-button>
            </template>
        </el-dialog>
    </div>
</template>

<script setup>
import { useLedgerStore } from '../stores/ledger';
import { useCategoryStore } from '../stores/category';
import { reactive, ref, computed } from 'vue';
import dayjs from 'dayjs';
import { ElMessage, ElMessageBox } from 'element-plus';


const ledgerStore = useLedgerStore();
const categoryStore = useCategoryStore();

const formRef = ref(null);
// 当前正在编辑的账单id
const editingId = ref(null);
// dialog
const dialogVisible = ref(false);
const dialogTitle = ref('新增账单');

// 状态加载
const loading = ref(false);

// 所有分类
const allCategories = computed(() => categoryStore.categories);

// 筛选条件
const filters = reactive({
    month: dayjs().format('YYYY-MM'),
    type: '',
    categoryId: '',
    keyword: ''
});

// 筛选后数据
const filteredData = ref([]);

// 分页配置
const pagination = reactive({
    currentPage: 1,
    pageSize: 10
});

// 分页后数据
const paginatedData = computed(() => {
    const start = (pagination.currentPage - 1) * pagination.pageSize;
    const end = start + pagination.pageSize;
    return filteredData.value.slice(start, end);
});

// 页码变化
const handleCurrentChange = () => {
  // 分页数据会自动更新
}

// 每页数量变化
const handleSizeChange = () => {
  pagination.currentPage = 1;
}

const ledgerForm = reactive({
    type: 'expense',
    categoryId: '',
    amount: null,
    happenedAt: dayjs().format('YYYY-MM-DD'),
    note: ''
});

const currentTypeCategories = computed(() => {
    if (ledgerForm.type === 'income') {
        return categoryStore.getIncomeCategories();
    } else {
        return categoryStore.getExpanseCategories();
    }
});

const resetForm = () => {
    ledgerForm.type = 'expense';
    ledgerForm.categoryId = '';
    ledgerForm.amount = null;
    ledgerForm.happenedAt = dayjs().format('YYYY-MM-DD');
    ledgerForm.note = '';
    editingId.value = null;
    if (formRef.value) {
        formRef.value.resetFields();
    }
}

const handleAdd = () => {
    resetForm();
    // 下面是对话框逻辑
    console.log('handleAdd');
    dialogTitle.value = '新增账单';
    dialogVisible.value = true;
}

// 表单验证规则
const formRules = {
    type: [
        { required: true, message: '请选择账单类型', trigger: 'change' }
    ],
    categoryId: [
        { required: true, message: '请选择分类', trigger: 'change' }
    ],
    amount: [
        { required: true, message: '请输入金额', trigger: 'blur' },
        { type: 'number', message: '金额必须为数字', trigger: 'blur' },
        {
            validator: (rule, value, callback) => {
                if (value <= 0) {
                    callback(new Error('金额必须大于0'));
                } else {
                    callback();
                }
            },
            trigger: 'blur'
        }
    ],
    happenedAt: [
        { required: true, message: '请选择日期', trigger: 'change' }
    ]
};

const formatAmount = (amount) => {
    return (amount / 100).toFixed(2);
};


// 获取分类名称
const getCategoryName = (categoryId) => {
    const cat = categoryStore.getCategoryById(categoryId);
    return cat ? cat.name : '-';
};

// 执行筛选
const handleFilter = () => {
    loading.value = true;
    console.log('handleFilter with filters:', filters);
    setTimeout(() => {
        filteredData.value = ledgerStore.filterLedgers(filters);
        pagination.currentPage = 1;
        loading.value = false;
    }, 300);
}

// 删除条目
const handleDelete = async (row) => {
    try {
        await ElMessageBox.confirm('确定删除该账单吗？', '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        });

        ledgerStore.deleteLedger(row.id);
        ElMessage.success('删除成功');
        handleFilter();

        if (paginatedData.value.length === 0 && pagination.currentPage > 1) {
            pagination.currentPage--;
        }
    } catch {
        // 取消删除
    }
}

const handleReset = () => {
    filters.month = dayjs().format('YYYY-MM');
    filters.type = '';
    filters.categoryId = '';
    filters.keyword = '';
    handleFilter();
}

// 编辑条目
const handleEdit = (row) => {
    console.log('handleEdit', row);
    dialogTitle.value = '编辑账单';
    editingId.value = row.id;
    ledgerForm.type = row.type;
    ledgerForm.categoryId = row.categoryId;
    ledgerForm.amount = row.amount / 100; // 分转元
    ledgerForm.happenedAt = row.happenedAt;
    ledgerForm.note = row.note;
    dialogVisible.value = true;
}

const handleSubmit = async () => {
    if (!formRef.value) return;
    console.log('handleSubmit');
    await formRef.value.validate((valid) => {
        console.log('验证 :', valid);
        if (!valid) return;
        const submitData = {
            type: ledgerForm.type,
            categoryId: ledgerForm.categoryId,
            amount: Math.round(ledgerForm.amount * 100), // 转为分
            happenedAt: ledgerForm.happenedAt,
            note: ledgerForm.note
        };

        if (editingId.value) {
            // 编辑
            ledgerStore.updateLedger(editingId.value, submitData);
            ElMessage.success('修改成功');
        } else {
            // 新增
            ledgerStore.addLedger(submitData);
            ElMessage.success('新增成功');
        }

        dialogVisible.value = false;
        resetForm();
        handleFilter();
    });
}

// 初始化数据
handleFilter();
</script>



<style scoped>
.ledger-page {
    max-width: 1400px;
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.filter-container {
    margin-bottom: 20px;
}

.pagination-container {
    margin-top: 20px;
    display: flex;
    justify-content: flex-end;
}
</style>