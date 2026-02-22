import { useSelector } from "react-redux"
import { Link } from "react-router-dom"
import styles from "./Welcome.module.css"

export default function Welcome() {
    const username = useSelector(state => state.authentication.username)
    return (
        <div className={styles.welcomeMainContainer}>
            <h3>Welcome&nbsp;{username}</h3> 
            <h3>Find list of users&nbsp;<Link className={styles.buttonClass} to={`/user/${username}/list-todos`}>here</Link></h3>
        </div>
    )
}