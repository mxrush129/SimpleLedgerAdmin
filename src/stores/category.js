import { defineStore } from "pinia";
import { ref } from "vue";
import { storage } from '../utils/storage';

export const useCategoryStore = defineStore('category', () => {
    const categories = ref([])

    const initCategories = () => {
        const savedCategories = storage.get('categories');
        if (savedCategories) {
            categories.value = savedCategories;
        } else {
            categories.value = [
                { id: '1', name: '工资', type: 'income', icon: '💰' },
                { id: '2', name: '兼职', type: 'income', icon: '💼' },
                { id: '3', name: '理财', type: 'income', icon: '📈' },
                { id: '4', name: '餐饮', type: 'expense', icon: '🍜' },
                { id: '5', name: '交通', type: 'expense', icon: '🚗' },
                { id: '6', name: '购物', type: 'expense', icon: '🛍️' },
                { id: '7', name: '娱乐', type: 'expense', icon: '🎮' },
                { id: '8', name: '医疗', type: 'expense', icon: '💊' }
            ];
            saveCategories();
        }
    }

    const saveCategories = () => {
        storage.set('categories', categories.value);
    }

    const getIncomeCategories = () => {
        return categories.value.filter(cat => cat.type === 'income');
    }

    const getExpanseCategories = () => {
        return categories.value.filter(cat => cat.type === 'expense');
    }

    const getCategoryById = (id) => {
        return categories.value.find(cat => cat.id === id);
    }

    const addCategory = (category) => {
        const newCategory = {
            ...category,
            id: Date.now().toString()
        };
        categories.value.push(newCategory);
        saveCategories();
        return newCategory;
    }

    const updateCategory = (id, categoryData) => {
        const index = categories.value.findIndex(cat => cat.id === id);
        if (index !== -1) {
            categories.value[index] = {...categories[index], ...categoryData};
            saveCategories();
            return true;
        }
        return false;
    }

    const deleteCategory = (id) => {
        const index = categories.value.findIndex(cat => cat.id === id);
        if (index !== -1) {
            categories.value.splice(index, 1);
            saveCategories();
            return true;
        }
        return false;
    } 

    return {
        categories,
        initCategories,
        getIncomeCategories,
        getExpanseCategories,
        getCategoryById,
        addCategory,
        updateCategory,
        deleteCategory
    }
})