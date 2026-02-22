import { useSelector } from "react-redux";
import { apiClient } from "./apiClient";

export const getTodoByUsername = (username) => apiClient.get('/user/'+username+'/todos')

export const addTodoByUsername = (username, todo) => apiClient.post('/user/'+username+'/todo', todo)

export const deleteTodo = (username, todoID) => apiClient.delete('user/'+username+'/todo/'+todoID)

export const getTodoByUsernameAndTodoId = (username, token, todoID) => apiClient.get('user/'+username+'/todo/'+todoID, {
    headers: {
        Authorization: token,
    }
})

export const updateTodoByusername = (username, todo) => apiClient.put('user/'+username+'/todo/'+parseInt(todo.id), todo)