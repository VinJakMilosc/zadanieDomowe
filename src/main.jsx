import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);

const input = document.getElementById('text');
const list = document.getElementById('list');
const addBtn = document.getElementById('dodaj');

function addItem() {
  if (input.value.trim() === '') return;

  const li = document.createElement('li');
  li.textContent = input.value;

  list.appendChild(li);
  input.value = '';
}

addBtn.addEventListener('click', addItem);

input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') addItem();
});
