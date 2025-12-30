const { Router } = require('express');
const { body } = require('express-validator');
const categoryController = require('../controllers/categoryController');

const router = Router();

router.post('/create',
    [
        body('name')
            .trim()
            .notEmpty().withMessage('Name is required')
            .isLength({ min: 2, max: 100 }).withMessage('Name must be at least 2 and at most 100 characters long'),
        body('description')
            .optional()
            .trim()
            .isLength({ max: 255 }).withMessage('Description must be at most 255 characters long')
    ]
    , categoryController.create
);
router.get('/update/:id', categoryController.updateForm);
router.post('/update/:id', [
    body('name')
        .trim()
        .notEmpty().withMessage('Name is required')
        .isLength({ min: 2, max: 100 }).withMessage('Name must be at least 2 and at most 100 characters long'),
    body('description')
        .optional()
        .trim()
        .isLength({ max: 255 }).withMessage('Description must be at most 255 characters long')
], categoryController.update);

router.get('/delete/:id', categoryController.deleteCategory);
module.exports = router;