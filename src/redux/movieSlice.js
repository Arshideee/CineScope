import { createSlice } from "@reduxjs/toolkit";
const initialState = {
    data:JSON.parse(localStorage.getItem('movies')) || [],
}
const movieSlice = createSlice({
    name: "product slice",
    initialState,
    reducers: {
        addMovie: (state, action) => {

            state.data.push({ ...action.payload, id: state.data.length, reviews:[] });
            localStorage.setItem("movies", JSON.stringify(state.data));
        },

        getAllMovies: (state) => {
            const movies = JSON.parse(localStorage.getItem('movies')) ?? [];
            state.data = movies;
        },
        addReview:(state,action) => {
        const dataa =action.payload;
        const movie = state.data.find((mov) => mov.id === dataa.id);
        movie.reviews.push({...dataa, id:movie.reviews.length});
        localStorage.setItem("movies", JSON.stringify(state.data));

        },
        deleteMoviess: (state, action) => {
            const movieIndex = state.data.findIndex((mv) => mv.id === action.payload);
            if (movieIndex !== -1) {
                state.data.splice(movieIndex, 1);
                localStorage.setItem("movies", JSON.stringify(state.data));
            }
        },
        editMovie: (state, action) => {
            console.log("jjgj",action.payload);
            
            const editmv = action.payload;
            console.log("editprd",editmv);
            
            const movieIndex = state.data.findIndex((pr) => pr.id === editmv.id);
            console.log("bb",movieIndex);
            
            if (movieIndex !== -1) {
              
                state.data[movieIndex] = editmv;
            }
            localStorage.setItem("movies", JSON.stringify(state.data));
        }
    //     editReview:(state,action) => {
    //         const data = action.payload;
    //         const reviews = state.
    //     }
    }
});
export const {getAllMovies,  addMovie, addReview,deleteMoviess,editMovie } = movieSlice.actions;
export default movieSlice.reducer;    