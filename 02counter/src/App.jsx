// react is control the change in UI
import { useState } from 'react'  // hooks are come from that 
import './App.css'

function App() {
  // useState is one hook that update the value at the UI after changing that
  // here 5 is defaulte value of counter
  // counter is object and setcounter is function  
  // we can gave any name at counter and setcounter
  let [counter, setcounter] = useState(5)  // if we use const here then also it will work in same way
  // let counter = 5
  const addVal = () => {
    if(counter == 20){
      return 
    }
    counter = counter + 1;  // by this only update value but there is no update in UI so for this react's HOOK is use  
    setcounter(counter)  // by this setcounter function is call and update counter value by one on all UI
    console.log(counter)  // 
  }
  const decresVal = () => { 
    if(counter == 0){
      return 
    }
    setcounter(counter - 1)  // we can also use that technique
  // if we write in that way for decress the value more than one time then it will not work becaue react pass the value in the forma of baches so that this all will execute in same time so at output one one time it will executed
  //   setcounter(counter - 1)
  //   setcounter(counter - 1)
  //   setcounter(counter - 1)
  //   setcounter(counter - 1)

  // for decrees more then one time we this method
  // setcounter is also return one call back function so if we use that call back function then one function will executed then another so that all the function will run after another 
  // setcounter(prevcounter => prevcounter  - 1)   // this prevcounter is take the value of the current state
  // setcounter(prevcounter => prevcounter  - 1)
  // setcounter(prevcounter => prevcounter  - 1)
  // setcounter(prevcounter => prevcounter  - 1)
  }
  return (
    <>
      <h1>Chai or react</h1>
      <h2>Counter value: {counter}</h2>
      <button onClick={addVal}>Add value</button>
      <br />
      <br />
      <button onClick={decresVal}>Decres value</button>
    </>
  )
}

export default App
