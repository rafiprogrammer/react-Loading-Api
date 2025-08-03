import { Suspense } from 'react'
import './App.css'
import Users from './api'
import Friends from './friends'
function App() {
  // Api Fetch 
  const fetchUser = fetch('https://jsonplaceholder.typicode.com/users')
  .then(res=>res.json())
  // Async Await fetch 
  const fetchFriends = async()=>{
    const res= await fetch('https://jsonplaceholder.typicode.com/comments');
    return res.json()

  }
      const friendPromise = fetchFriends()

  return (
    <>
     <h1>Api With Suspense</h1>
     <Suspense fallback={<p>Loading...</p>}>
    <Users fetchUser={fetchUser}></Users>
     </Suspense>


    <Suspense fallback={<h2>Loading...</h2>}></Suspense>

     <Suspense fallback={<h4>Loading...</h4>}>
      <Friends friendPromise={friendPromise}></Friends>
     </Suspense>
    </>
  )
}

export default App
