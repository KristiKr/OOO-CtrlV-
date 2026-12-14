import './App.css';
<<<<<<< HEAD
import kotik from "./котик.jpg"
=======
import kotik from "./котик.png"
>>>>>>> bc768c73a6757f49e881f50bfd2dcd07469b7b1d

function makepost() {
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
      <div class="form-makepost">       
          <h3>создать пост</h3>
          <div class="form-group2">
            <input type="text" id="tema" required placeholder="Тема"></input>
          </div>

          <div class="form-group2">
            <input type="text" id="kategory" required placeholder="Категория"></input>
          </div>

          <div class="form-group2">
            <input type="text" class="komm" required placeholder="Введите текст:"></input>
          </div>
          <button class="post2">
            <a>ОПУБЛИКОВАТЬ</a>
          </button>
      </div>
    </div>
  );
}

export default makepost;
