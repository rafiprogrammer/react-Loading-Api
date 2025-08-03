import { use } from "react"

export default function Users({fetchUser}){
    const user = use (fetchUser)
    return(
        <>
        <h2>Users: {user.length}</h2>
        </>
    )
}