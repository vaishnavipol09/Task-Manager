import { useState } from "react";
import useTasks from "../hooks/useTasks";
import TaskItem from "../components/TaskItem";
import Input from "../components/Input";
import Button from "../components/Button";


export default function Tasks(){
    const {tasks, addTask, deleteTask, toggleComplete, editTask} = useTasks()

    const [title, setTitle] = useState("");
    const [description, SetDescription] = useState("");
    const [filter, setFilter] = useState("all")

    const filteredTasks = tasks.filter((t)=>{
        if(filter === "completed") return t.completed;
        if(filter === "pending") return !t.completed;
        return true;
    })

    const handleAdd = () =>{
        if(!title.trim()) return alert("Title is required")
            addTask(title, description);
            setTitle("");
            SetDescription("");
    }

    return(
        <>
            <div className="p-6 max-w-3xl mx-auto flex flex-col gap-6">

                {/* Add Task Form */}
                <div className="bg-white p-6 rounded-xl shadow-md flex flex-col gap-4">
                    <h2 className="text-xl font-bold">Add New Task</h2>

                    <Input label="Title" value={title} onChange={setTitle}/>
                    <Input label="Description" value={description} onChange={SetDescription}/>

                    <Button onClick={handleAdd}>Add Task</Button>
                </div>


                {/* Task Filters */}
                <div className="flex gap-4">
                    {["all", "completed", "pending"].map((f)=>(
                        <button 
                        key={f}
                        onClick={()=>setFilter(f)}
                        className={`px-4 py-2 rounded-lg border ${filter===f ? "bg-blue-600 text-white" : "bg-white"}`}
                        >
                        </button>
                    ))}
                </div>


                {/* Task List */}
                <div className="flex flex-col gap-4">
                    {filteredTasks.length===0? (
                        <p className="text-gray-500 text-center">No Tasks found</p>
                    ) : (
                        filteredTasks.map((task)=>(
                            <TaskItem
                                key={task.id}
                                task={task}
                                onDelete={deleteTask}
                                onComplete={toggleComplete}
                                onEdit={editTask}
                            />
                        ))
                    )}
                </div>

            </div>
        </>
    )
}