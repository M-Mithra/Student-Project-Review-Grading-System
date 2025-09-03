import React from 'react';
import { Routes, Route, Navigate } from "react-router-dom";
import Login from './pages/Login';
import IndexPage from './pages/IndexPage';
import Register from './pages/Register';
import EmailVerification from './pages/emailVerification';
import Project from './pages/Project';
import Explore from './pages/Explore';
import Error from './pages/Error';
import './App.css';
import { useAuthContext } from './hooks/useAuthcontext';
import TaskPage from './pages/TaskPage';
import TeamPage from './pages/TeamPage';

function App() {
  const { authLoading } = useAuthContext()
  const user=true

  return (
    <>
    {!authLoading && (
      <Routes>
        <Route path="/login" element={user ? <Navigate to ="/projects"/> : <Login />} />
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/projects" element={user ? <IndexPage /> : <Navigate to ="/login"/>} />
        <Route path="/register" element={user ? <Navigate to ="/projects"/> : <Register />} />
        <Route path="/register/emailverification" element={<EmailVerification />} />
        <Route path="/project/:projectName" element={user? <Project /> : <Navigate to = "/login"/>} />
        <Route path="/explore" element={user? <Explore /> : <Navigate to = "/login"/>} />
        <Route path="/project/:projectName/team/:teamName" element={user? <TeamPage /> : <Navigate to = "/login"/>} />
        <Route path="/project/:projectName/team/:teamName/task/:taskName" element={user? <TaskPage /> : <Navigate to = "/login"/>} />
        <Route path='*' element={<Error />} />
      </Routes>
    )}
    </>
  );
}

export default App;