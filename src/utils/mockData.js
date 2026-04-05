import { subDays } from 'date-fns';

export const generateMockTransactions = () => {
    const categories = ['Food', 'Transport', 'Entertainment', 'Bills', 'Shopping', 'Health', 'Income'];
    const transactions = [];
    let balance = 5000;

    for (let i = 0; i < 50; i++) {
        const isIncome = i % 5 === 0;
        const category = isIncome ? 'Income' : categories[Math.floor(Math.random() * (categories.length - 1))];
        const amount = isIncome ? Math.floor(Math.random() * 3000) + 1000 : Math.floor(Math.random() * 200) + 10;

        transactions.push({
            id: `txn-${i}`,
            date: subDays(new Date(), i * 3).toISOString(),
            description: isIncome ? 'Salary / Freelance' : `Payment for ${category}`,
            category,
            type: isIncome ? 'income' : 'expense',
            amount
        });
    }
    return transactions;
};