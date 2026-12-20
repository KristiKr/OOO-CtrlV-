const dictsRepo = require('../repositories/dictsRepo');

async function getCategories(req, res, next) {
  try {
    const categories = await dictsRepo.getCategories();
    res.json(categories);
  } catch (err) {
    next(err);
  }
}

async function getReactionTypes(req, res, next) {
  try {
    const types = await dictsRepo.getReactionTypes();
    res.json(types);
  } catch (err) {
    next(err);
  }
}

module.exports = { getCategories, getReactionTypes };