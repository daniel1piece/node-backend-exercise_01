import express from 'express';
import cors from 'cors' // this library is useful to avoid issues with the comunication in between frotend & backed
                        // For example backed and fronted can be in different servers so that this library helps with that. 
import router from './src/routes/poke.routes.js';

const app = express();
const PORT = 3000;
const API_BASE = 'https://pokeapi.co/api/v2';

app.use(cors());
app.use(express.json()); // defining the format, we will be using for comunicating

// Using the route we already decined in src
app.use('/api', router)

// Here we're asking the app to listen to the port 3000, we run the server on npm run dev
app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});