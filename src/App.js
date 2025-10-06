import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Home from './pages/Home';
import Movie from './pages/Movie';
import Review from './pages/Review';
import Header from './components/Header';
import { useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { getAllMovies } from './redux/movieSlice';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import { getUser } from './redux/loginSlice';
import { ToastContainer, toast } from 'react-toastify';
import { getSignUp } from './redux/SignUp';
import Footer from './components/Footer';
import ProtectedRoutes from './Utils/ProtectedRoutes';
import MovieList from './pages/MovieList';
import EditMovies from './pages/EditMovies';
import Adminn from './admin/Adminn';
import Userss from './admin/Userss';
import MyMovies from './pages/MyMovies';


function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    // const fetchUserFromLocalHost = () => {
    //   dispatch(getUser());
    // }
    const fetchMoviesFromLocalHost = () => {
      dispatch(getAllMovies());
    }
    // const fetchNewUserFromLocalHost = () => {
    //   dispatch(getSignUp())
    // }
    fetchMoviesFromLocalHost();
    // fetchUserFromLocalHost();
    // fetchNewUserFromLocalHost();

  }, []);
  return (
    <div>

      <Router>
        
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/add-movie' element={<ProtectedRoutes requiredRole={["user"]}>
            <Movie />
          </ProtectedRoutes>} />
          <Route path='/movie/:id' element={<ProtectedRoutes>
            <Review />
            </ProtectedRoutes>} />
          <Route path='/signup' element={<SignUp />} />
          <Route path='/login' element={<Login />} />
          <Route path='/list' element={<MovieList />} />
          <Route path='/editmovie/:id' element={<EditMovies />} />
           <Route path='/admin' element={<Adminn />} />
          {/* <Route path='/admin' element={<ProtectedRoutes requiredRole={["admin"]}>
            <Adminn />
          </ProtectedRoutes>} /> */}
          {/* <Route path='/admin' element={<Adminn />} /> */}
          <Route path='/userlist' element={<Userss />} />
          <Route path='/usermovies' element={<MyMovies />} />




        </Routes>
      
        <ToastContainer />
      </Router>

    </div>
  );
}

export default App;
