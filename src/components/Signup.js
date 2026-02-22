import styles from "./Login.module.css"
import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { signUpUser } from "./apiServices/userApiServices";
import getErrorMessage from '../config/errorMessages'

export default function Signup() {
    const navigate = useNavigate();
    const initialFormState = {
        'username': '',
        'password': '',
        'confirmPassword': '',
    }

    const initialStatusState = {
        'status': '',
        'message': ''
    }

    const [formData, setFormData] = useState(initialFormState)

    const [status, setStatus] = useState(initialStatusState)

    function onChange(event) {
        if (event.target.name === "password" && event.target.value.length < 8) {
            setStatus({
                'status': 'failed',
                'message': 'Password needs atleast 8 characters'
            })
        } else if (event.target.name === "confirmPassword" && event.target.value !== formData.password) {
            setStatus({
                'status': 'failed',
                'message': 'Password and Confirm Password are not matching'
            })
        } else {
            setStatus(initialStatusState)
        }
        setFormData(prevValue => ({
                ...prevValue,
                [event.target.name] : event.target.value
        }))
    }

    async function onSubmit(event) {
        event.preventDefault()
        if (formData.confirmPassword !== formData.password) {
            setStatus({
                'status': 'failed',
                'message': 'Password  and Confirm Password field values need to match'
            })
        } else if (formData.password.length <8) {
            setStatus({
                'status': 'failed',
                'message': 'Password needs atleast 8 characters'
            })
        } else {
            let result 
            try {
                result = await signUpUser(formData.username, formData.password)
                console.log(result.status)
                if (result.status === 200) {
                    setFormData(initialFormState)
                    setStatus({
                        'status': 'passed',
                        'message': result.data
                    })
                } else {
                    console.log("Inside else")
                    setStatus({
                        'status': 'failed',
                        'message': getErrorMessage(result.status)
                })
                }

            } catch (error) {
                setFormData(initialFormState)
                setStatus({
                    'status': 'failed',
                    'message': error.response.data ? error.response.data : (error.message === "Network Error" ? "Something went wrong. Service is unavailable" : getErrorMessage(error.status))
                })
            }
        }
    }

    return (
        <div className={styles.loginMainContainer}>
            <div className={styles.loginContainer}>
                <div className={styles.headerClass}>
                    <h1>Sign Up</h1>
                </div>
                <form className={styles.formContainer} onSubmit={onSubmit}>
                        {status.status!==null && <div className={status.status==="failed" ? styles.failed:styles.passed}>{status.message}</div>}
                        <div className={styles.inputContainer}>
                            <label className={styles.labelClass}>Username</label>
                            <input className={styles.inputClass} placeholder="Enter Username" autoComplete="off" required type="text" name="username" value={formData.username} onChange={onChange}/>
                        </div>
                        <div className={styles.inputContainer}>
                            <label className={styles.labelClass}>Password</label>
                            <input className={styles.inputClass} placeholder="Enter Password" required type="password" name="password" value={formData.password} onChange={onChange}/>
                        </div>
                        <div className={styles.inputContainer}>
                            <label className={styles.labelClass}>Confirm Password</label>
                            <input className={styles.inputClass} placeholder="Enter Confirm Password" required type="password" name="confirmPassword" value={formData.confirmPassword} onChange={onChange}/>
                        </div>
                        <div className={styles.buttonContainer}>
                            <input className={styles.buttonClass} type="submit" />
                            <Link to="/login" className={styles.buttonClass}>Login</Link>
                        </div>
                </form>
            </div>
            
        </div>
    )
}