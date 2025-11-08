import { createSlice } from "@reduxjs/toolkit";
const todoSlice=createSlice({
    name:"todos",
    initialState:{
        item:[],
    },
    reducers:{
        addTodo: (state,action)=>{
            state.item.push({id:Date.now(), text:action.payload});
        },
        deleteTodo:(state,action)=>{
            state.item=state.item.filter(todo=> todo.id !== action.payload);
            },
            clearAll: (state)=>{
                state.items=[];
            },
    },
});
export const{addTodo, deleteTodo, clearAll}=todoSlice.actions;
export default todoSlice.reducer;