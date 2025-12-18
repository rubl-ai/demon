import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [email, setEmail] = useState('admin@test.com');
  const [password, setPassword] = useState('admin123');
  const [news, setNews] = useState([]);
  const [message, setMessage] = useState('');

  // Получить новости при загрузке
  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/news');
      setNews(res.data);
    } catch (err) {
      setMessage('Ошибка загрузки новостей');
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      setMessage('Вход выполнен! Токен: ' + res.data.token.slice(0, 20) + '...');
    } catch (err) {
      setMessage('Ошибка входа');
    }
  };

  return (
    <div className="App">
      <h1>Мой веб-проект</h1>
      
      <form onSubmit={handleLogin}>
        <input value={email} onChange={e => setEmail(e.target.value)} />
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button>Войти</button>
      </form>

      {message && <p>{message}</p>}

      <h2>Новости:</h2>
      {news.length === 0 ? (
        <p>Новостей нет</p>
      ) : (
        news.map(item => (
          <div key={item._id}>
            <h3>{item.title}</h3>
            <p>{item.content}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;