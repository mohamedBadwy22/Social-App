import { useContext, useState } from "react";
import { createContext } from "react";
import { AuthorizedContext } from "../AuthorizedContext/AuthorizedContext";
import axios from "axios";
import { useEffect } from "react";

export const CurrentUser = createContext();
export default function CurrentUserProvider (props) {
    
    const {token} = useContext(AuthorizedContext)
    const [currentUserData, setCurrentUserData] = useState(null)

    async function callAPI() {
        await axios.get('https://route-posts.routemisr.com/users/profile-data',{
            headers:{
                token
            }
        })
        .then((response)=>{
            setCurrentUserData(response.data.data.user);
        })
    }

    useEffect(() => {
        if (token != false) {
            callAPI()
        }
    }, [token])
        
    return <CurrentUser.Provider value={{currentUserData}}>
        {props.children}
    </CurrentUser.Provider>
}