import { useEffect, useState } from 'react';
import './App.css';
import kotik from "./котик.png";

function Posts() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  return (
    <div className="fon">
      <header className="home-str-head">
        <div>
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

      <div className="form-posts">
        {user ? (
          <>
            <h3>Ты вошёл как {user.name || user.username}. Можно создать пост.</h3>
            <button className="post1">
              <a href="/makepost">Создать пост</a>
            </button>
          </>
        ) : (
          <>
            <h3>Чтобы создать пост, ты должен быть зарегистрирован</h3>
            <div>
              <button className="post1">
                <a href="/makepost">Я зарегистрирован(а)</a>
              </button>
              <button className="post2">
                <a href="/">Зарегистрироваться</a>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Posts;