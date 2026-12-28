import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState("Shubh")
  if (count !== "Shubh") {
    setCount("Test PR Branch")
  }

  return (
    <>
      <h1>Github actions with react</h1>
      <h2>Code written by Shubh</h2>
      <h2>Code written by Test PR Branch</h2>
      <h2>Code written by Another Contributor {count} to test eslint</h2>
      <h3>Deployment Status: Successful</h3>
    </>
  )
}

export default App
