// This file will handle the request, I make to the pockemon api
                        //(Request, response)
export const getPokemons = async (req, res) => {
    try {
        // Pagination to get a small chunk since
        // Getting all of the data would take too long
        // And also it is better to show a small amount 
        // of elements instead of the whole thing
        const limit = parseInt(req.query.limit) || 15;
        const offset = parseInt(req.query.offset) || 0;
        const { name, id, type } = req.query;

        // Getting a pokemon base info
        //  console.log('t4') 
        const fetchPokemon = async (indentifier) => {      
            // console.log('t2')      
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${indentifier.toLowerCase()}`);
            
        
            if (!response.ok) throw new Error('Pokemon no encontrado');
            const data = await response.json();
      
            return {
                id: data.id,
                name: data.name,
                sprite: data.sprites.other['official-artwork'].front_default,
                types: data.types.map(t => t.type.name),

                // Debido a la tarea que me pide sacar tres
                // Datos mas del pokemon, considerando que data
                // ya incluye la informacion individual de cada 
                // pokemon, decidi extraer la altura, peso y estadisticas
                height:data.height,
                weight:data.weight,
                stats: data.stats.map(stat => {return {name:stat.stat.name, points:stat.base_stat}}) 
            };
        };
        // console.log('t5') 
        // Fiter by id or name
        if (id || name) {
            const query = id || name;
            const pokemon = await fetchPokemon(query)
            return res.json({ok:true, results: [pokemon]})
        }

        // Filter by type
        if (type) {
        
            const typeRes = await fetch(`https://pokeapi.co/api/v2/type/${type.toLowerCase()}`);           
            if(!typeRes.ok) throw new Error('Tipo no encontrado')
            const typeData = await typeRes.json();
            // console.log(typeData, 't6')

            const pokemonsSlice = typeData.pokemon.slice(offset, offset + limit);
            const results = await Promise.all(
                pokemonsSlice.map(p => fetchPokemon(p.pokemon.name))
            );
            // console.log(results, 'R')
            return res.json(
                {
                    ok:true,
                    total: typeData.pokemon.length,
                    offset,
                    limit,
                    results
                }
            );
        }

        // Getting paged pokemons
        const listRes = await fetch(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
        const listData = await listRes.json();

        const results = await Promise.all(
            listData.results.map( p =>  fetchPokemon(p.name))
        );

        return res.json( {
            ok: true,
            offset,
            limit,
            total: listData.count,
            next: listData.next,
            previous: listData.previous,
            results
        })

    } catch (error) {
        // console.log(`${error.message}`)
        res.status(500).json({ok: false, message: error.message})
    }
}