import { Link, useRouteError } from "react-router-dom"
import styles from "./ErrorPage.module.css"

export default function ErrorPage() {
    const error = useRouteError();
    return (
        <div className={styles.errorContainer}>
            <h1>An error was encountered</h1>
            <h2>{error.statusText || error.message}</h2>
            <Link className={styles.buttonClass} to="/">Go to home</Link>
        </div>
    )
}