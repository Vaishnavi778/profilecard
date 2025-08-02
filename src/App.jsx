import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="card">
      <img
        src="https://static.vecteezy.com/system/resources/previews/021/548/095/original/default-profile-picture-avatar-user-avatar-icon-person-icon-head-icon-profile-picture-icons-default-anonymous-user-male-and-female-businessman-photo-placeholder-social-network-avatar-portrait-free-vector.jpg"
        alt="Profile picture"
        className="profile-img"
      />
      <h2>Vaishnavi Goswami</h2>
      <p className="title">Full Stack Developer</p>
      <p>Creative and focused developer </p>
      <a href="goswamivaishnavi11@gmail.com">
        <button>Contact me</button>
      </a>
  </div>
  )
}

export default App
