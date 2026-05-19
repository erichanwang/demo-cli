const { Command } = require('commander');
const program = new Command();

// Import command modules
const helloCommand = require('./commands/hello');
const goodbyeCommand = require('./commands/goodbye');
const configCommand = require('./commands/config');
const { version } = require('../package.json');

// Configure program
program
  .name('democli')
  .description('A demo CLI application')
  .version(version);

// Register commands
helloCommand(program);
goodbyeCommand(program);
configCommand(program);

// Handle unknown commands
program.arguments('<command>').action((cmd) => {
  console.error('Unknown command: ' + cmd + '\nSee \'democli --help\' for available commands.');
  process.exit(1);
});

// Parse arguments
program.parse();