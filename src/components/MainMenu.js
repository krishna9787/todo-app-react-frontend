import { Link, useNavigate } from "react-router-dom"
import styles from "./MainMenu.module.css"
import { useDispatch, useSelector } from "react-redux"
import { logout } from "./redux/slices/authSlice"


export default function MainMenu() {
    const isAuthenticated = useSelector(state => state.authentication.isAuthenticated)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    function handleLogout() {
        dispatch(logout())
        navigate("/logout")
    }

    return (
        <div className={styles.mainMenuContainer}>
            <section>
                <Link to="/"><img className={styles.logoImage} src="todo-app-logo.png" /></Link>
            </section>
            <section className={styles.sectionClass}>
                <Link className={styles.linkClass} to={isAuthenticated? '/auth/welcome' : '/'}>Home</Link>
                <Link className={styles.linkClass} to="/list-todos">List Todos</Link>
            </section>
            <section className={`${styles.loginSectionClass} ${styles.paddingRightClass}`}>
                {isAuthenticated? <button className={styles.linkClass} onClick={handleLogout}>Logout</button> : <Link className={styles.linkClass} to="/login">Login</Link>}
            </section>
        </div>
    )
}