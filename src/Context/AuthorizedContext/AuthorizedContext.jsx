import { createContext, useEffect, useState } from "react";

export let AuthorizedContext = createContext();
export default function AuthorizedContextProvider(props) {
    
    const [token, setToken] = useState(false);

    useEffect(() => {
      if (localStorage.getItem('token')) {
        setToken(localStorage.getItem('token'));
    } else if (sessionStorage.getItem('token')) {
        setToken(sessionStorage.getItem('token'));
    }
    }, [])
    

    return <AuthorizedContext.Provider value={{token,setToken}}>
        {props.children}
    </AuthorizedContext.Provider>
}