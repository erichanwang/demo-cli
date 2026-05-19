/**
 * Hello command implementation
 * @param {import('commander').Command} program - Commander.js program instance
 */
const { capitalize, isValidName } = require("../utils/helpers");

module.exports = (program) => {
  program
    .command("hello [name]")
    .description("Say hello to someone")
    .option("-c, --caps", "Output in uppercase")
    .option("-t, --timestamp", "Add timestamp to output")
    .action((name, options) => {
      // Determine the target name
      let target = name || "World";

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
      let message = "Hello, " + target + "!";

      // Apply options
      if (options.caps) {
        message = message.toUpperCase();
      }

      if (options.timestamp) {
        const timestamp = new Date().toISOString();
        message = "[" + timestamp + "] " + message;
      }

      console.log(message);
    });
};
