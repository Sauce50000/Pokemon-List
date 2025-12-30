const supabase = require('../db/supabaseClient');

async function getAllCategories() {
    const { data: categories, error: categoriesError } = await supabase
        .from('categories')
        .select('*')
        .order('id', { ascending: true });
    if (categoriesError) {
        throw categoriesError;
    }
    return categories;
}

async function createCategory(name, description = null) {  // add description
    const { data, error } = await supabase
        .from('categories')
        .insert([{ name, description }])  // include description
        .select()
        .single();

    if (error) throw error;
    return data;
}

async function updateCategory(id, updates) {
    const { data, error } = await supabase
        .from('categories')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
}
//not used yet
async function getCategoryById(id) {
    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('id', id)
        .single();
    if (error) throw error;
    return data;
}

async function deleteCategory(id) {
    const { data, error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id)
        .select()
        .single();

    if (error) throw error;
    return data;
}

module.exports = {
    getAllCategories,
    createCategory,
    updateCategory,
    getCategoryById,
    deleteCategory
};