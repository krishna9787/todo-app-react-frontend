import axios from "axios"
export const apiClient = axios.create(
    {
        baseURL: process.env.REACT_APP_API_BASE_URL,
    }
)

export const setupToken = (token) => {
    apiClient.interceptors.request.use(
        (config) => {
            config.headers.Authorization = token
            return config
        }
    )
}