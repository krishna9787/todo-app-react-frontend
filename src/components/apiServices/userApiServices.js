import { apiClient } from "./apiClient";

export const getBasicAuth = (token) => apiClient.get('/basicAuth', {
    headers: {
        Authorization: token,
    }
})


export const signUpUser = (username, password) => apiClient.post('/users/signup', {username:username, password:password} )



