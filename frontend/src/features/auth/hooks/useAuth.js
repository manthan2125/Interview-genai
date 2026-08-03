// Hook Layer (managing state layer(auth.context) & api layer(auth.api))
// Hook layer ka kaam hota hai flow kio maintain krna
//  Hook - api ko call kar rha hai saath saath state ko manage kr rha h

// Flow : pages(Login.jsx or Register.jsx) -> useAuth(hooks) -> auth.api(frontend) -> backend


import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import {login, register, logout, getMe} from "../services/auth.api.js"

export const useAuth = () => {
    const context = useContext(AuthContext);

    const {user, setUser, loading, setLoading} = context;

    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        try{
            const data = await login({ email, password });
            setUser(data.user) ; // at backend this login api is returning response and at frontend this login fxn is returning response.data that is saved in thi above data variable
        } catch(err){
            console.log(err);
        } finally{
            setLoading(false);
        }
    }
    const handleRegister = async ({ username, email, password }) => {
        setLoading(true);
        try{
            const data = await register({ username, email, password });
            setUser(data.user) ; // at backend this login api is returning response and at frontend this login fxn is returning response.data that is saved in thi above data variable
        } catch(err){
            console.log(err);
        } finally{
            setLoading(false);
        }
    }
    const handleLogout = async () => {
        setLoading(true);
        try{
            const data = await logout();
            setUser(null) ; 
        } catch(err){
            console.log(err);
        } finally{
            setLoading(false);
        }
        
    }

    useEffect(() => {
        const getAndSetUser = async() => {
            try{
                const data = await getMe();
                setUser(data.user);
            }catch(err){
                console.log(err);
                
            }finally{
                setLoading(false);
            }
        }

        getAndSetUser();
    }, [])

    return { user, loading, handleLogin, handleLogout, handleRegister };
}