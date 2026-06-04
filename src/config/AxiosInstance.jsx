import axios from 'axios'
import React from 'react'

export const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3',
    params: {
        api_key: '0f19fee237e45e7cffbe96734e7a85c0',
        language: 'en-US',
    },
});


