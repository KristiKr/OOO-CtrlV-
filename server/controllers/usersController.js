const usersRepo = require('../repositories/usersRepo');

async function getAllUsers(req, res, next) {
  try {
    const users = await usersRepo.findAllUsers();
    res.json(users);
  } catch (err) {
    next(err);
  }
}

async function register(req, res, next) {
  try {
    const { username, name, password } = req.body;

    if (!username || !name || !password) {
      return res
        .status(400)
        .json({ error: 'username, name и password обязательны' });
    }

    const user = await usersRepo.registerUser({ username, name, password });
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
}

async function login(req, res, next) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res
        .status(400)
        .json({ error: 'username и password обязательны' });
    }

    const user = await usersRepo.loginUser({ username, password });

    if (!user) {
      return res.status(401).json({ error: 'Неверный логин или пароль' });
    }

    res.json(user);
  } catch (err) {
    next(err);
  }
}

async function getActivity(req, res, next) {
  try {
    const { username } = req.params;
    const activity = await usersRepo.getUserActivity(username);

    if (!activity) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }

    res.json(activity);
  } catch (err) {
    next(err);
  }
}

async function getUserPosts(req, res, next) {
  try {
    const userId = Number(req.params.id);

    if (Number.isNaN(userId)) {
      return res.status(400).json({ error: 'Некорректный id пользователя' });
    }

    const posts = await usersRepo.getPostsByUser(userId);
    res.json(posts);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllUsers,
  register,
  login,
  getActivity,
  getUserPosts,
};