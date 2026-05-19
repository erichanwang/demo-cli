/**
 * Goodbye command implementation
 * @param {import('commander').Command} program - Commander.js program instance
 */
const { capitalize, isValidName } = require("../utils/helpers");

module.exports = (program) => {
  program
    .command("goodbye [name]")
    .description("Say goodbye to someone")
    .option("-f, --formal", "Use formal farewell")
    .option("-t, --timestamp", "Add timestamp to output")
    .action((name, options) => {
      // Determine the target name
      let target = name || "there";

      // Validate name if provided
      if (name && !isValidName(name)) {
        console.error(
          "Error: Name can only contain letters, spaces, and hyphens"
        );
        process.exit(1);
      }

      // Apply capitalization if name was provided
      if (name) {
        target = capitalize(target);
      }

      // Build the message
      let message;

      if (options.formal) {
        message = "Goodbye, " + target + ". It was a pleasure.";
      } else {
        message = "See you later, " + target + "!";
      }

      // Add timestamp if requested
      if (options.timestamp) {
        const timestamp = new Date().toISOString();
        message = "[" + timestamp + "] " + message;
      }

      console.log(message);
    });
};
