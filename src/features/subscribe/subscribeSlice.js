import { createSlice } from "@reduxjs/toolkit";


export const subscribeSlice = createSlice({
    name:"subscription",
    initialState:{
        isSubscribed:false
    },
    reducers:{
        subscribe:(state)=>{
            state.isSubscribed = true
        },
        unSubscribed:(state)=>{
            state.isSubscribed = false
        }
    }
})

export const {subscribe,unSubscribed} = subscribeSlice.actions;
export default subscribeSlice.reducer