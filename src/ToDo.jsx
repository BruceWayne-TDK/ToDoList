import React, { useState } from 'react';

function ToDoList(){ 

    const [tasks ,setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    function handleInputChange(event){
            setNewTask(event.target.value);
    }

    function addTask() {
console.log("clicked");
        if( newTask !== ""){
        setTasks(t => [newTask, ...tasks]);
        setNewTask(""); } 
    }
     function deleteTask(index) {

        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);

    }
     function moveTaskUp(index) {

        if(index > 0 ){ 
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index-1]] =
             [updatedTasks[index-1], updatedTasks[index]];
             setTasks(updatedTasks);
        }
        
    }
     function moveTaskDown(index) {

        
        if(index < tasks.length - 1 ){ 
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index+1]] =
             [updatedTasks[index+1], updatedTasks[index]];
             setTasks(updatedTasks);
        }
        
    }



    return( <div className='todolist'>
        <h1> To Do List </h1>

        <div> 
            <input 
                type='text'
                placeholder='Enter new task'
                value={newTask}
                onChange={handleInputChange}/> 

            <button 
                className='addbutton' 
                onClick={addTask}> Add </button>
        </div>
        <ol> 
            {tasks.map((task, index) => 
            <li key={index}> 
                <span className='text'>{task}</span> 
                <button className='dltbtn'
                        onClick={() => deleteTask(index)}> Dlt </button>

                <button className='moveupbtn'
                        onClick={() =>moveTaskUp(index)}> UP </button>
                
                 <button className='movedownbtn'
                        onClick={() => moveTaskDown(index)}> DOWN </button>
            </li>)}
        </ol>
         </div>)
}

export default ToDoList