<template>
    <div class="category-page">
        <el-card>
            <template #header>
                <div class="card-header">
                    <span>分类管理</span>
                    <el-button type="primary" @click="handleAdd">
                        <el-icon>
                            <Plus />
                        </el-icon>
                        新增分类
                    </el-button>
                </div>
            </template>

            <!-- 分类列表 -->
            <div class="category-section">
                <h4>收入分类</h4>
                <el-table :data="incomeCategories" border>
                    <el-table-column prop="icon" label="图标" width="80" align="center">
                        <template #default="{ row }">
                            <span style="font-size: 24px;">{{ row.icon }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="name" label="分类名称" />
                    <el-table-column label="操作" width="150" align="center">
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
            </div>

            <div class="category-section">
                <h4>支出分类</h4>
                <el-table :data="expenseCategories" border>
                    <el-table-column prop="icon" label="图标" width="80" align="center">
                        <template #default="{ row }">
                            <span style="font-size: 24px;">{{ row.icon }}</span>
                        </template>
                    </el-table-column>
                    <el-table-column prop="name" label="分类名称" />
                    <el-table-column label="操作" width="150" align="center">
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
            </div>

        </el-card>

        <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
            <el-form ref="formRef" :model="categoryForm" :rules="formRules" label-width="80px">
                <el-form-item label="分类类型" prop="type">
                    <el-radio-group v-model="categoryForm.type">
                        <el-radio label="income">收入</el-radio>
                        <el-radio label="expense">支出</el-radio>
                    </el-radio-group>
                </el-form-item>

                <el-form-item label="分类名称" prop="name">
                    <el-input v-model="categoryForm.name" placeholder="请输入分类名称" />
                </el-form-item>

                <el-form-item label="图标" prop="icon">
                    <el-input v-model="categoryForm.icon" placeholder="请输入图标（emoji 表情）" />
                    <div class="icon-tips">
                        <p>常用图标：💰 💼 📈 🍜 🚗 🛍️ 🎮 💊 🏠 📱</p>
                    </div>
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
import { ref, computed, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useCategoryStore } from '../stores/category'

const categoryStore = useCategoryStore();

const incomeCategories = computed(() => categoryStore.getIncomeCategories());
const expenseCategories = computed(() => categoryStore.getExpanseCategories())

// 对话框
const dialogVisible = ref(false);
const dialogTitle = ref('新增分类');
const editingId = ref(null);
const formRef = ref(null);

const categoryForm = reactive({
    type: 'expense',
    name: '',
    icon: ''
});

const formRules = {
    type: [
        { required: true, message: '请选择分类类型', trigger: 'change' }
    ],
    name: [
        { required: true, message: '请输入分类名称', trigger: 'blur' }
    ],
    icon: [
    { required: true, message: '请输入图标', trigger: 'blur' }
  ]
}

const resetForm = () => {
    categoryForm.type = 'expense';
    categoryForm.name = '';
    categoryForm.icon = '';
    editingId.value = null;
    if(formRef.value) {
        formRef.value.resetFields();
    }
}

const handleAdd = () => {
    resetForm();
    dialogTitle.value = '新增分类';
    dialogVisible.value = true;
}

const handleEdit = (row) => {
    resetForm(); 
    dialogTitle.value = '编辑分类';
    editingId.value = row.id;
    categoryForm.type = row.type;
    categoryForm.name = row.name;
    categoryForm.icon = row.icon;
    dialogVisible.value = true;
}

const handleDelete = async (row) => {
    try {
        await ElMessageBox.confirm(`确定要删除分类 "${row.name}" 吗？`, '提示', {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type: 'warning'
        });

        // 删除分类
        categoryStore.deleteCategory(row.id);
        ElMessage.success('删除成功');
    } catch {
        // 取消操作
    }
}

const handleSubmit = () => {
    if (!formRef.value) return;
    if (editingId.value) {
        categoryStore.updateCategory(editingId.value, categoryForm);
        ElMessage.success('分类更新成功');
    } else {
        categoryStore.addCategory({ ...categoryForm });
        ElMessage.success('新增分类成功');
    }
    dialogVisible.value = false;
    resetForm();
}
</script>



<style scoped>
.category-page {
  max-width: 1200px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.category-section {
  margin-bottom: 30px;
}

.category-section h4 {
  margin-bottom: 15px;
  color: #333;
  font-size: 16px;
}

.category-section:last-child {
  margin-bottom: 0;
}

.icon-tips {
  margin-top: 8px;
}

.icon-tips p {
  font-size: 12px;
  color: #999;
  line-height: 1.5;
}
</style>