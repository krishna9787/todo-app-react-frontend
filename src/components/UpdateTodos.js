import styles from './UpdateTodos.module.css'
import { useState } from 'react'
import {updateTodoByusername, getTodoByUsernameAndTodoId} from "./apiServices/todoApiServices"
import { useLoaderData, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import getErrorMessage from '../config/errorMessages'

export default function UpdateTodos() {
    const username = useSelector(state => state.authentication.username)
    const todo = useLoaderData()
    const [formData, setFormData] = useState(todo.data)
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    function handleChange(event) {
        setError(null)
        let value
        if (event.target.name === "isDone" && event.target.value === "on") {
            value = true
        } else if (event.target.name === "isDone" && event.target.value === "off") {
            value = false
        } else {
            value = event.target.value
        }
        console.log(formData)
        setFormData(prevValue => ({
            ...prevValue,
            [event.target.name]: value,
        }))
    }

    async function handleSubmit(event) {
        event.preventDefault()
        let response
        console.log(formData)
        const inputData = {
            id: formData.id,
            description: formData.description,
            date: formData.date,
            isDone: formData.done,
        }
        console.log(inputData)
        try {
            response = await updateTodoByusername(username, inputData)

            if(response.status === 200) {
                navigate('/user/'+username+'/list-todos')
            }
        } catch(error) {
            console.log(error.response.status)
            setError(error.response.data ? error.response.data: (error.message === "Network Error" ? "Something went wrong. Service is unavailable" : getErrorMessage(error.response.status)))        
        }
    }

    return (
        <div className={styles.mainContainer}>
            <div className={styles.headingContainer}>
                <h1>Update Todo</h1>
            </div>
            <form method='PUT' onSubmit={handleSubmit} className={styles.formContainer}>
                <div className={styles.inputContainer}>
                    <label htmlFor="description">Description</label>
                    <input name="description" type="text" required placeholder="Enter Description" value={formData.description} onChange={handleChange}/>
                </div>
                <div className={styles.inputContainer}>
                    <label htmlFor="date">Target Date</label>
                    <input name="date" type="date" required value={formData.date} onChange={handleChange} />
                </div>
                <div className={styles.inputContainer}>
                    <label htmlFor='isDone'>Is Done</label>
                    <input type="checkbox" name="isDone" checked={formData.done} onChange={handleChange}/>
                </div>
                <div>
                    <input className={styles.buttonClass} type="submit"/>
                </div>
            </form>
        </div>
    )
}

export async function updateTodoLoader({params, request}) {
    const username = params.username
    const todoId = params.todoId
    const token = localStorage.getItem("token")
    console.log(token)
    let response
    try {
        response = await getTodoByUsernameAndTodoId(username, token, todoId)

        if (response.status === 200) {
            return response
        } else {
            throw new Error("Some error with the response received")
        }
    } catch (error) {
        throw new Error("Something went wrong with the API request")
    }
}