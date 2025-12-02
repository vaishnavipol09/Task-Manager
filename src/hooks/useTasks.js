import { use, useEffect, useState } from "react";

export default function useTasks(){
    const [tasks, setTasks] = useState([])

    useEffect(()=>{
        const saved = JSON.parse(localStorage.getItem("tasks")) || [];
        setTasks(saved);
    },[]);

    useEffect(()=>{
        localStorage.setItem("tasks" , JSON.stringify(tasks))
    }, [tasks])

    const addTask = (title, description)=>{
        setTasks([
            ...tasks,
            {id: Date.now(), title, description, completed: false},
        ])
    }

    const deleteTask = (id)=>{
        setTasks(tasks.filter((t)=> t.id !== id));
    };

    const toggleComplete = (id)=>{
        setTasks(
            tasks.map((t)=> t.id === id ? {...t, completed: !t.completed} : t)
        )
    }

    const editTask = (id, title, description)=>{
        setTasks(
            tasks.map((t)=> t.id === id ? {...t, title, description} : t)
        )
    }

    return {tasks, addTask, deleteTask, toggleComplete, editTask}
}