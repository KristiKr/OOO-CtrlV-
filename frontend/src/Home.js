import './App.css';
import kotik from "./котик.png"

function home() {
  return (
   <div class="fon3">
      <header class="home-str-head">
       <div >
         <img class="photo-head" src={kotik}/>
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
         <img src={kotik} width="70%" height="300px"/>
       </div> 
    </div>
  );
}

export default home;
