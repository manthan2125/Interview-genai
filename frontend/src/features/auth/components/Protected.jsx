import { useAuth } from '../hooks/useAuth.js'
import { Navigate } from 'react-router';
import React from 'react'

const Protected = ({children}) => {

    // const navigate = useNavigate();
    const { loading, user } = useAuth();

    if(loading){
        return <main><h1>Loading...</h1></main>
    }

    if(!user){     //user logged in nhi hai
        return <Navigate to={"/login"} />
    }

  return children; 
}

export default Protected
