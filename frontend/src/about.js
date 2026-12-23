import './App.css';
import kotik from "./котик.png"

function About() {
  const user = localStorage.getItem('user');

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

        <h1>О нас</h1>

        <div className="students-grid">
            <article className="card">
                <h3>Хваткова Кристина</h3>
                <p>Любит фронтенд, занимается HTML/CSS/JS.</p>
            </article>

            <article className="card">
                <h3>Нохрина Екатерина</h3>
                <p>Занимается созданием БД, создаёт представления и хранимые функции.</p>
            </article>

            <article className="card">
                <h3>Шкуматова Олеся</h3>
                <p>Проектирование БД, создание дизайна для всех страниц сайта, помощь в создании БД</p>
            </article>

            <article className="card">
                <h3>Лушин Дмитрий</h3>
                <p>Бэкенд: Express.js, REST API, работа с PostgreSQL.</p>
            </article>

            <article className="card">
                <h3>Акулов Захар</h3>
                <p>Бэкенд: слоистая архитектура, контроллеры, репозитории.</p>
            </article>
        </div>
    </div>
  );
}

export default About;