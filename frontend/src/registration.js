import './App.css';
import kotik from "./котик.png"
import kot from "./кот.jpg"
import fon from "./фон.jpg"

function Registration() {
  return (
  <div class="fon2">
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
      <div class="form-registration">
       <div class="photo">
         <img src={kot}/>
       </div>       
       <div class="reg">
          <h3>Регистрация</h3>
          <div class="form-group">
            <input type="text" id="name" required placeholder="Имя"></input>
          </div>

          <div class="form-group">
            <input type="password" id="password" required placeholder="Пароль"></input>
          </div>

          <div class="form-group">
            <input type="password" id="password" required placeholder="Повторите пароль:"></input>
          </div>
          <button type="submit" class="post2">
            <a href="">зарегистрироваться</a>
          </button>
       </div>
      </div>
    </div>
  );
}

export default Registration;
