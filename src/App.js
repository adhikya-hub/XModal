import Modal from './Modal';
import './App.css';
import { useState } from 'react';

function App() {
  const [isOpen,setIsOpen]=useState(false)
  return (
    <div className="App">
      <h1>User Details Modal</h1>
      <button onClick={()=>{setIsOpen(true)}}>Open Form</button>
      <Modal isOpen={isOpen} onClose={()=>{setIsOpen(false)}}/>
    </div>
  );
}

export default App;
