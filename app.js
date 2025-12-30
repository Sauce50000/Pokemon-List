require('dotenv').config();

const express = require('express');

const path = require('path');

const indexRouter = require('./routes/indexRouter');
const categoryRouter = require('./routes/categoryRouter');
const pokemonRouter = require('./routes/pokemonRouter');  

const supabase = require('./db/supabaseClient');

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const PORT = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use('/', indexRouter);
app.use('/categories', categoryRouter); //
app.use('/pokemons', pokemonRouter);

(async () => {
  try {
    // Test the connection by making a simple query
    const { data, error } = await supabase
      .from('pokemon')           // or 'categories' — any table that exists
      .select('id')
      .limit(1);                 // we don't need actual data, just test connection

    if (error) {
      throw error;
    }

    // If we get here → connection is good!
    console.log('✅ Connected to Supabase successfully!');

    // Now start the server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });

  } catch (err) {
    console.error('❌ Failed to connect to Supabase:', err.message);
    console.error('Make sure your SUPABASE_URL and SUPABASE_ANON_KEY are set correctly.');
    process.exit(1); // Exit the process if DB connection fails
  }
})();