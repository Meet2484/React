import Chai from "./chai"

function App() {
  const username = "Meet Patel"
  return (
    <>
     <Chai/>
     <h1>this will only return one element so the we write all the element inside the &lt;&gt;&lt;/&gt;</h1>
     <h2>{username}</h2>
    </>
  )
}

export default App
