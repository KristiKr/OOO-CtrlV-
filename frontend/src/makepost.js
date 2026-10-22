import './App.css';

function makepost() {
  return (
    <div class="fon2">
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
