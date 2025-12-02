import {BrowserRouter, Routes, Route, NavLink} from "react-router-dom"
import Dashboard from "./pages/Dashboard"
import Tasks from "./pages/Tasks"

function App() {

  return (
    <>
        <BrowserRouter>
          <div className="flex gap-6 p-4 bg-white shadow-md">
            <NavLink to="/dashboard" className="font-semibold">Dashboard</NavLink>
            <NavLink to="/tasks" className="font-semibold">Tasks</NavLink>
          </div>

          <Routes>
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/tasks" element={<Tasks/>}/>
          </Routes>
        </BrowserRouter>
    </>
  )
}

export default App
