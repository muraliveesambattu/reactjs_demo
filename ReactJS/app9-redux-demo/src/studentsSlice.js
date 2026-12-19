import { createSlice } from "@reduxjs/toolkit";

const studentsSlice = createSlice({
    name: 'students',
    initialState: ['Student1', 'Student2'],
    reducers: {
        createStudent: () => { },
        deleteStudent: () => { },
        updateStudent: () => { }
    }
})

export default studentsSlice.reducer