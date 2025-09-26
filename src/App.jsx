import { useState } from 'react'
import './App.css'
import {Todo} from "./components/Todo"
import 'bootstrap/dist/css/bootstrap.min.css';
import { Login } from './components/Login';

function App() {
  const [isLoggedIn, setLoggedIn] = useState(false)

  return (
    <div className='d-flex justify-content-center flex-direction-column align-items-center'>
      {isLoggedIn ? <Todo setLoggedIn={setLoggedIn}/> : <Login setLoggedIn={setLoggedIn}/>}
    </div>
  )
}

export default App
