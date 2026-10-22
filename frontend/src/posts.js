import './App.css';

function posts() {
  return (
  <div class="fon">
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
