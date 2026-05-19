/**
 * Config command implementation
 * @param {import('commander').Command} program - Commander.js program instance
 */
const fs = require('fs');
const path = require('path');

const CONFIG_FILE_PATH = path.resolve(process.cwd(), '.democlirc');

/**
 * Load config from file
 * @returns {Object} Config object
 */
function loadConfig() {
  try {
    if (fs.existsSync(CONFIG_FILE_PATH)) {
      const data = fs.readFileSync(CONFIG_FILE_PATH, 'utf8');
      return JSON.parse(data);
    }
  } catch (err) {
    // If file doesn't exist or is invalid JSON, return empty object
    return {};
  }
  return {};
}

/**
 * Save config to file
 * @param {Object} config - Config object to save
 */
function saveConfig(config) {
  try {
    fs.writeFileSync(CONFIG_FILE_PATH, JSON.stringify(config, null, 2), 'utf8');
  } catch (err) {
    console.error('Error saving config:', err.message);
    process.exit(1);
  }
}

module.exports = (program) => {
  program
    .command('config')
    .description('Manage configuration')
    .option('-g, --get <key>', 'Get a configuration value')
    .option('-s, --set <items...>', 'Set a configuration value (key value)')
    .option('-l, --list', 'List all configuration values')
    .action((options) => {
      const config = loadConfig();

      if (options.get) {
        const value = config[options.get];
        if (value !== undefined) {
          console.log(value);
        } else {
          console.log(`Configuration key '${options.get}' not found.`);
          process.exit(1);
        }
        return;
      }

      if (options.set) {
        // With variadic option, options.set is an array of all passed values
        if (options.set.length < 2) {
          console.log('Error: set command requires exactly two arguments: key and value');
          process.exit(1);
        }
        const key = options.set[0];
        // Join the rest as the value (in case value contains spaces)
        let value = options.set.slice(1).join(' ');

        // Try to parse value as JSON, otherwise treat as string
        let parsedValue;
        try {
          parsedValue = JSON.parse(value);
        } catch (e) {
          parsedValue = value;
        }
        config[key] = parsedValue;
        saveConfig(config);
        console.log(`Configuration key '${key}' set to:`, parsedValue);
        return;
      }

      if (options.list) {
        if (Object.keys(config).length === 0) {
          console.log('No configuration set.');
        } else {
          console.log('Current configuration:');
          console.log(JSON.stringify(config, null, 2));
        }
        return;
      }

      // If no subcommand specified, show help
      program.outputHelp();
    });
};