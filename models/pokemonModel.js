const supabase = require('../db/supabaseClient');

async function getAllPokemon() {
    const { data: pokemons, error: pokemonError } = await supabase
        .from('pokemon')
        .select('*')
        .order('id', { ascending: true });
    if (pokemonError) {
        throw pokemonError;
    }
    return pokemons;
}

async function getPokemonbyId(id) {
    const { data, error } = await supabase
        .from('pokemon')
        .select('*')
        .eq('id', id)
        .single();

    if (error) throw error;
    return data;
}

async function createPokemon(name) {
    const { data, error } = await supabase
        .from('pokemon')
        .insert([{ name }])
        .select()
        .single();
    if (error) throw error;
    return data;
}

async function getCategoriesByPokemonId(pokemonId) {
    const { data, error } = await supabase
        .from('pokemon_categories')
        .select(`
            categories(
                id,
                name
            )
        `)
        .eq('pokemon_id', pokemonId);
    if (error) throw error;
    return data.map(row => row.categories);
}

async function addPokemonToCategories(pokemonId, categoryIds) {
    const rows = categoryIds.map(categoryId => ({
        pokemon_id: pokemonId,
        category_id: categoryId
    }));

    const { error } = await supabase
        .from('pokemon_categories')
        .insert(rows);
    if (error) throw error;

}

async function updatePokemon(id, updates) {
    const { data, error } = await supabase
        .from('pokemon')
        .update(updates)
        .eq('id', id)
        .select()
        .single();
    if (error) throw error;
    return data;
}
async function updatePokemonCategories(pokemonId, categoryIds) {
    // First, delete existing categories for the Pokémon
    const { error: deleteError } = await supabase
        .from('pokemon_categories')
        .delete()
        .eq('pokemon_id', pokemonId);
    if (deleteError) throw deleteError;
    // Then, add the new categories
    await addPokemonToCategories(pokemonId, categoryIds);
}
async function deletePokemon(id) {
    const { data, error } = await supabase
        .from('pokemon')
        .delete()
        .eq('id', id)
        .select()
        .single();
    if (error) throw error;
    return data;
}

// async function createPokemon(name, categoryId) { //preety sure this wont work like i'm thinking in my mind
//     const { error } = await supabase
//         .from('pokemon')
//         .insert([{ name, category_id: categoryId }]);
//     if (error) {
//         throw error;
//     }
// }

module.exports = {
    getAllPokemon,
    getPokemonbyId,
    createPokemon,
    getCategoriesByPokemonId,
    addPokemonToCategories,
    updatePokemon,
    updatePokemonCategories,
    deletePokemon
};