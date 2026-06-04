import React, { createContext, useState } from 'react'

export let Auth = createContext()


const AuthContext = ({ children }) => {


    const [registeredUsers, setRegisteredUsers] = useState(JSON.parse(localStorage.getItem('reg users')) || [])

    const [loggedUser, setLoggedUser] = useState(JSON.parse(localStorage.getItem('log user')) || null)


    return <Auth.Provider value={

        {

            registeredUsers,
            setRegisteredUsers,
            loggedUser,
            setLoggedUser
        }
    }>


        {children}

    </Auth.Provider>
}

export default AuthContext

