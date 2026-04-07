import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
// import './App.css'
import "./component/Todolist";
import TodoList from './component/Todolist.jsx'
import LoginPage from "./page/LoginPage.jsx"
import RegisterPage from './page/RegisterPage.jsx';
import DashboardPage from './page/DashboardPage.jsx';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// function CallName(props) {  // props atau property
//   return (
//   <>
//   <h1>Panggil Aku {props.name},</h1>
//   <p>alamatt aku {props.address}</p>
//   <p>Jenis kelamin {props.gender}</p>
//   </>
//   );

// }

// function User({ user }) {
//   return (
//     <>
//     <h1>Name {user.name}</h1>
//     <p>Phone {user.phone}</p>
//     </>
//   )
// }

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/dashboard" element={<DashboardPage />}></Route>
      </Routes>
    </Router>
  );
}

export default App;
