import { createSlice } from '@reduxjs/toolkit';
import { generateMockTransactions } from '../utils/mockData';

const initialTransactions = JSON.parse(localStorage.getItem('transactions')) || generateMockTransactions();

export const transactionsSlice = createSlice({
    name: 'transactions',
    initialState: { data: initialTransactions },
    reducers: {
        addTransaction: (state, action) => {
            state.data.unshift(action.payload);
            localStorage.setItem('transactions', JSON.stringify(state.data));
        },
        editTransaction: (state, action) => {
            const index = state.data.findIndex(t => t.id === action.payload.id);
            if (index !== -1) {
                state.data[index] = action.payload;
                localStorage.setItem('transactions', JSON.stringify(state.data));
            }
        },
        deleteTransaction: (state, action) => {
            state.data = state.data.filter(t => t.id !== action.payload);
            localStorage.setItem('transactions', JSON.stringify(state.data));
        }
    }
});

export const { addTransaction, editTransaction, deleteTransaction } = transactionsSlice.actions;