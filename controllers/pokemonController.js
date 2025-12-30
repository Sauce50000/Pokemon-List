const pokemonModel = require('../models/pokemonModel');
const categoryModel = require('../models/categoryModel');
// const pokemonCategoryModel = require('../models/pokemonCategoryModel');

exports.list = async (req, res) => {
  const pokemon = await pokemonModel.getAllPokemon();
  res.json(pokemon);
};

exports.getAll = async (req, res) => {
  try {
    const pokemons = await pokemonModel.getAllPokemon();
    // res.json(pokemon);
    res.status(200).render('pokemons/pokemon', { title: 'Pokemon', pokemons });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

//not sure if it gets used
exports.getById = async (req, res) => {
  try {
    const { id } = req.params;
    const pokemon = await pokemonModel.getPokemonbyId(id);
    const pokemonCategories = await pokemonModel.getCategoriesByPokemonId(id);
    console.log(pokemonCategories); //[ 1, 3, 7, 8 ]
    
    res.render('pokemons/view', { title: pokemon.name, pokemon, pokemonCategories });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.create = async (req, res) => {
  try {
    // console.log("🥀🥀🥀");
    const { name , categories } = req.body;
    const newPokemon = await pokemonModel.createPokemon(name);
    
    // if (categories && Array.isArray(categories)) {
    //   for (const categoryId of categories) {
    //     await pokemonModel.addPokemonToCategory(newPokemon.id, categoryId);
    //   }
    // }

    if (categories){
      const categoryIds = Array.isArray(categories) ? categories : [categories];
      await pokemonModel.addPokemonToCategories(newPokemon.id, categoryIds);
    }

    // res.status(201).json(newPokemon);
    res.redirect('/pokemons');

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.updateForm = async (req, res) => {
  try {
    const { id } = req.params;
    const pokemon = await pokemonModel.getPokemonbyId(id);
    const categories = await categoryModel.getAllCategories();
    const pokemonCategories = await pokemonModel.getCategoriesByPokemonId(id);
    res.render('pokemons/edit', { 
      title: 'Edit Pokemon', 
      pokemon, 
      categories, 
      pokemonCategories 
    });
  }
  catch (error) {
    res.status(500).json({ error: error.message + "from updateForm in pokemonController" });
  }
};

exports.update = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, categories } = req.body;
    const pokeupdates = { name };
    const cateupdates = { categories };
    // const updatedPokemon = await pokemonModel.updatePokemon(id, updates);
    await pokemonModel.updatePokemon(id, pokeupdates);
    await pokemonModel.updatePokemonCategories(id, categories);
    res.redirect('/pokemons');
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.delete = async (req, res) => {
  try {
    const { id } = req.params;
    await pokemonModel.deletePokemon(id);
    res.redirect('/pokemons');
  }
  catch (error) {
    res.status(500).json({ error: error.message + ' from delete function in pokemonController' });
  }
};

// module.exports = {
//   list: exports.list,
//   create: exports.create,
//   update: exports.update,
//   delete: exports.delete
// };