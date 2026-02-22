import axios from "axios"
export const apiClient = axios.create(
    {
        baseURL: process.env.REACT_APP_API_BASE_URL,
    }
)

apiClient.defaults.headers.common['Origin'] = 'http://localhost:3000'

let myInterceptor

export const setupToken = (token) => {
    console.log("Setting up token: ",token)
    localStorage.setItem("token", token)
    myInterceptor = apiClient.interceptors.request.use(
        (config) => {
            config.headers.Authorization = token
            return config
        }
    )
}

export const disableToken = () => {
    apiClient.interceptors.request.eject(myInterceptor)
}