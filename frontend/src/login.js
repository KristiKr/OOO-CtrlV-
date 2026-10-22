import './App.css';
import kot from "./кот.jpg"

function login() {
  return (
    <div class="fon2">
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
