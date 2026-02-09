import { useSelector } from "react-redux"
import { Outlet, Navigate } from "react-router-dom"

export default function Protected() {
    const isAuthenticated = useSelector(state => state.authentication.isAuthenticated)
    return (
        isAuthenticated ? <Outlet /> : <Navigate to='/login' />
    )
}