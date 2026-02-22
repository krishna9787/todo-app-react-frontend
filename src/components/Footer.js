import styles from "./Footer.module.css"
import { Link } from "react-router-dom"
import faceBookLogo from '../images/facebook-logo.jpg'
import linkedinLogo from '../images/linkedin-logo.avif'
import contactUsLogo from '../images/contactUs-logo.png'

export default function Footer() {

    return (
        <div className={styles.footerContainer}>
            <section className={styles.section}>
                <Link className={`${styles.linkClass} ${styles.hoverClass}`} to="www.google.com">krishna9787</Link>
                <label className={`${styles.labelClass}`}>Krishna 2025.</label>
                <label className={`${styles.labelClass}`}>All rights reserved</label>
             </section>
             <section className={styles.section}>
                <Link className={`${styles.imageLinkClass} ${styles.hoverClass}`} to="http://www.linkedin.com"><img className={styles.imageLin} src={linkedinLogo} alt="LinkedIn logo"/><label className={styles.labelClass}>&nbsp;LinkedIn</label></Link>
                <Link className={`${styles.imageLinkClass} ${styles.hoverClass}`} to="http://www.facebook.com"><img className={styles.imageFb} src={faceBookLogo} alt="Facebook logo" /><label className={styles.labelClass}>&nbsp;Facebook</label></Link>
                <Link className={`${styles.imageLinkClass} ${styles.hoverClass}`} to="http://www.linkedin.com"><img className={styles.contactUs} src={contactUsLogo} alt="ContactUs logo"/><label className={styles.labelClass}>&nbsp;Contact Us</label></Link>
             </section>
            <section className={styles.section}>
                <Link className={`${styles.imageLinkClass} ${styles.hoverClass}`} to="/"><label className={`${styles.labelClass} ${styles.hoverClass}`}>Home</label></Link>
                <Link className={`${styles.imageLinkClass} ${styles.hoverClass}`} to="http://www.facebook.com"><label className={`${styles.labelClass} ${styles.hoverClass}`}>Terms and Conditions</label></Link>
                <Link className={`${styles.imageLinkClass} ${styles.hoverClass}`} to="/"><label className={`${styles.labelClass} ${styles.hoverClass}`}>Privacy Policy</label></Link>
            </section>
        </div>
    )
}