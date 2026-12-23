import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import './App.css';
import kotik from "./котик.png";

function Category() {
  const { name } = useParams();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const user = localStorage.getItem('user');

  useEffect(() => {
    setLoading(true);
    axios
      .get(`http://localhost:3000/api/posts/category/${encodeURIComponent(name)}`)
      .then((res) => setPosts(res.data))
      .catch((err) => console.error('Ошибка загрузки категории:', err))
      .finally(() => setLoading(false));
  }, [name]);

  return (
    <div className="fon3">
      <header className="home-str-head">
        <div>
          <a href="/home">
            <img className="photo-head" src={kotik}/>
          </a>
        </div>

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

      <h1>Категория: {name}</h1>

      {loading && <p>Загрузка...</p>}

      {!loading && posts.length === 0 && (
        <p>В этой категории пока нет постов.</p>
      )}

      <div className="posts-list">
        {posts.map((post) => (
          <article className="card" key={post.posts_id}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <p>
              Автор: {post.author_username} · Категория: {post.category_name}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Category;