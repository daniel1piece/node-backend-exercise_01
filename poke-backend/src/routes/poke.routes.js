import { Router } from "express";
import { getPokemons } from "../controllers/poke.controller.js";

const prouter = Router();
// Using the controller to take the lead once Im on the /pokemon route
// Route (the controller will take the data and process it)
prouter.get('/pokemons', getPokemons);

export default prouter;