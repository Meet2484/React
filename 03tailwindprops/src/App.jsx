import { useState } from 'react'
import './App.css'
import Card from './componenet/Card'

function App() {
  const[count, setCount] = useState(0)
  let myObj = {
    username: "Meet Patel",
    age: 21
  }
  return (
    <>
      <h1 className="text-4xl font-bold text-blck bg-green-400 rounded-md p-4 m-4">
        Tailwind v4 in React 🚀
      </h1>
      <Card className="p-4 m-4" channel="chaiaurcode" someObj = {myObj}/> 
      <Card className="p-4 m-4" channel="codewithharry" price="100"/>
    </>
  )
}

export default App
