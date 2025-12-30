const categoryModel = require('../models/categoryModel');

async function getAll(req, res) {
    try {
        const categories = await categoryModel.getAllCategories();
       // res.status(200).json(categories);
        res.status(200).render('categories/categories', { title: 'Categories', categories });
    } catch (error) {
        res.status(500).json({ error: error.message });
        // res.status(500).json({ error: error.message });
    }
}

async function create(req, res) {
    try {
        const { name, description } = req.body;
        const newCategory = await categoryModel.createCategory(name, description);
        // res.redirect('back'); //kam garena
        res.redirect('/categories');
    } catch (error) {
        res.status(500).json({ error: error.message + 'from create function category controller'});
    }
}

async function updateForm(req, res) {
    try {
        const { id } = req.params;
        const category = await categoryModel.getCategoryById(id);
        res.render('categories/edit', { title: 'Edit Category' , category});
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
async function update(req, res) {
    try {
        const { id } = req.params;
        const { name, description } = req.body;
        const updates = { name, description };
        const updatedCategory = await categoryModel.updateCategory(id, updates);
        res.redirect('/categories');
    } catch (error) {
        res.status(500).json({ error: error.message  + "update function category controller" });
    }
}

async function deleteCategory(req, res) {
    try {
        const { id } = req.params;
        await categoryModel.deleteCategory(id);
        res.redirect('/categories');
    } catch (error) {
        res.status(500).json({ error: error.message + ' from deleteCategory function category controller' });
    }
}

module.exports = {
    getAll,
    create,
    updateForm,
    update,
    deleteCategory
};
