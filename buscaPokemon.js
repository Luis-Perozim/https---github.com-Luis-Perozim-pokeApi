const express = require('express');
const fetch = (...args) => import('node-fetch').then(mod => mod.default(...args));
const app = express();

app.use(express.json());

app.post('/get_mandados', async (req, res) => {

    const pokemonNome = req.query.pokemon;
    const info = await getPokemon(pokemonNome);
            res.json({
            message: 'Rota acessada com sucesso',
            pokemon: info.nome,
            moves: info.moves[0],
            sprite: info.sprite
        });
    });

    
    
    async function getPokemon(pokemonNome) {
        url = 'https://pokeapi.co/api/v2/pokemon/' + pokemonNome;
        const response = await fetch(url);
        const data = await response.json();
        const moves = data.moves.map(move => move.move.name);
        const sprite = data.sprites.front_default;

        return {
            nome: data.name,
            moves: moves,
            sprite: sprite
        }
    }

const PORT = 3000;
app.listen(PORT, () => {
  console.log(Servidor rodando na porta ${PORT});
});