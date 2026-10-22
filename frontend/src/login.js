import './App.css';
import kot from "./кот.jpg"
import kotik from "./котик.png"

function login() {
  return (
    <div class="fon2">
      <header class="home-str-head">
       <div >
         <a href="/home">
          <img class="photo-head" src={kotik}/>
         </a>       </div> 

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
      <div class="form-registration">
       <div class="photo">
         <img src={kot}/>
       </div>       
       <div class="reg">
          <h3>Вход</h3>
          <div class="form-group">
            <input type="text" id="name" required placeholder="Имя"></input>
          </div>

          <div class="form-group">
            <input type="password" id="password" required placeholder="Пароль"></input>
          </div>

          <button class="post2">
            <a>войти</a>
          </button>

          <div class="log">
            <p>Ты тут впервые? <br />
            Нажми <a href="/">сюда</a></p>
          </div>
       </div>
      </div>
  </div>
  );
}

export default login;
