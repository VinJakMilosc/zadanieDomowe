import { useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Lista zakópów</h1>
      <label for="text">dodaj rzecz: </label> <br />
      <input id="text" type="text" />
      <input id="dodaj" type="submit" />
      <h2>Lista:</h2>
      <ul id="list"></ul>
    </>
  );
}

export default App;
