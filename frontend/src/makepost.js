import { useState } from 'react';
import axios from 'axios';

import './App.css';
import kotik from "./котик.png";

const categoryMap = {
  'обсуждения': 1,
  'новости': 2,
  'игры': 3,
  'музыка': 4,
  'фильмы': 5,
  'мемы': 6,
  'животные': 7,
  'другое': 8,
};

function Makepost() {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('');
  const [content, setContent] = useState('');
  const user = localStorage.getItem('user');

  const handlePublish = async () => {
    if (!title || !content) {
      alert('Заполни тему и текст');
      return;
    }

    const catId = Number(category) || categoryMap[category.trim().toLowerCase()] || 1;
    const userId = user ? JSON.parse(user).users_id : 1;

    try {
      await axios.post('http://localhost:3000/api/posts', {
        user_id: userId,
        category_id: catId,
        title,
        content,
      });
      alert('Пост создан');
    } catch (err) {
      alert(err.response?.data?.error || 'Ошибка создания поста');
    }
  };

  return (
    <div className="fon2">
      <header className="home-str-head">
       <div >
         <a href="/home">
          <img className="photo-head" src={kotik}/>
         </a>       </div> 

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
      <div className="form-makepost">       
          <h3>Создать пост</h3>
          <div className="form-group2">
            <input
              type="text"
              id="tema"
              required
              placeholder="Тема"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="form-group2">
            <input
              type="text"
              id="kategory"
              required
              placeholder="Категория"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            />
          </div>

          <div className="form-group2">
            <input
              type="text"
              className="komm"
              required
              placeholder="Введите текст:"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
          <button type="button" className="post2" onClick={handlePublish}>
            ОПУБЛИКОВАТЬ
          </button>
      </div>
    </div>
  );
}

export default Makepost;