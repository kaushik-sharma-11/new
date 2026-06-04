import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'
import PublicRoutes from '../protectedroutes/PublicRoutes'
import Navbar from '../components/Navbar'
import AuthLayout from '../layouts/AuthLayout'
import Login from '../components/Login'
import Register from '../components/Register'
import MainLayout from '../layouts/MainLayout'
import ProtectedRoutes from '../protectedroutes/ProtectedRoutes'
import { Home } from 'lucide-react'
import Favourites from '../pages/Favourites'
import Profile from '../pages/Profile'

const AppRoutes = () => {

    let router = createBrowserRouter([

        {
            path: "/",
            element: <PublicRoutes />,
            children: [

                {
                    path: "",
                    element: <AuthLayout />,
                    children: [

                        {
                            path: "",
                            element: <Login />
                        },
                        {
                            path: "/register",
                            element: <Register />
                        }
                    ]
                }

            ]

        },

        {
            path:"/home",
            element:<ProtectedRoutes/>,
            children:[
                {
                    path:"",
                    element:<MainLayout/>,
                    children:[
                        {
                            path:"",
                            element:<Home/>

                        },
                        {
                            path:"/home/fvrt",
                            element:<Favourites/>
                            
                        },
                        {
                            path:"/home/profile",
                            element:<Profile/>
                        }
                    ]
                }
            ]

        }

    ])
    return <RouterProvider router={router} />
}

export default AppRoutes
