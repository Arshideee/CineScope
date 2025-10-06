import {configureStore} from "@reduxjs/toolkit"
import movieSlice from "./movieSlice";
import loginSlice from "./loginSlice"
import signUPSlice from "./SignUp"
const store = configureStore({
    reducer:{
        movies:movieSlice,
        users:loginSlice,
        signedUpUser:signUPSlice,
    }
});
export default store; 