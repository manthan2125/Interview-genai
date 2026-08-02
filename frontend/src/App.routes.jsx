import { createBrowserRouter } from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from './features/auth/components/Protected.jsx'


export const router = createBrowserRouter([
    {
        path: "/register",
        element: <Register />
    },
    {
        path: "/login", 
        element: <Login />
    },
    {
        path: "/",
        element: <Protected><h1>Home Page</h1></Protected>
    }
    
])