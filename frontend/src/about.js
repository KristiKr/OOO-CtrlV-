
import './App.css';
import kotik from "./котик.png"

function about() {
  return (
   <div class="fon3">
      <header class="home-str-head">
       <div >
         <a href="/home">
          <img class="photo-head" src={kotik}/>
         </a>
       </div> 

        <form action="" method="get">
          <input name="s" placeholder="Найти обсуждение..." type="search"/>
          <button type="submit" class="search">Поиск</button>
        </form><br/>

        <a href="/home" class="h-a">Главная</a>
        <a href="popular" class="h-a2">Популярное</a>
        <a href="about" class="h-a3">О нас</a> 

         <button type="submit" class="h-but2">
            <a href="/">зарегистрироваться</a>
          </button>

          <button class="h-but1">
            <a href="login">войти</a>
          </button>
      </header>

        <h1>О нас</h1>

        <div class="students-grid">
            <article class="card">
                <h3>Хваткова Кристина</h3>
                <p>Любит фронтенд, занимается HTML/CSS/JS.</p>
            </article>

            <article class="card">
                <h3>Нохрина Екатерина</h3>
                <p>Занимается созданием БД, создаёт представления и хранимые функции.</p>
            </article>

            <article class="card">
                <h3>Шкуматова Олеся</h3>
                <p>Проектирование БД, создание дизайна для всех страниц сайта, помощь в создании БД</p>
            </article>
        </div>
    </div>
  );
}

export default about;
