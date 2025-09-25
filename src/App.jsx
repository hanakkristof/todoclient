import { useState } from 'react'
import './App.css'
import {Todo} from "./components/Todo"
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [isLoggedIn, setLoggedIn] = useState(true)

  return (
    <div className='d-flex justify-content-center flex-direction-column align-items-center'>
      {isLoggedIn && <Todo/>}
    </div>
  )
}

export default App
