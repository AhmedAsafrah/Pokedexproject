import { State } from "./state.js";

export async function commandExplore(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a location name to explore.");
    return;
  }

  const locationName = args[0];
  try {
    const locationDetails = await state.pokeAPI.fetchLocation(locationName);
    console.log(`Exploring ${locationName}...`);
    console.log("Found Pokemon:");
    for (const encounter of locationDetails.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  } catch (error) {
    console.log((error as Error).message);
  }
}
