const container = document.getElementById('pokemon-container')

// Botones de paginacion
const firstBtn = document.getElementById('first')
const prevBtn = document.getElementById('prev')
const nextBtn = document.getElementById('next')
const lastBtn = document.getElementById('last')

// filtros
const nameInput = document.getElementById('nameFilter')
const idInput = document.getElementById('idFilter')
const typeSelect = document.getElementById('typeFilter')
const searchBtn= document.getElementById('searchBtn')
const clearnBtn = document.getElementById('clearnBtn')

let offset = 0;
const limit = 15;
let totalPokemons = 0;

async function getPokemons() {
    try {
        // Variable concatetion in get method example
        let url = `http://localhost:3000/api/pokemons?offset=${offset}&limit=${limit}`;
        if (nameInput.value.trim()) url += `&name=${nameInput.value.trim().toLowerCase()}`;
        if (idInput.value.trim()) url +=`&id=${idInput.value.trim().toLowerCase()}`;
        if (typeSelect.value.trim()) url += `&type=${typeSelect.value.trim().toLowerCase()}`;
        console.log('test')
        const res= await fetch(url);
        const data = await res.json();
        // console.log(data, 'd')
        if (!data.ok)  throw Error('Errorlo optener pokemon')
        totalPokemons = data.total;

        container.innerHTML = '';
        
        data.results.forEach(p => {
            let alreadyClicked = false;
            const card = document.createElement('div');
            card.className = 'bg-white shadow-lg rounded-2xl p-4 text-center hover:scale-105 transition-transform w-60 flex flex-col'
            card.innerHTML = `
                <img src="${p.sprite}" class="mx-auto w-32 h-32">
                <h2 class="text-xl font-semibold capitalized mt-2">${p.name}</h2>
                <p class="text-gray-600">Tipo: ${ p.types.map(t => t).join(', ')} </p>
            `;
            // Despues de crear cada tarjet, a cada una le agredo 
            // un evento de 'click' y una funcion de callback
            // en la linea 37, de define la variable alreadyClicked
            // la cual controla, que se va a mostrar en patalla para cada elemento tarjeta
            card.addEventListener('click', () => {
                // Improve functionality
                if (!alreadyClicked) {
        
                card.innerHTML = `
                    <img src="${p.sprite}" class="mx-auto w-32 h-32">
                    <h2 class="text-xl font-semibold capitalized mt-2">${p.name}</h2>
                    <p class="text-gray-600">Tipo: ${ p.types.map(t => t).join(', ')} </p>
                    <h3 class="text-xl font-semibold capitalized mt-2">More info:</h3>
                    <p><em class="p-2"><strong>Height:</strong>${p.height} decimetres</em></p>
                    <p><em class="p-2"><strong>Weight:</strong>${p.weight} hectograms</em></p>
                    <table class="border-1 border-black">
                        <tr class="border-1 border-black">
                            <th class="border-1 border-black pr-1 pl-1">${p.stats[0].name}</th>
                            <th class="border-1 border-black pr-1 pl-1">${p.stats[1].name}</th>
                            <th class="border-1 border-black pr-1 pl-1">${p.stats[2].name}</th>
                            <th class="border-1 border-black pr-1 pl-1">${p.stats[5].name}</th>
                        </tr>
                         <tr class="border-1 border-black">
                            <td class="border-1 border-black">${p.stats[0].points}</td> 
                            <td class="border-1 border-black">${p.stats[1].points}</td>     
                            <td class="border-1 border-black">${p.stats[2].points}</td>        
                            <td class="border-1 border-black">${p.stats[5].points}</td>                              
                        </tr>
                    </table>
                    <p>Click de nuevo para ocultar la informacion extra</p>
                `;
                   
                  alreadyClicked = true;
                } else {
                    card.innerHTML = `
                    <img src="${p.sprite}" class="mx-auto w-32 h-32">
                    <h2 class="text-xl font-semibold capitalized mt-2">${p.name}</h2>
                    <p class="text-gray-600">Tipo: ${ p.types.map(t => t).join(', ')} </p>`;
                    alreadyClicked = false;
                }                 
            })
            container.appendChild(card);
        });

        // Deshabiilitar botones
        prevBtn.disabled = offset === 0;
        nextBtn.disabled = offset + limit >=totalPokemons;
        firstBtn.disabled= offset === 0;
        lastBtn.disabled = offset + limit >= totalPokemons;
    } catch (error) {
        console.error(`Error al optener pokemon: ${error}`)
    }
}

prevBtn.addEventListener('click', () => {
   if (offset >= limit) {
    offset -=limit;
    getPokemons()
   }

})

nextBtn.addEventListener('click', () =>{
    offset += limit;
    getPokemons();
});

firstBtn.addEventListener('click', () => {
    offset = 0;
    getPokemons()
})

lastBtn.addEventListener('click', ()=> {
    offset = Math.floor((totalPokemons - 1) / limit) * limit;
    getPokemons();
})

searchBtn.addEventListener('click',() => {
    offset = 0;
    getPokemons()
})


clearnBtn.addEventListener('click', () => {
    nameInput.value = "";
    idInput.value = "";
    typeSelect.value = "";
    offset=0;
    getPokemons();
});

getPokemons();


// Al darle clic a un pokemon, shows individually  and it has to show more details