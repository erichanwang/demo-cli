const { Command } = require('commander');
const helloCommand = require('../../commands/hello');

describe('hello command', () => {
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

  test('says hello to World by default', () => {
    const program = new Command();
    helloCommand(program);
    program.parse(['node', 'test', 'hello']);
    expect(consoleLogSpy).toHaveBeenCalledWith('Hello, World!');
  });

  test('says hello to provided name', () => {
    const program = new Command();
    helloCommand(program);
    program.parse(['node', 'test', 'hello', 'Alice']);
    expect(consoleLogSpy).toHaveBeenCalledWith('Hello, Alice!');
  });

  test('capitalizes the name if provided', () => {
    const program = new Command();
    helloCommand(program);
    program.parse(['node', 'test', 'hello', 'alice']);
    expect(consoleLogSpy).toHaveBeenCalledWith('Hello, Alice!');
  });

  test('outputs in uppercase when -c flag is used', () => {
    const program = new Command();
    helloCommand(program);
    program.parse(['node', 'test', 'hello', 'Alice', '-c']);
    expect(consoleLogSpy).toHaveBeenCalledWith('HELLO, ALICE!');
  });

  test('adds timestamp when -t flag is used', () => {
    const program = new Command();
    helloCommand(program);
    // Mock the date to a fixed value for consistent test
    const fixedDate = new Date('2023-01-01T00:00:00.000Z');
    jest.spyOn(global, 'Date').mockImplementation(() => fixedDate);
    program.parse(['node', 'test', 'hello', 'Alice', '-t']);
    expect(consoleLogSpy).toHaveBeenCalledWith('[2023-01-01T00:00:00.000Z] Hello, Alice!');
    jest.restoreAllMocks();
  });

  test('validates name and exits on invalid characters', () => {
    const program = new Command();
    helloCommand(program);
    expect(() => {
      program.parse(['node', 'test', 'hello', 'Alice123']);
    }).toThrow('exit 1');
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'Error: Name can only contain letters, spaces, and hyphens'
    );
  });
});