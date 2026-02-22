import { useSelector } from "react-redux"
import {getTodoByUsername} from "./apiServices/todoApiServices"
import styles from "./ListTodos.module.css"
import {deleteTodo} from './apiServices/todoApiServices'
import {useState} from "react"

import { Link, useLoaderData } from "react-router-dom"
import ListItem from "./ListItem"
export default function ListTodos() {
    const data = useLoaderData()
    console.log(data.data)
    const username = useSelector(state => state.authentication.username)
    const [todos, setTodos] = useState(data)

    async function handleDelete(itemId) {
        console.log("Inside handle delete", itemId)
        let response
        response = await deleteTodo(username, itemId)
        console.log(response)
        try {
            if (response.status === 200) {
                setTodos(response)
            } else {
                //
            }
        } catch (error) {
            //
        }
    }

    return (
        <div className={styles.mainContainer}>
            <Link to={`/user/${username}/add-todos`} className={styles.buttonClass}>Add Todo</Link>
            {(todos.data.length === 0)   ? <div>No Todos to be displayed</div> : (<table className={styles.listTable}>
                <thead className={styles.mainTableHead}>
                    <tr>
                        <th className={styles.tableHead}>Description</th>
                        <th className={styles.tableHead}>Date</th>
                        <th className={styles.tableHead}>Is Done</th>
                        <th></th>
                        <th></th>
                    </tr>
                </thead>
                <tbody className={styles.tableBody}>
                    {todos.data.map(todo => (
                        <ListItem key={todo.id} item={todo} handleDelete={handleDelete}/>
                    ))}
                </tbody>
            </table>)}
        </div>
    )
}

export async function loader({params, request}) {
    const username = params.username
    let result
    try {
         result = await getTodoByUsername(username)
        if (result.status === 200) {
            return result
        } else {
            throw new Error("Not able to load the list due to error")
        }
    } catch (error) {
        throw new Error(error)
    }
    
}