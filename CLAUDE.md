# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Core Development Principles

This project follows the four core principles defined in the global CLAUDE.md:
1. **Think Before Coding** - State assumptions, present alternatives, ask for clarification
2. **Simplicity First** - Write minimum code that solves the problem
3. **Surgical Changes** - Touch only what you must, match existing style
4. **Goal-Driven Execution** - Define verifiable success criteria, transform tasks into testable goals

See `~/Desktop/CLAUDE.md` and `~/Desktop/EXAMPLES.md` for detailed examples of applying these principles.

## Project Overview

This is a template for building Node.js command-line interface (CLI) applications. As the project develops, it will follow standard CLI architecture patterns.

## Directory Structure (Planned/As-Developed)

```
src/
├── index.js          # Application entry point - command parsing and routing
├── commands/         # Individual command implementations (one file per command)
│   ├── [command-name].js
│   └── ...
├── utils/            # Shared utility functions and helpers
│   ├── helpers.js
│   ├── validators.js
│   └── formatters.js
├── services/         # Business logic and external service integrations
│   ├── apiService.js
│   ├── fileService.js
│   └── configService.js
├── config/           # Configuration management
│   ├── defaultConfig.js
│   └── environments/
├── __tests__/        # Test suite
│   ├── unit/
│   ├── integration/
│   └── fixtures/
├── docs/             # Documentation
└── examples/         # Usage examples and templates
```

## Common Development Commands

### Project Setup
```bash
# Initialize a new Node.js project (if needed)
npm init -y

# Install core dependencies
npm install commander chalk

# Install commonly useful utilities (add as needed)
npm install inquirer lodash dayjs

# Install development dependencies
npm install -D jest eslint prettier
```

### Development Workflow
```bash
# Run the CLI application
node src/index.js [command] [options]
# After npm link: mycli [command] [options]

# Run tests
npm test

# Run tests in watch mode (during development)
npm run test:watch

# Run tests with coverage report
npm run test:cov

# Lint JavaScript files
npm run lint

# Format code with Prettier
npm run format

# Fix linting-autocorrectable issues
npm run lint:fix

# Validate package.json and check for outdated packages
npm run validate
```

### Running Specific Tests
```bash
# Run a specific test file
npm test -- src/__tests__/unit/commandName.test.js

# Run tests matching a pattern (describe/it blocks)
npm test -- -t "command:create"

# Run tests with verbose output
npm test -- --verbose

# Run a single test by name
npm test -- -t "exact test description"
```

## Package.json Scripts Reference

```json
{
  "scripts": {
    "test": "jest",
    "test:watch": "jest --watch",
    "test:cov": "jest --coverage",
    "lint": "eslint src/",
    "lint:fix": "eslint src/ --fix",
    "format": "prettier --write src/",
    "prepare": "npm run format && npm run lint",
    "validate": "npm outdated && npm audit"
  }
}
```

## Implementation Guidelines

### Adding New Commands
1. Create a new file in `src/commands/[command-name].js`
2. Export a function that accepts a Commander.js program instance:
   ```javascript
   module.exports = (program) => {
     program
       .command('command-name [arguments]')
       .description('What the command does')
       .option('-o, --option <value>', 'Description of option')
       .action(async (args, options) => {
         // Command implementation here
       });
   };
   ```
3. Handle errors appropriately with meaningful exit codes and messages
4. Export helper functions from command files to make them testable
5. Add corresponding tests in `src/__tests__/unit/[command-name].test.js`

### Testing Approach
- **Unit Tests**: Test individual functions and command logic in isolation (mock dependencies)
- **Integration Tests**: Test command workflows with real file system/mocked external services
- **Test Organization**: 
  - Unit tests: `__tests__/unit/`
  - Integration tests: `__tests__/integration/`
  - Test fixtures: `__tests__/fixtures/`
- **Testing Principles**:
  - Write tests before implementing (test-first)
  - Test both success and failure paths
  - Mock external dependencies (APIs, file system, etc.)
  - Keep tests focused and independent

### Code Style and Quality
- Use ES6+ features (const/let, arrow functions, destructuring, modules)
- 2-space indentation (configured in .editorconfig and ESLint)
- Descriptive, camelCase variable and function names
- JSDoc comments for public functions and complex logic
- Error handling: throw descriptive errors or return appropriate exit codes (0 for success, 1+ for errors)
- Keep functions focused on a single responsibility (< 20 lines ideal)
- Constants in UPPER_SNAKE_CASE
- Avoid magic numbers/strings - extract to named constants

## When Making Changes

Before implementing any change:
1. **Think Before Coding**: What exactly is being asked? Are there alternative interpretations?
2. **Check Simplicity**: What's the minimum code needed to solve this?
3. **Plan Verification**: How will we verify this works? What tests need to pass?
4. **Make Surgical Changes**: Only touch files directly related to the request
5. **Verify Goals**: Ensure all success criteria are met before considering work complete

When in doubt about how to apply these principles to a specific situation, consult the examples in `~/Desktop/EXAMPLES.md`.

## Evolving This Document

As this project grows and specific patterns emerge:
- Update the directory structure section to reflect actual implementation
- Add project-specific conventions that develop
- Document any custom build or deployment processes
- Note architectural decisions made during development
- Add troubleshooting common issues section if needed

This CLAUDE.md should evolve alongside the project to remain relevant and helpful.