import commands from "./commands";

const showHelp = (): void => {
  for (const usage of Object.values(commands())) {
    console.log(
      `\n${usage.name} : ${usage.description}\nUsage : ${usage.usage}`
    );
  }
};

function ISOToString(ISODate: string): string {
  const date = new Date(ISODate);
  return date.toLocaleString("en-Us", {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export { showHelp, ISOToString };
