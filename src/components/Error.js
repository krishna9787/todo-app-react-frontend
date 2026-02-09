import ErrorPage from "./ErrorPage";
import Footer from "./Footer";
import MainMenu from "./MainMenu";
import styles from "./Error.module.css"

export default function Error() {
    return (
        <div className={styles.erroContainer}>
            <MainMenu />
            <ErrorPage />
            <Footer />
        </div>
    )
}