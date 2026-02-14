import { State } from "./state.js";

export function cleanInput(input: string): string[] {
  const cleanedInput = input.trim().toLowerCase().split(/\s+/);
  return cleanedInput;
}

export async function startREPL(state:State) {
  const reader = state.readline;
  reader.prompt();
  reader.on("line", async (input) => {
    const cleanedInput = cleanInput(input);
    const commandName = cleanedInput[0];
    const command = state.commands[commandName];
    if (cleanedInput[0] === "") {
      reader.prompt();
      return;
    } else {
      if (command) {
        try {
          await command.callback(state, ...cleanedInput.slice(1));
          reader.prompt();
        } catch (e) {
          console.log(e);
          reader.prompt();
        }
      } else {
        console.log(`Unknown command`);
        reader.prompt();
      }
    }
  });
}
