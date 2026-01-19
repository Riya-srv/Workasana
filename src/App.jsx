import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import './App.css'
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from './pages/Dashboard';
import Projects from "./pages/Projects";
import Teams from "./pages/Teams"
import TeamDetails from "./pages/TeamDetails";
import TaskDetails from './pages/TaskDetails';
import Reports from "./pages/Reports"
import Settings from './pages/Settings';
import { ToastContainer } from 'react-toastify';

function App() {

  return (
    <>
 <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />}/>
        <Route path="/team" element={<Teams />}/>
        <Route path="/teams/:id" element={<TeamDetails />}/>
        <Route path="/tasks/:id" element={<TaskDetails />}/>
        <Route path="/reports" element={<Reports />}/>
        <Route path="/settings" element={<Settings />}/>
        <Route path="*" element={<Login />} />
      </Routes>
      <ToastContainer position="bottom-right" autoClose={2000} />
    </Router>
    </>
  )
}

export default App
