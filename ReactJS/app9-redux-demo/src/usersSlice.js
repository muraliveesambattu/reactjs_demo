import { createSlice } from "@reduxjs/toolkit";


export const usersSlice = createSlice({
    name: 'users',
    initialState: ["Ram", "Ravi", "Kiran", "Kumar", "Sam"],
    reducers: {
        createUser: (state, action) => {
            state.push(action.payload)
        },
        deleteUser: (state, action) => {
            return state.filter((usr) => usr !== action.payload)
        },
        updateUser: () => { }
    }
})
export const { deleteUser, createUser } = usersSlice.actions;
export default usersSlice.reducer;