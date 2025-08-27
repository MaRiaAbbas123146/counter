import { useState } from 'react' //these are hooks ->actually a functions
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [counter, setCounter] = useState(10) //this will controll the UI updation by react

  //let counter = 15

  const addValue = () => {
    //counter = counter + 1
    // setCounter(counter + 1)
    if (counter < 20) setCounter(counter + 1); // our counter will not work for value greater than 20


  }

  const removeValue = () => {
    if (counter > 0) setCounter(counter - 1)
  }

  return (
    <>
      <h1>Chai aur react</h1>
      <h2>Counter value: {counter} </h2>

      <button style={{ color: 'green' }}
        onClick={addValue} 
      >Increase value {counter}</button>
      <br />
      <br />
      <button style={{ color: 'red' }}
        onClick={removeValue}
      >Decrease value {counter}</button>

    </>
  )
}

export default App
