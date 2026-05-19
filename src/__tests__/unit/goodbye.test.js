const { Command } = require('commander');
const goodbyeCommand = require('../../commands/goodbye');

describe('goodbye command', () => {
  let consoleLogSpy;
  let consoleErrorSpy;
  let exitSpy;

  beforeEach(() => {
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation();
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation();
    exitSpy = jest.spyOn(process, 'exit').mockImplementation((code) => {
      // Don't actually exit, just throw to be caught by test
      throw new Error(`exit ${code}`);
    });
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
    exitSpy.mockRestore();
  });

  test('says goodbye to there by default', () => {
    const program = new Command();
    goodbyeCommand(program);
    program.parse(['node', 'test', 'goodbye']);
    expect(consoleLogSpy).toHaveBeenCalledWith('See you later, there!');
  });

  test('says goodbye to provided name', () => {
    const program = new Command();
    goodbyeCommand(program);
    program.parse(['node', 'test', 'goodbye', 'Bob']);
    expect(consoleLogSpy).toHaveBeenCalledWith('See you later, Bob!');
  });

  test('capitalizes the name if provided', () => {
    const program = new Command();
    goodbyeCommand(program);
    program.parse(['node', 'test', 'goodbye', 'bob']);
    expect(consoleLogSpy).toHaveBeenCalledWith('See you later, Bob!');
  });

  test('outputs formal farewell when -f flag is used', () => {
    const program = new Command();
    goodbyeCommand(program);
    program.parse(['node', 'test', 'goodbye', 'Alice', '-f']);
    expect(consoleLogSpy).toHaveBeenCalledWith('Goodbye, Alice. It was a pleasure.');
  });

  test('adds timestamp when -t flag is used', () => {
    const program = new Command();
    goodbyeCommand(program);
    // Mock the date to a fixed value for consistent test
    const fixedDate = new Date('2023-01-01T00:00:00.000Z');
    jest.spyOn(global, 'Date').mockImplementation(() => fixedDate);
    program.parse(['node', 'test', 'goodbye', 'Bob', '-t']);
    expect(consoleLogSpy).toHaveBeenCalledWith('[2023-01-01T00:00:00.000Z] See you later, Bob!');
    jest.restoreAllMocks();
  });

  test('validates name and exits on invalid characters', () => {
    const program = new Command();
    goodbyeCommand(program);
    expect(() => {
      program.parse(['node', 'test', 'goodbye', 'Bob123']);
    }).toThrow('exit 1');
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'Error: Name can only contain letters, spaces, and hyphens'
    );
  });
});