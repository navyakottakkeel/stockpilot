import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const appName: string = 'Stockpilot';
  const total: number = 120;
  const isReady: boolean = true;
    return (
   <div>
      <h1>{appName}</h1>
      <p>Total : {total}</p>
      <p>isReady : {isReady ? 'Ready':'NotReady'}</p>
   </div>
  )
}

export default App
