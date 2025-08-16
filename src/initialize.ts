import { createInterface } from "readline";
import commands from "./commands";
import { Command } from "./types";

const initialize = () => {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Input a command > ",
  });

  rl.prompt();
  rl.on("line", (userInput) => {
    const [command, ...rest] = userInput.trim().split(" ");
    if (!userInput.length) {
      return rl.prompt();
    }

    try {
      if (Object.keys(commands()).includes(command.toLowerCase())) {
        commands()[command.toLowerCase() as Command].callback(rest.join(" "));
      } else {
        throw new Error(
          "Command doesn't exist input 'help' to see all available commands"
        );
      }
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : "An unexpected error occured, try again later.";
      console.error(message);
    } finally {
      rl.prompt();
    }
  }).on("close", () => {
    console.log("Closing...");
  });
};

export default initialize;
