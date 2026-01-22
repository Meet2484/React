import React,{ StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

function MyApp(){
  return (
    <div>
      <h1>This is MyApp function</h1>
    </div>
  )
}

// const reactElement = {
//     type: 'a',
//     props: {
//         href: 'https://google.com',
//         target: '_blank'
//     },
//     Child: 'Click me to visit.'
// }

const anotherUser = "AnotherUser is Here"

const reactElement = React.createElement(
  'a',
  {href: 'https://google.com',target: '_blank'},
  'Click me to visit.',
  anotherUser
)

const anotherElement = (
  <a href="https://google.com" target='_blank'>Visit google</a>
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <MyApp/> {/*this is also write as {MyApp()} beacuse it is also a function */}
    {anotherElement}  {/*by this we can rendar variable */}
    {reactElement}   
  </StrictMode>,
)
