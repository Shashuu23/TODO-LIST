import React from 'react'
import Header from './Components/Header';
import AddTodo from './Components/AddTodo';
import Todolist from './Components/Todolist';
import { ToastContainer } from 'react-toastify';
// App.jsx
import './App.css';









export default function App() {
  return (
    <>
    <Header/>
    <AddTodo/>
    <Todolist/>
    <ToastContainer/>

    
    </>
  )
}

