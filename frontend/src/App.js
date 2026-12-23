import './App.css';
import { Routes, Route, BrowserRouter } from 'react-router-dom';
import Home from './Home';
import Posts from './posts';
import Login from './login';
import Makepost from './makepost';
import Registration from './registration';
import About from './about';
import Popular from './Popular';
import Category from './Category';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/makepost" element={<Makepost />} />
        <Route path="/about" element={<About />} />
        <Route path="/popular" element={<Popular />} />
        <Route path="/category/:name" element={<Category />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;