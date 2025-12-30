const { Router } = require('express');
const mainController = require('../controllers/mainController');


const router = Router();

router.get('/', mainController.homeGet);
router.get('/categories', mainController.categoryPage);
router.get('/pokemons', mainController.pokemonPage);

module.exports = router;
