import axios from "axios";
import { useState } from "react";

export default function AddTodo() {
    const [message, setmessage] = useState('');

    const CreateTodo = async () => {
        // validate message
        if (message === '' ) {
            toast.error('cannot add an empty message');
            return;
        }

        if (message.length <4 || message.length > 20) {
            toast.error('message must be between 4 and 20 characters');
            return;
        }
        try {
            const response = await axios.post('http://localhost:8000/todolist/',{
                message: message,
            });

            if (response.data.success === 'created') {
                window.location.reload();
            }
        } catch (error){
            console.log(error);
        }
    };

    return (
        <div className="container">
        {/*input for message*/}
        <input 
        type="text"
        placeholder="add tast here"
        onChange={(e) => setmessage(e.target.value)}
         />

         {/* add button */}
         <button onClick={CreateTodo} className="btn">
            Add
         </button>
         </div>
         
    );
}
