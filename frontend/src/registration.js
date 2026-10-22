import './App.css';
import kotik from "./котик.png"

function Registration() {
  return (
  <div class="fon2">
      <div class="form-registration">
       <div class="photo">
         <img src={kotik}/>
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
            <a>зарегистрироваться</a>
          </button>
       </div>
      </div>
  </div>
  );
}

export default Registration;
