import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Root from "./components/Root";
import Home from "./components/Home";
import ListTodos from "./components/ListTodos";
import AddTodos from "./components/AddTodos";
import UpdateTodos from "./components/UpdateTodos";
import Login from './components/Login';
import Signup from './components/Signup';
import Error from './components/Error';
import Welcome from './components/Welcome';
import Protected from './components/Protected';
import Logout from './components/Logout';
import { loader as listLoader } from './components/ListTodos';
import {updateTodoLoader} from "./components/UpdateTodos"

const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    errorElement: <Error />,
    children: [
      {
        path: '/',
        element: <Home />
      },
      {
        path: '/login',
        element: <Login />
      },
      {
        path: '/logout',
        element: <Logout />
      },
      {
        path: '/signup',
        element: <Signup />
      },
      {
        path:   '/user',
        element: <Protected />,
        children: [
          {
            path: 'welcome',
            element: <Welcome />
          },
          {
            path: ':username/list-todos',
            loader: listLoader,
            element: <ListTodos />
          },
          {
            path: ':username/add-todos',
            element: <AddTodos />
          },
          {
            path: ':username/todo/:todoId',
            loader: updateTodoLoader,
            element: <UpdateTodos />
          },
        ]
      }
    ]
  }
])
function App() {
  return (
    <RouterProvider router={router} />
  );
}

export default App;
