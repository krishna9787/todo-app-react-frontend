import { Link } from "react-router-dom"
import styles from "./Home.module.css"
import { getBasicAuth } from "./apiServices/userApiServices"

export default function Home() {

    async function handleClick() {
        const response = await getBasicAuth()
        console.log(response)
    }

    return (
        <div className={styles.mainHomeContainer}>
            <div className={styles.homeContainer}>
                <div className={styles.headerContainer}>
                    <img alt="wave logo" src="wave-logo.webp" />
                    <h1>Welcome to the Todo App</h1>
                </div>
                <div>
                    <h3>Click on &nbsp;<Link className={styles.buttonClass} to="/login">Login</Link>&nbsp;if you are an existing user</h3></div>
                <div><h3>Click on &nbsp;<Link className={styles.buttonClass} to="/signup">Sign up</Link>&nbsp;if oyu are a new user</h3></div>
                <button onClick={handleClick}>Hello</button>
            </div>
        </div>
    )
}