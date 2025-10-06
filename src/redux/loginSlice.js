import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    data:JSON.parse(localStorage.getItem("loggedUser")) || {},
    isAuthenticate:JSON.parse(localStorage.getItem("isAuthent")) || false,
}
const loginSlice = createSlice({
    name:"login slice",
    initialState,
    reducers:{
        addLogin:(state,action) => {
           
            state.data = action.payload;
            state.isAuthenticate = true;
            localStorage.setItem("isAuthent",JSON.stringify(state.isAuthenticate));
            localStorage.setItem("loggedUser", JSON.stringify(action.payload));

        },
        userLogout:(state) => {
            state.user = null;
            state.isAuthenticate = false;
            localStorage.removeItem("loggedUser");
            localStorage.removeItem("isAuthent")
        }
        // getUser:(state) => {
        //   const user = JSON.parse(localStorage.getItem("loggedUser"));
        //   state.data = user;

        // }
    }
});
export const {addLogin,userLogout} = loginSlice.actions;
export default loginSlice.reducer;