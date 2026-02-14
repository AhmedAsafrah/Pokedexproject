
import {State} from "./state.js";

export async function commandMap(state: State) {
    const location = await state.pokeAPI.fetchLocations(state.nextLocationsURL);
    
    for (const loc of location.results) {
        console.log(loc.name);
    }
    state.nextLocationsURL = location.next ?? undefined;
    state.prevLocationsURL = location.previous ?? undefined;
}

export async function commandMapb(state: State) {
    if (state.prevLocationsURL === undefined) {
        console.log("you're on the first page");
        return;
    }
    const location = await state.pokeAPI.fetchLocations(state.prevLocationsURL);
    
    for (const loc of location.results) {
        console.log(loc.name);
    }
    state.nextLocationsURL = location.next ?? undefined;
    state.prevLocationsURL = location.previous ?? undefined;
}