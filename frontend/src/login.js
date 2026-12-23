import { useState } from 'react';
import axios from 'axios';

import './App.css';
import kot from "./кот.jpg"
import kotik from "./котик.png"

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const user = localStorage.getItem('user');

  const handleLogin = async () => {
    try {
      const res = await axios.post('http://localhost:3000/api/users/login', {
        username,
        password,
      });
      localStorage.setItem('user', JSON.stringify(res.data));
      alert('Вход выполнен');
      window.location.href = '/home';
    } catch (err) {
      alert(err.response?.data?.error || 'Ошибка входа');
    }
  };

  return (
    <div className="fon2">
      <header className="home-str-head">
       <div >
         <a href="/home">
          <img className="photo-head" src={kotik}/>
         </a>       </div> 

        <form onSubmit={(e) => { e.preventDefault(); window.location.href = '/popular?s=' + encodeURIComponent(e.target.s.value); }}>
          <input name="s" placeholder="Найти обсуждение..." type="search"/>
          <button type="submit" className="search">Поиск</button>
        </form><br/>

        <a href="/home" className="h-a">Главная</a>
        <a href="/popular" className="h-a2">Популярное</a>
        <a href="/about" className="h-a3">О нас</a> 

        {user ? (
          <button
            type="button"
            className="h-but1"
            onClick={() => {
              localStorage.removeItem('user');
              window.location.href = '/home';
            }}
          >
            Выйти
          </button>
        ) : (
          <>
            <button type="submit" className="h-but2">
              <a href="/">Зарегистрироваться</a>
            </button>

            <button className="h-but1">
              <a href="/login">Войти</a>
            </button>
          </>
        )}
      </header>
      <div className="form-registration">
       <div className="photo">
         <img src={kot}/>
       </div>       
       <div className="reg">
          <h3>Вход</h3>
          <div className="form-group">
            <input
              type="text"
              id="name"
              required
              placeholder="Имя"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              id="password"
              required
              placeholder="Пароль"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button className="post2" type="button" onClick={handleLogin}>
            Войти
          </button>

          <div className="log">
            <p>Ты тут впервые? <br />
            Нажми <a href="/">сюда</a></p>
          </div>
       </div>
      </div>
  </div>
  );
}

export default Login;