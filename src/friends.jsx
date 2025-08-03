import { use } from "react"

export default function Friends({friendPromise}){
    const friend = use (friendPromise)
    return(
        <div>
            <h3>Friends: {friend.length} </h3>
        </div>
    )
}