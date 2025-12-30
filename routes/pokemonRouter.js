const { Router } = require('express');
const { body } = require('express-validator');
const pokemonController = require('../controllers/pokemonController');
// const categoryController = require('../controllers/categoryController');

const router = Router();

router.post('/create',
    [
        body('name')
            .trim()
            .notEmpty().withMessage('Name is required')
            .isLength({ min: 2, max: 20 }).withMessage('Name must be at least 2 and at most 20 characters long'),
        
        body('categories')
            .isArray({ min: 1 })
            .withMessage('Select at least one type'),

        body('categories.*')
            .isInt()
            .withMessage('Invalid type')

    ]
    , pokemonController.create);

router.get('/view/:id', pokemonController.getById);
router.get('/update/:id', pokemonController.updateForm);

router.post('/update/:id', [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 2, max: 20 }).withMessage('Name must be at least 2 and at most 20 characters long'),
    body('categories')
        .isArray({ min: 1 })
        .withMessage('Select at least one type'),
    body('categories.*')
        .isInt()
        .withMessage('Invalid type')
            
], pokemonController.update);

//router.put('/pokemon/:id', pokemonController.update);
router.get('/delete/:id', pokemonController.delete);

module.exports = router;
