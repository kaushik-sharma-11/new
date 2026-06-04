import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { Auth } from '../context/AuthContext'

const ProtectedRoutes = () => {

    let {loggedUser} = useContext(Auth)

  if (!loggedUser) {

    return <Navigate to={'/'}/>
    
  }

  return <Outlet/>
}

export default ProtectedRoutes
