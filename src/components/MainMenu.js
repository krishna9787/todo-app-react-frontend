import { Link, useNavigate } from "react-router-dom"
import styles from "./MainMenu.module.css"
import { useDispatch, useSelector } from "react-redux"
import { logout } from "./redux/slices/authSlice"
import {disableToken} from "../components/apiServices/apiClient"
import appLogo from "../images/todo-app-logo.png"


export default function MainMenu() {
    const isAuthenticated = useSelector(state => state.authentication.isAuthenticated)
    const username = useSelector(state => state.authentication.username)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    function handleLogout() {
        disableToken()
        dispatch(logout())
        navigate("/logout")
    }

    return (
        <div className={styles.mainMenuContainer}>
            <section>
                <Link to="/"><img className={styles.logoImage} src={appLogo} alt="App logo"/></Link>
            </section>
            <section className={styles.sectionClass}>
                <Link className={styles.linkClass} to={isAuthenticated? '/user/welcome' : '/'}>Home</Link>
                {isAuthenticated && <Link className={styles.linkClass} to={`/user/${username}/list-todos`}>List Todos</Link>}
            </section>
            <section className={`${styles.loginSectionClass} ${styles.paddingRightClass}`}>
                {isAuthenticated? <button className={styles.buttonClass} onClick={handleLogout}>Logout</button> : <Link className={styles.linkClass} to="/login">Login</Link>}
            </section>
        </div>
    )
}