import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import './App.css';
import kotik from "./котик.png";

function Popular() {
  const [posts, setPosts] = useState([]);
  const [searchParams] = useSearchParams();
  const query = (searchParams.get('s') || '').trim().toLowerCase();
  const user = localStorage.getItem('user');

  useEffect(() => {
    axios.get('http://localhost:3000/api/posts')
      .then(res => setPosts(res.data))
      .catch(err => console.error('Ошибка загрузки постов:', err));
  }, []);

  const filtered = query
    ? posts.filter(p =>
        (p.title || '').toLowerCase().includes(query) ||
        (p.content || '').toLowerCase().includes(query)
      )
    : posts;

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

      <h1>Популярные обсуждения{query ? `: поиск «${query}»` : ''}</h1>

      {filtered.length === 0 && <p>Ничего не найдено</p>}

      <div className="posts-list">
        {filtered.map(post => (
          <article className="card" key={post.posts_id}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>
            <p>Автор: {post.author_name || post.author_username} · Категория: {post.category_name}</p>
            <p>Комментариев: {post.comments_count} · Реакций: {post.reactions_count}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Popular;