import React from 'react'
import { useState } from 'react'
import { Button, Form, FormGroup, Input } from 'reactstrap'


export const NewTodo = ({handleAdd}) => {
    const [task,setTask]=useState("")
    const handleSubmit=()=>{
      handleAdd(task)
      setTask("")
    }
  return (
    <div>
      <Form className='d-flex align-items-center flex-column gap-1' style={{maxWidth:"600px"}}>
  <FormGroup style={{flex:1}}>
    <Input
      placeholder="New item"
      type="text"
      value={task}
      onChange={(e)=>setTask(e.target.value)}
    />
  </FormGroup>
  <FormGroup>
    <Button onClick={handleSubmit }>
        Add
    </Button>
  </FormGroup>
  </Form>
    </div>
  )
}

