import './App.css';
import './count-users.php'
import { useEffect, useState } from 'react';
import kot from "./котик.png"
import kotik from "./картинка.webp"

function Home() {
  const [count, setCount] = useState(null);

  useEffect(() => {
    // Имитация запроса к серверу
    setTimeout(() => setCount(Math.floor(Math.random() * 10) + 1), 500);
  }, []);

  return (
   <div class="fon3">
      <header class="home-str-head">
       <div >
         <a href="/home">
          <img class="photo-head" src={kot}/>
         </a>
       </div> 

        <form action="" method="get">
          <input name="s" placeholder="Найти обсуждение..." type="search"/>
          <button type="submit" class="search">Поиск</button>
        </form><br/>

        <a href="/" class="h-a">Главная</a>
        <a href="popular" class="h-a2">Популярное</a>
        <a href="about" class="h-a3">О нас</a> 

         <button type="submit" class="h-but2">
            <a href="/">зарегистрироваться</a>
          </button>

          <button class="h-but1">
            <a href="login">войти</a>
          </button>
      </header>

      <div >
         <img class="img-home" src={kotik}/>
         <button type="submit" class="post3">
            <a href='/posts'>+ Создать пост</a>
          </button>
       </div> 

       <div class="category">
           <h3>Категории</h3>
           <ul>
            <li><a href="topic1.html">Все темы</a></li>
            <li><a href="topic2.html">Учёба</a></li>
            <li><a href="topic3.html">Програмирование</a></li>
            <li><a href="topic4.html">Игры</a></li>
           </ul>
       </div>

        <div class="online-counter">
        Сейчас на сайте: <span id="users-count">{count}</span> человек
      </div>

    </div>
  );
}

export default Home;
