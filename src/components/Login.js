import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import styles from "./Login.module.css"
import { useDispatch } from "react-redux"
import { setupToken } from "./apiServices/apiClient"
import { getBasicAuth } from "./apiServices/userApiServices"
import { login } from "./redux/slices/authSlice"
import getErrorMessage from "../config/errorMessages"

export default function Login() {

    const dispatch = useDispatch()
    const navigate = useNavigate()

    const initialFormState = {
        'username': '',
        'password': '',
        'confirmPassword': '',
    }

    const [formData, setFormData] = useState(initialFormState)

    const [error, setError] = useState(null)

    function onChange(event) {
        setError(null)
        setFormData(prevValue => ({
            ...prevValue,
            [event.target.name] : event.target.value
        }))
    }

    async function onSubmit (event) {
        console.log(formData.username + ":" + formData.password)
        const token = "Basic " + window.btoa(formData.username + ":" + formData.password)
        let response
        try {
            console.log("Run the request ")
            response = await getBasicAuth(token)
            if (response.status === 200) {
                console.log("Inside success")
                setupToken(token)
                dispatch(login(formData.username, token))
                navigate("/user/welcome")
            } else {
                setError(response.message)
            } 
        } catch (error) {
            console.log(error.response.status)
            setError(error.response.data ? error.response.data: (error.message === "Network Error" ? "Something went wrong. Service is unavailable" : getErrorMessage(error.response.status)))
        }
    }

    return (
        <div className={styles.loginMainContainer}>
           <div className={styles.loginContainer}>
                <div className={styles.headerClass}>
                    <h1>Login</h1>
                </div>
                <form className={styles.formContainer} action={onSubmit}>
                    {error && <div className={styles.error}>{error}</div>}
                    <div className={styles.inputContainer}>
                        <label className={styles.labelClass}>Username</label>
                        <input className={styles.inputClass} placeholder="Enter Username" required type="text" name="username" value={formData.username} onChange={onChange}/>
                    </div>
                    <div className={styles.inputContainer}>
                        <label className={styles.labelClass}>Password</label>
                        <input className={styles.inputClass} placeholder="Enter Password" required name="password" value={formData.password} type="password" onChange={onChange} />
                    </div>
                    <div className={styles.buttonContainer}>
                        <input className={styles.buttonClass} type="submit" />
                        <Link to="/signup" className={styles.buttonClass}>Sign Up</Link>
                    </div>
                </form>
           </div>
        </div>
    )
}