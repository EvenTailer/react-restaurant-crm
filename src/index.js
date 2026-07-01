import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Находим тот самый <div id="root"> из index.html
const container = document.getElementById('root');

// Создаем корень React-приложения
const root = createRoot(container);

// Рендерим (отрисовываем) наш главный компонент App
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);