
import { createSlice } from "@reduxjs/toolkit"

const authInitState={
    token:localStorage.getItem("token")||"",
    isUserLoggdin:localStorage.getItem("token")?true:false,
    roles:localStorage.getItem("roles")||"",
    userName:localStorage.getItem("userName")||"",
}


const authSlice=createSlice({
    name:"auth",
    initialState:authInitState,
    reducers:{
        setToken:(state,action)=>{
            const token=action.payload.token
            const roles=action.payload.user.roles
            const userName=action.payload.user.userName
            state.token=token
            state.roles=roles
            state.name=userName
            state.isUserLoggdin=true
            localStorage.setItem("token",token)
            localStorage.setItem("roles",roles)
            localStorage.setItem("userName",userName)
        }
    }
})

export const {setToken}= authSlice.actions

export default authSlice.reducer