import React, { useContext } from 'react'
import { Navigate, Outlet } from 'react-router'
import { Auth } from '../context/AuthContext'

const PublicRoutes = () => {

    let { loggedUser } = useContext(Auth)

    if (loggedUser) {

        return <Navigate to={'/home'} />

    }

    return <Outlet />
}

export default PublicRoutes
