import React from 'react'
import { useState } from 'react'
import { Button, Form, FormGroup, Input } from 'reactstrap'

export const Login = ({setLoggedIn}) => {
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const handleSubmit =(e)=>{
        e.preventDefault()
        console.log(username, password);
        import.meta.env.VITE_USERNAME==username && import.meta.env.VITE_PW==password ? setLoggedIn(true) : setLoggedIn(false)


    }

    return (
        <div className='d-flex align-items-center justify-content-center'>
        <Form className='d-flex flex-column align-items-center gap-1 justify-content-center'>
            <h3>Bejelentkezés</h3>
            <FormGroup>
                <Input
                    placeholder="Username"
                    type="text"
                    value={username}
                    onChange={(e)=>setUsername(e.target.value)}
                />
            </FormGroup>
            {' '}
            <FormGroup>
                
                <Input
                    placeholder="Password"
                    type="password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                />
            </FormGroup>
            {' '}
            <Button onClick={handleSubmit} color='primary' style={{color:"#CAFFCA"}}>
                Login
            </Button>
        </Form>
        </div>
    )
}

