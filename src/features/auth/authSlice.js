import { createSlice } from "@reduxjs/toolkit";

const authSlice = createSlice({
    name:"auth",
    initialState:{
        user:null
    },
    reducers:{
        setUser:(state,action)=>{
            state.user = action.payload
        },
        clearUser:()=>{
            state.user = null
        }
    }
})

export const { 
    setUser,
    clearUser
  } = authSlice.actions
export default authSlice.reducer