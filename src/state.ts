import { Interface } from "node:readline";
import { createInterface } from "readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import type { Pokemon } from "./pokeapi.js";

export type State = {

  readline: Interface;
  commands: Record<string, CLICommand>;
  pokeAPI: PokeAPI;
  nextLocationsURL: string | undefined;
  prevLocationsURL: string | undefined;
  caughtPokemon : Record<string, Pokemon>;
};

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export function initState(): State {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  const commands = getCommands();

  return {
    readline: rl,
    commands: commands,
    pokeAPI: new PokeAPI(),
    nextLocationsURL: undefined,
    prevLocationsURL: undefined,
    caughtPokemon: {},
  };
}
