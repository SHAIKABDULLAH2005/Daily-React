import { createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name:"counter",
    initialState:{value:0},
    reducers:{
        incrment:(state)=>{
            state.value +=1;
        },
        decrement:(state)=>{
            state.value -=1;
        },
        reset :(state)=>{
            state.value=0
        }

    }
})

export default counterSlice.reducer;
export const {incrment,decrement,reset} = counterSlice.actions;

