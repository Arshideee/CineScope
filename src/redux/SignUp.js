import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    data:JSON.parse(localStorage.getItem("signedUPUser")) || [],
}
const signUPSlice = createSlice({
    name:"signUp slice",
    initialState,
    reducers:{
        addSignUP:(state,action) => {
           console.log("cc",action.payload);
           console.log("css",state.data);
           
            state.data.push({...action.payload});
            localStorage.setItem("signedUPUser", JSON.stringify(state.data));

        },
        getSignUp:(state) => {
          const user = JSON.parse(localStorage.getItem("signedUPUser"));
          state.data = user;

        },
        editUser: (state, action) => {
            console.log("jjgj",action.payload);
            
            const editus = action.payload;
            console.log("editprd",editus);
            
            const userIndex = state.data.findIndex((pr) => pr.id === editus.id);
            console.log("bb",userIndex);
            
            if (userIndex !== -1) {
              
                state.data[userIndex] = editus;
            }
            localStorage.setItem("signedUPUser", JSON.stringify(state.data));
        }
    }
});
export const {addSignUP,getSignUp,editUser} = signUPSlice.actions;
export default signUPSlice.reducer;