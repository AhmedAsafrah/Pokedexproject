import { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a Pokemon name to catch.");
    return;
  }

  const pokemonName = args[0];
  try {
    const pokemonDetails = await state.pokeAPI.fetchPokemon(pokemonName);
    console.log(`Throwing a Pokeball at ${pokemonName}...`);

    const chance = Math.random() * pokemonDetails.base_experience;

    if (chance < 50) {
      console.log(`Congratulations! You caught ${pokemonName}!`);
      state.caughtPokemon[pokemonName] = pokemonDetails;
    } else {
      console.log(`${pokemonName} escaped! Better luck next time.`);
    }
  } catch (error) {
    console.log((error as Error).message);
  }
}
