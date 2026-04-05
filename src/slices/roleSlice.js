import { createSlice } from '@reduxjs/toolkit';

export const roleSlice = createSlice({
    name: 'role',
    initialState: { currentRole: 'admin' },
    reducers: {
        toggleRole: (state) => {
            state.currentRole = state.currentRole === 'admin' ? 'viewer' : 'admin';
        }
    }
});

export const { toggleRole } = roleSlice.actions;