import useTasks from "../hooks/useTasks";
import Card from "../components/Card";

export default function Dashboard(){
    const {tasks} = useTasks();

    const total = tasks.length;
    const completed = tasks.filter((t)=>t.completed).length
    const pending = tasks.filter((t)=>t.completed).length


    return(
        <>
            <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card title="Total Tasks" value={total}/>
                <Card title="Completed Tasks" value={completed}/>
                <Card title="Pending Tasks" value={pending}/>
            </div>
        </>
    )
}