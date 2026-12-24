import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>Github actions with react</h1>
      <h2>Code written by Shubh</h2>
      <h2>Code written by Test PR Branch</h2>
      <h2>Code written by Another Contributor to test eslint</h2>
    </>
  )
}

export default App
