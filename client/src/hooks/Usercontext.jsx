import {createContext, useState} from 'react'

const Usercontext = createContext();


export const Userprovider = ({children}) => {

    const [user, setUser]  = useState(null)

    return(
        <Usercontext.Provider value = {{user, setUser}}>
            {children}
        </Usercontext.Provider>
    )

}


export default Usercontext