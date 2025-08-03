import { use } from "react"

export default function Friends({friendPromise}){
    const friend = use (friendPromise)
    console.log(friend)
    return(
        <div className="flex">
                        {/* <h3>Friends: {friend.length} </h3> */}

            <div className="gap">
                <h2>Name</h2>
        {
                friend.map(userss=> <li className="border2">{userss.name}</li>)
            }
            </div>
            
            <div className="gap">
                <h2>Email</h2>
                {
                friend.map(userss=> <li className="border2">{userss.email}</li>)
            }
            </div>
            <div className="gap">
                <h2>Body</h2>
                {
                friend.map(userss=> <li className="border2">{userss.body}</li>)
            }
            </div>
        
        </div>
    )
}