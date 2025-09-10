import React, { useContext } from 'react'
import { AuthorizedContext } from '../../Context/AuthorizedContext/AuthorizedContext'
import NotFound from '../../Pages/NotFound/NotFound';

export default function ProtectRoute({children,tokenRequired}) {

    let {token} = useContext(AuthorizedContext);
    if (token && tokenRequired) {
        return children
    }else if (! (token || tokenRequired) ){
        return children
    }
    return <NotFound/>
}
