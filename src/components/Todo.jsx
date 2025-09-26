import React from 'react'
//import { todosData } from '../data'
import { useState } from 'react'
import { Button, ListGroup, ListGroupItem, Spinner } from 'reactstrap'
import { FaCheck } from "react-icons/fa";
import { NewTodo } from './NewTodo';
import { TodoSummary } from './TodoSummary.jsx';
import { useEffect } from 'react';
import { addTodo, deleteTodo, getTodos, haveCompleted, removeEverything } from '../Utils.js';
import { FaC } from 'react-icons/fa6';


export const Todo = ({setLoggedIn}) => {
  const [todos, setTodos] = useState(null)
  

  useEffect(()=>{
    getTodos(setTodos)
  },[])

const handleDeleteAll=async()=> {
  await removeEverything()
  getTodos(setTodos)
}
 const handleAdd=async (task)=>{
    await addTodo(task)
    getTodos(setTodos)
 }
 const handleDone= async(id) =>{
  await haveCompleted(id)
  getTodos(setTodos)
 }
 const handleDelete=async(id)=>{
  await deleteTodo(id)//az adatbázisban megtörténik a módosítás
  getTodos(setTodos)
 }
  return (
    <div  style={{maxWidth:"600px", padding:"1rem"}}>
      
      <NewTodo handleAdd={handleAdd}/>
      <ListGroup >
        {!todos && <Spinner/>}
        {todos && todos.map(obj=><ListGroupItem key={obj.id} className='d-flex justify-content-between' style={{ padding:"5px", maxWidth:"600px"}}>
          <FaCheck onClick={()=>handleDone(obj.id)}  style={{color: obj.completed? "green" : "grey", fontSize:"2rem", alignItems:"center"}}/> 
          <div style={{textDecoration: obj.completed? "line-through" : "none", padding:"5px"}}> {obj.task}</div>
          <img onClick={()=>handleDelete(obj.id)} style={{width:"35px", height:"35px", alignItems:"center"}} src="https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/profile-icons/6212.jpg" alt="" />
        </ListGroupItem>)}
        
      </ListGroup>
          <div className='d-flex justify-content-center'>
          {/*<img onClick={()=>handleDeleteAll()} style={{width:"80px", height:"80px", margin:"10px"}} src="https://raw.communitydragon.org/latest/plugins/rcp-be-lol-game-data/global/default/v1/profile-icons/6212.jpg" alt="" />*/}
          </div>
          <div>
          {todos && <TodoSummary todos={todos}/>}
          </div>
          <Button onClick={()=>setLoggedIn(false)} color='alert' style={{position:"fixed", top:"5px", right:"5px",color:"#red"}}>
                Log out
            </Button>
    </div>
  )
}

