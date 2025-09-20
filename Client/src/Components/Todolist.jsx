import { AiFillDelete } from "react-icons/ai"; 
import { AiFillEdit } from "react-icons/ai"; 
import React, { useEffect, useState } from 'react'




import axios from 'axios'
import { toast } from "react-toastify";



const Todolist = () => {
  const [todos, setTodos] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTodo, setCurrenttodo] = useState({ _id: null, message: '' });


  const getAlltodos = async () => {
    try {
      const response = await axios.get('http://localhost:8000/todolist/getall');
      setTodos(response.data.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    getAlltodos();
    console.log('this runs once when the components mounts.');

  }, []);


  //this euseeffect hook is an essential part of this react component.
  //  it is used to perform side effects in functional components, 
  // such as fetching data, subscribing to events, or manually updating the dom.


  // 

  const handleDelete = async (id) => {
    try {
      const result = await axios.delete(`http://localhost:8000/todolist/deletetodo/${id}`
      );
      if (result.data.success === 'deleted') {
        toast.success('todo deleted successfully');
        getAlltodos();
      }
    } catch (error) {
      console.error(error);
      toast.error('faild to delete todo');
    }
  };

  const handleEditingInputchange = (e) => {
    setCurrenttodo({ ...currentTodo, message: e.target.value });

  };

  //{ ...currenttodo } means "create a new object and copy all properties of currenttodo into it."

  //example workflow
  //initial state:

  //isEditing = false
  //currenttodo = { _id: null, message: '' }
  //the user is not editing any to-do yet.

  //user clicks the editing nutton for a to-do: let's say the user clicks the edit button for the to-do:

  //{ _id: '}

  const handleEdit = (todo) => {
    setIsEditing(true);
    setCurrenttodo({ _id: todo._id, message: todo.message });

  };

  const handleUpdate = async () => {
    //validate the message before updating

    if (currentTodo.message.length < 4 || currentTodo.message.length > 20) {
      toast.error('message must be between 4 and 20 charecters.');
      return; //block the update if validation fails
    }

    try {
      const result = await
        axios.put(`http://localhost:8000/todolist/updatetodo/${currentTodo._id}`, {
          message: currentTodo.message
        });


      if (result.data.success === 'updated') {
        toast.success('todo updated successfully!');
        console.log(result)
        getAlltodos();
        setIsEditing(false);
        setCurrenttodo({ _id: null, message: '' });
      }
    } catch (error) {
      console.error(error);
      toast.error('faild to update todo.');
    }
  };
  const handleCancelEdit = () => {
    setIsEditing(false);
    setCurrenttodo({ _id: null, message: '' });
  };

  return (
    <div>
      {isEditing ? (
      <div>
        <input
          type='text'
          value={currentTodo.message}
          onChange={handleEditingInputchange}
        />
        <button onClick={handleUpdate}>UPDATE</button>
        <button onClick={handleCancelEdit}>CANCEL</button>
      </div>
      ) : (
      <ul>
        {todos.map((todo) => (
          <li key={todo._id}>
            {todo.message}
            <AiFillEdit  ClassName="icon" onClick={() => handleEdit(todo)} />

            <AiFillDelete  ClassName="icon" onClick={() => handleDelete(todo._id)} />
          </li>
        ))}
       </ul>
  )}
  </div>
  );
};

export default Todolist;
