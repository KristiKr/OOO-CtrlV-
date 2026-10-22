import './App.css';
import kotik from "./котик.png"

function posts() {
  return (
  <div class="fon">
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
      <div class="form-posts">
       <h3>Чтобы создать пост, ты должен быть зарегистрирован</h3>
       <div>
            <button class="post1">
                <a href="makepost">я зарегистрирован(а)</a>
            </button>
            <button class="post2">
                <a href="/">зарегистрироваться</a>
            </button>
       </div>
      </div>
  </div>
  );
}

export default posts;
