import { useState } from "react";
import Button from "./Button";


export default function TaskItem({task, onDelete, onComplete, onEdit}){
    const [editing, setEditing] = useState(false);
    const [title, setTitle] = useState(task.title);
    const [description, SetDescription] = useState(task.description)

    const saveEdit = () => {
        onEdit(task.id, title, description);
        setEditing(false)
    }

    return(
        <>
            <div className="bg-white p-4 rounded-xl shadow-md border-1-4 transition border-blue-600 flex flex-col gap-3">

                {editing ? (
                    <>
                        <input 
                        className="border p-2 rounded" 
                        value={title}
                        onChange={(e)=> setTitle(e.target.value)}    
                        />

                        <textarea
                         className="border p-2 rounded"
                         value={description}
                         onChange={(e)=>SetDescription(e.target.value)}   
                        />

                        <Button onClick={saveEdit}>Save</Button>
                    </>
                ) : (
                    <>
                        <div className="flex items-center justify-between">
                            <h3 className={`text-lg font-semibold ${task.completed ? "line-through text-gray-500" : ""}`}>{task.title}</h3>

                            <div className="flex gap-2">
                                <Button onClick={()=> setEditing(true)} className="bg-yellow-500 hover:bg-yellow-600">Edit</Button>
                                <Button onClick={()=> onDelete(task.id)} className="bg-red-600 hover:bg-red-700">Delete</Button>
                            </div>
                        </div>

                        <p className="text-gray-600">{task.description}</p>

                        <Button onClick={()=>onComplete(task.id)} className={task.completed ? "bg-gray-600" : ""}>
                            {task.completed ? "Mark Pending" : "Mark Completed"}
                        </Button>
                    </>
                )}
            </div>
        </>
    )
}