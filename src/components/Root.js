import Footer from "./Footer";
import MainMenu from "./MainMenu";
import { Outlet } from "react-router-dom";
import styles from "./Root.module.css"

export default function Root() {
    return (
        <div className={styles.rootContainer}>
            <MainMenu />
            <Outlet />
            <Footer />
        </div>
    )
}