import styles from "./ListItem.module.css"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"

export default function ListItem({item, handleDelete}) {
    const username = useSelector(state => state.authentication.username)

    const navigate = useNavigate()

    function handleUpdate() {
        navigate('/user/'+username+'/todo/'+item.id)
    }

    function handleDeleteFunction() {
        handleDelete(item.id)
    }

    return (
        <tr key={item.id}>
            <td>{item.description}</td>
            <td>{item.date}</td>
            <td>{item.done? 'Yes': 'No'}</td>
            <td><button className={styles.buttonClass} onClick={handleDeleteFunction}>Delete</button></td>
            <td><button className={styles.buttonClass} onClick={handleUpdate}>Update</button></td>
        </tr>
    )
}