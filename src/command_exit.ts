import { createInterface } from "readline";

export async function commandExit(state: { readline: ReturnType<typeof createInterface> }) {
    console.log("Closing the Pokedex... Goodbye!")
    state.readline.close();
    process.exit(0);
} 