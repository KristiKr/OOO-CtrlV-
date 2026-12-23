import { useState, useEffect } from 'react';
import './App.css';
import kotik from "./котик.png"

function Home() {
  const [count, setCount] = useState(null);
  const user = localStorage.getItem('user');

  useEffect(() => {
    setTimeout(() => setCount(Math.floor(Math.random() * 10) + 1), 500);
  }, []);

  return (
   <div className="fon3">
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

        <a href="/" className="h-a">Главная</a>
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

      <div >
         <img className="img-home" src={kotik}/>
         <button type="submit" className="post3">
            <a href='/posts'>+ Создать пост</a>
          </button>
       </div> 

       <div className="category">
           <h3>Категории</h3>
           <ul>
            <li><a href="/popular">Все темы</a></li>
            <li><a href="/category/Игры">Игры</a></li>
            <li><a href="/category/Музыка">Музыка</a></li>
            <li><a href="/category/Фильмы">Фильмы</a></li>
            <li><a href="/category/Обсуждения">Обсуждения</a></li>
           </ul>
       </div>

        <div className="online-counter">
        Сейчас на сайте: <span id="users-count">{count}</span> человек
      </div>

    </div>
  );
}

export default Home;