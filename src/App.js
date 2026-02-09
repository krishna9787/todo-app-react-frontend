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
        path:   '/auth',
        element: <Protected />,
        children: [
          {
            path: 'welcome',
            element: <Welcome />
          },
          {
            path: 'list-todos',
            element: <ListTodos />
          },
          {
            path: 'add-todos',
            element: <AddTodos />
          },
          {
            path: 'update-todos',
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
