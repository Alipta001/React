import { useState } from 'react'
import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'
import "bootstrap/dist/css/bootstrap.min.css"
import Increament from './hooks/useState/increament'
import UseStateColor from './hooks/useState/UseStateColor'
import ChangeColor from './hooks/useState/changeColor'
import TakeInput from './hooks/useState/takeInput'
import ChangeButtonColor from './hooks/useState/changeButtonColor'
import ToDoList from './hooks/useState/toDoList'
import Faq from './hooks/useState/faq'
import Mcq from './hooks/useState/MCQ/mcq'
function App() {
  return (
    <>
    {/* <ChangeColor/> */}
     {/* <TakeInput/>  */}
    {/* <ChangeButtonColor /> */}
    <ToDoList />
    {/* <Faq></Faq> */}
   {/*  <Mcq></Mcq> */}
    </>
  )
}

export default App
