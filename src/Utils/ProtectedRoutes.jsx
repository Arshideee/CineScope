import React from 'react'
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';

function ProtectedRoutes({children, requiredRole}) {
    const {isAuthenticate,data} =useSelector((state) => state.users);
   //  const isAuthenticate = true;
    const userRole = data?.role??''
    if(!isAuthenticate){
       return(
        <Navigate to={'/login'} />
       )
    }
    if(requiredRole && !requiredRole.includes(userRole)){
       return <Navigate to={'/login'} />
    }
  return (
  children
  )
}

export default ProtectedRoutes