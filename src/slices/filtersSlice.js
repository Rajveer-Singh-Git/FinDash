import { createSlice } from '@reduxjs/toolkit';

export const filtersSlice = createSlice({
    name: 'filters',
    initialState: { search: '', category: 'All', type: 'All', sortOrder: 'desc' },
    reducers: {
        setFilter: (state, action) => {
            return { ...state, ...action.payload };
        }
    }
});

export const { setFilter } = filtersSlice.actions;