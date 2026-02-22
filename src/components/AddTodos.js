import { useState } from "react"
import styles from "./AddTodos.module.css"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"
import { addTodoByUsername } from "./apiServices/todoApiServices"

export default function AddTodos() {

    const navigate = useNavigate()
    const username = useSelector(state => state.authentication.username)

    const initialState = {
        description: '',
        date: '',
        isDone: false,
    }

    const [todoData, setTodoData] = useState(initialState)
    const [error, setError] = useState(null)

    function handleChange(event) {
        setError(null)
        setTodoData(prevData => ({
            ...prevData,
            [event.target.name]: event.target.value,
        }))
    }

    async function handleSubmit(event) {
        event.preventDefault()
        try {
            const response = await addTodoByUsername(username, todoData)
            if (response.status === 200) {
                const endpoint = `/user/${username}/list-todos`
                navigate(`/user/${username}/list-todos`)
            } else {
                setError(response.message)
            }
        } catch (error) {
            setError(error.message)
        }
    }

    console.log(todoData)
    return (
        <div className={styles.mainContainer}>
            <h1>Add Todo</h1>
            <form className={styles.formContainer} method='POST' onSubmit={handleSubmit}>
                { error !== null && <div>{error}</div>}
                <div>
                    <label htmlFor="description">Description&nbsp;</label>
                    <input type="text" name="description" value={todoData.description} onChange={handleChange}/>
                </div>
                <div>
                    <label htmlFor="date">Set Date&nbsp;</label>
                    <input name="date" type="date" value={todoData.date} onChange={handleChange}/>
                </div>
                <div>
                    <label htmlFor="isDone">Is Done&nbsp;</label>
                    <input type="checkbox" name="isDone" checked={todoData.isDone} onChange={handleChange}/>
                </div>
                <div>
                    <button className={styles.button} type="submit">Submit</button>
                </div>
            </form>
        </div>
    )
}