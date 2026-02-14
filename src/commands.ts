
import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import type { CLICommand } from "./state.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_map.js";
import { commandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    exit: {
      name: "exit",
      description: "Exits the Pokedex",
      callback: commandExit,
    },
    help: {
        name: "help",
        description: "Lists all available commands",
        callback: commandHelp,
    },
    map: {
        name: "map",
        description: "Displays the current map",
        callback: commandMap,
    },
    mapb: {
        name: "mapb",
        description: "Displays the previous 20 location areas",
        callback: commandMapb,
    },
    explore: {
        name: "explore",
        description: "Explores a location and lists the Pokemon found there. Usage: explore <location_name>",
        callback: commandExplore,
    },
    catch: {
        name: "catch",
        description: "Catches a Pokemon. Usage: catch <pokemon_name>",
        callback: commandCatch,
    }
  };
}