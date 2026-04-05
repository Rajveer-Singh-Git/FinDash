import { configureStore, createSlice } from '@reduxjs/toolkit';
import { themeSlice } from "../slices/themeSlice";
import { roleSlice } from "../slices/roleSlice";
import { filtersSlice } from "../slices/filtersSlice";
import { transactionsSlice } from "../slices/transactionsSlice";

export const { toggleTheme } = themeSlice.actions;
export const { toggleRole } = roleSlice.actions;
export const { setFilter } = filtersSlice.actions;
export const { addTransaction, editTransaction, deleteTransaction } = transactionsSlice.actions;

export const store = configureStore({
    reducer: {
        theme: themeSlice.reducer,
        role: roleSlice.reducer,
        filters: filtersSlice.reducer,
        transactions: transactionsSlice.reducer,
    }
});