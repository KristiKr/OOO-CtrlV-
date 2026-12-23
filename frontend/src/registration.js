import { useState } from 'react';
import axios from 'axios';

import './App.css';
import kotik from "./котик.png"
import kot from "./кот.jpg"

function Registration() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const user = localStorage.getItem('user');

  const handleRegister = async () => {
    if (!username || !password) {
      alert('Введи имя и пароль');
      return;
    }
    if (password !== password2) {
      alert('Пароли не совпадают');
      return;
    }

    try {
      const res = await axios.post('http://localhost:3000/api/users/register', {
        username,
        name: username,
        password,
      });
      localStorage.setItem('user', JSON.stringify(res.data));
      alert('Пользователь зарегистрирован');
      window.location.href = '/home';
    } catch (err) {
      alert(err.response?.data?.error || 'Ошибка регистрации');
    }
  };

  return (
    <div className="fon2">
      <header className="home-str-head">
       <div >
         <a href="/home">
          <img className="photo-head" src={kotik}/>
         </a>
       </div> 

        <form onSubmit={(e) => { e.preventDefault(); window.location.href = '/popular?s=' + encodeURIComponent(e.target.s.value); }}>
          <input name="s" placeholder="Найти обсуждение..." type="search"/>
          <button type="submit" className="search">Поиск</button>
        </form><br/>

        <a href="/home" className="h-a">Главная</a>
        <a href="/popular" className="h-a2">Популярное</a>
        <a href="/about" className="h-a3">О нас</a> 
 
 <button type="submit" className="h-but2">
          <a href="/">Зарегистрироваться</a>
        </button>

        <button className="h-but1">
          <a href="/login">Войти</a>
        </button>
        
      </header>
      <div className="form-registration">
       <div className="photo">
         <img src={kot}/>
       </div>       
       <div className="reg">
          <h3>Регистрация</h3>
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

          <div className="form-group">
            <input
              type="password"
              id="password2"
              required
              placeholder="Повтори пароль:"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
            />
          </div>
          <button type="button" className="post2" onClick={handleRegister}>
            зарегистрироваться
          </button>
       </div>
      </div>
    </div>
  );
}

export default Registration;