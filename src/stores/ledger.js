import { defineStore } from "pinia";
import { ref, computed } from 'vue';
import dayjs from 'dayjs';
import { storage } from '../utils/storage';

export const useLedgerStore = defineStore('ledger', () => {
    const timeFormat = 'YYYY-MM-DD HH:mm:ss';
    // 账单列表
    const ledgers = ref([]);

    const initLedgers = () => {
        const savedLedgers = storage.get('ledgers');
        if (savedLedgers) {
            ledgers.value = savedLedgers;
        } else {
            ledgers.value = [
                // ============ 12月收入数据 ============
                {
                    id: '1734000001000',
                    type: 'income',
                    amount: 850000, // 8500元 (分)
                    categoryId: '1',
                    happenedAt: '2025-12-10',
                    note: '12月工资',
                    createdAt: '2025-12-10 09:15:22',
                    updatedAt: '2025-12-10 09:15:22'
                },
                {
                    id: '1734000010000',
                    type: 'income',
                    amount: 200000, // 2000元
                    categoryId: '2',
                    happenedAt: '2025-12-15',
                    note: '周末兼职收入',
                    createdAt: '2025-12-15 18:30:00',
                    updatedAt: '2025-12-15 18:30:00'
                },
                {
                    id: '1734000011000',
                    type: 'income',
                    amount: 38500, // 385元
                    categoryId: '3',
                    happenedAt: '2025-12-20',
                    note: '基金收益',
                    createdAt: '2025-12-20 16:00:00',
                    updatedAt: '2025-12-20 16:00:00'
                },
                {
                    id: '1734000012000',
                    type: 'income',
                    amount: 15000, // 150元
                    categoryId: 'unknown_income_1', // 未知分类1
                    happenedAt: '2025-12-22',
                    note: '其他收入1',
                    createdAt: '2025-12-22 10:00:00',
                    updatedAt: '2025-12-22 10:00:00'
                },
                {
                    id: '1734000013000',
                    type: 'income',
                    amount: 30000, // 300元
                    categoryId: 'unknown_income_2', // 未知分类2
                    happenedAt: '2025-12-23',
                    note: '其他收入2',
                    createdAt: '2025-12-23 11:00:00',
                    updatedAt: '2025-12-23 11:00:00'
                },

                // ============ 12月支出数据 ============
                {
                    id: '1734000000000',
                    type: 'expense',
                    amount: 2550, // 25.5元
                    categoryId: '4',
                    happenedAt: '2025-12-15',
                    note: '午餐',
                    createdAt: '2025-12-15 12:30:45',
                    updatedAt: '2025-12-15 12:30:45'
                },
                {
                    id: '1734000002000',
                    type: 'expense',
                    amount: 12000, // 120元
                    categoryId: '5',
                    happenedAt: '2025-12-14',
                    note: '地铁月票',
                    createdAt: '2025-12-14 08:05:11',
                    updatedAt: '2025-12-14 08:05:11'
                },
                {
                    id: '1734000003000',
                    type: 'expense',
                    amount: 5990, // 59.9元
                    categoryId: '7',
                    happenedAt: '2025-12-16',
                    note: '电影票',
                    createdAt: '2025-12-16 19:20:33',
                    updatedAt: '2025-12-16 19:20:33'
                },
                {
                    id: '1734000004000',
                    type: 'expense',
                    amount: 4500, // 45元
                    categoryId: '4',
                    happenedAt: '2025-12-16',
                    note: '晚餐',
                    createdAt: '2025-12-16 19:30:00',
                    updatedAt: '2025-12-16 19:30:00'
                },
                {
                    id: '1734000005000',
                    type: 'expense',
                    amount: 35800, // 358元
                    categoryId: '6',
                    happenedAt: '2025-12-18',
                    note: '买衣服',
                    createdAt: '2025-12-18 15:20:00',
                    updatedAt: '2025-12-18 15:20:00'
                },
                {
                    id: '1734000006000',
                    type: 'expense',
                    amount: 28000, // 280元
                    categoryId: '4',
                    happenedAt: '2025-12-19',
                    note: '聚餐',
                    createdAt: '2025-12-19 20:00:00',
                    updatedAt: '2025-12-19 20:00:00'
                },
                {
                    id: '1734000007000',
                    type: 'expense',
                    amount: 15000, // 150元
                    categoryId: '8',
                    happenedAt: '2025-12-20',
                    note: '买药',
                    createdAt: '2025-12-20 10:30:00',
                    updatedAt: '2025-12-20 10:30:00'
                },
                {
                    id: '1734000008000',
                    type: 'expense',
                    amount: 9800, // 98元
                    categoryId: '7',
                    happenedAt: '2025-12-21',
                    note: 'Steam游戏',
                    createdAt: '2025-12-21 22:00:00',
                    updatedAt: '2025-12-21 22:00:00'
                },
                {
                    id: '1734000009000',
                    type: 'expense',
                    amount: 5000, // 50元
                    categoryId: 'unknown_expense_1', // 未知分类1
                    happenedAt: '2025-12-22',
                    note: '其他支出1',
                    createdAt: '2025-12-22 14:00:00',
                    updatedAt: '2025-12-22 14:00:00'
                },
                {
                    id: '1734000014000',
                    type: 'expense',
                    amount: 8000, // 80元
                    categoryId: 'unknown_expense_2', // 未知分类2
                    happenedAt: '2025-12-23',
                    note: '其他支出2',
                    createdAt: '2025-12-23 15:00:00',
                    updatedAt: '2025-12-23 15:00:00'
                },
                {
                    id: '1734000015000',
                    type: 'expense',
                    amount: 12000, // 120元
                    categoryId: 'unknown_expense_3', // 未知分类3
                    happenedAt: '2025-12-23',
                    note: '其他支出3',
                    createdAt: '2025-12-23 16:00:00',
                    updatedAt: '2025-12-23 16:00:00'
                },

                // ============ 11月数据（用于测试月份筛选）============
                {
                    id: '1731000001000',
                    type: 'income',
                    amount: 850000,
                    categoryId: '1',
                    happenedAt: '2025-11-10',
                    note: '11月工资',
                    createdAt: '2025-11-10 09:15:22',
                    updatedAt: '2025-11-10 09:15:22'
                },
                {
                    id: '1731000002000',
                    type: 'expense',
                    amount: 300000,
                    categoryId: '4',
                    happenedAt: '2025-11-15',
                    note: '11月餐饮',
                    createdAt: '2025-11-15 12:00:00',
                    updatedAt: '2025-11-15 12:00:00'
                },

                // ============ 1月数据（用于测试月份切换）============
                {
                    id: '1736000001000',
                    type: 'income',
                    amount: 900000,
                    categoryId: '1',
                    happenedAt: '2026-01-10',
                    note: '1月工资',
                    createdAt: '2026-01-10 09:15:22',
                    updatedAt: '2026-01-10 09:15:22'
                },
                {
                    id: '1736000002000',
                    type: 'expense',
                    amount: 280000,
                    categoryId: '6',
                    happenedAt: '2026-01-15',
                    note: '1月购物',
                    createdAt: '2026-01-15 14:00:00',
                    updatedAt: '2026-01-15 14:00:00'
                }
            ];
            saveLedgers();
        }
    }

    const saveLedgers = () => {
        storage.set('ledgers', ledgers.value);
    }

    const addLedger = (ledger) => {
        const newLedger = {
            ...ledger,
            id: Date.now().toString(),
            createdAt: dayjs().format(timeFormat),
            updatedAt: dayjs().format(timeFormat)
        }
        ledgers.value.push(newLedger);
        saveLedgers();
        return newLedger;
    }

    const updateLedger = (id, ledgerData) => {
        const index = ledgers.value.findIndex(l => l.id === id);
        if (index !== 1) {
            ledgers.value[index] = {
                ...ledgers.value[index],
                ...ledgerData,
                updatedAt: dayjs().format(timeFormat)
            };
            saveLedgers();
            return true;
        }
        return false;
    }

    const deleteLedger = (id) => {
        const index = ledgers.value.findIndex(l => l.id === id);
        if (index !== 1) {
            ledgers.value.splice(index, 1);
            saveLedgers();
            return true;
        }
        return false;
    }

    const filterLedgers = (filters) => {
        let result = [...ledgers.value];

        if (filters.month) {
            result = result.filter(l => l.happenedAt.startsWith(filters.month));
        }
        if (filters.type) {
            result = result.filter(l => l.type === filters.type);
        }
        if (filters.categoryId) {
            result = result.filter(l => l.categoryId === filters.categoryId);
        }
        // 按关键字筛选（备注）
        if (filters.keyword) {
            result = result.filter(ledger =>
                ledger.note && ledger.note.includes(filters.keyword)
            );
        }
        // 按日期倒序
        result.sort((a, b) => b.happenedAt.localeCompare(a.happenedAt));

        return result;
    }

    const getMonthStatistics = (month) => {
        const monthLedgers = ledgers.value.filter(l =>
            l.happenedAt.startsWith(month)
        );

        const income = monthLedgers
            .filter(l => l.type === 'income')
            .reduce((sum, ledger) => sum + ledger.amount, 0);

        const expense = monthLedgers
            .filter(l => l.type === 'expense')
            .reduce((sum, ledger) => sum + ledger.amount, 0);

        return { income, expense, balance: income - expense };
    }

    const getCategoryStatistics = (month, type) => {
        const monthLedgers = ledgers.value.filter(l =>
            l.happenedAt.startsWith(month) && l.type == type
        );

        const categoryMap = {};
        monthLedgers.forEach(ledger => {
            if (!categoryMap[ledger.categoryId])
                categoryMap[ledger.categoryId] = 0;

            categoryMap[ledger.categoryId] += ledger.amount;
        });

        return Object.entries(categoryMap).map(([categoryId, amount]) => ({
            categoryId,
            amount
        }));
    }

    return {
        ledgers,
        initLedgers,
        addLedger,
        updateLedger,
        deleteLedger,
        filterLedgers,
        getMonthStatistics,
        getCategoryStatistics
    };
})