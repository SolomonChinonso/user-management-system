import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export interface Address {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    address?: Address;
}

interface UserState {
    users: User[];
    loading: boolean;
    error: string | null;
}

const initialState: UserState = {
    users: [],
    loading: false,
    error: null,
}


export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
    const response = await fetch(
  "https://jsonplaceholder.typicode.com/users"
);
    if (!response.ok) {
        throw new Error('Failed to fetch users');
    }
    return (await response.json()) as User[];
});

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        addUser: (state, action: PayloadAction<Omit<User, 'id'>>) => {
            const newId = state.users.length > 0 ? Math.max(...state.users.map(u => u.id)) + 1 : 1;
            state.users.push({ ...action.payload, id: newId });
        },

        updateUser: (state, action: PayloadAction<User>) => {
            const index = state.users.findIndex(user => user.id === action.payload.id);
            if (index !== -1) {
                state.users[index] = action.payload;
            }
        },

        deleteUser: (state, action: PayloadAction<number>) => {
            state.users = state.users.filter(user => user.id !== action.payload);
        },
    },

    extraReducers: (builder) => {
        builder
        .addCase(fetchUsers.pending, (state) => {
            state.loading = true;
            state.error = null;
        })
        .addCase(fetchUsers.fulfilled, (state, action) => {
    state.loading = false;

    if (state.users.length === 0) {
        state.users = action.payload;
    }
})
        .addCase(fetchUsers.rejected, (state, action) => {
            state.loading = false;
            state.error = action.error.message || 'Something went wrong';
        });
    },
});

export const { addUser, updateUser, deleteUser } = userSlice.actions;
export default userSlice.reducer;