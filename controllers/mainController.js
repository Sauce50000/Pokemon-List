const pokemonModel = require('../models/pokemonModel');
const categoryModel = require('../models/categoryModel');

exports.homeGet = async (req, res) => {
  try {
    const pokemon = await pokemonModel.getAllPokemon();
    // console.log(pokemon);

    const categories = await categoryModel.getAllCategories();
    // console.log(categories);

    res.render('index', {
      title: 'MyPokemonList',
      pokemon,
      categories
    });
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to load homepage');
  }
};

exports.categoryPage = async (req, res) => {
  try {
    const categories = await categoryModel.getAllCategories();
    res.render('categories/categories', { title: 'Categories', categories });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }       
};

exports.pokemonPage = async (req, res) => {
  try {
    
    const pokemons = await pokemonModel.getAllPokemon();
    const categories = await categoryModel.getAllCategories();
    res.render('pokemons/pokemons', { title: 'Pokemons', pokemons, categories });

  } catch (error) {
    res.status(500).json({ error: error.message });
  } 
};
