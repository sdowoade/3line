#!/usr/bin/env node

const { spawn } = require('child_process')
const path = require('path')

const args = process.argv.slice(2)
const command = args[0] || 'all'

const runCommand = (cmd, args, options = {}) => {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, {
      stdio: 'inherit',
      ...options
    })

    child.on('close', (code) => {
      if (code === 0) {
        resolve()
      } else {
        reject(new Error(`Command failed with exit code ${code}`))
      }
    })

    child.on('error', reject)
  })
}

const commands = {
  all: async () => {
    console.log('🧪 Running all tests...\n')
    await runCommand('npx', ['jest'])
  },

  ui: async () => {
    console.log('🎨 Running UI component tests...\n')
    await runCommand('npx', ['jest', '--config', 'jest.config.js'])
  },

  server: async () => {
    console.log('🔧 Running server tests...\n')
    await runCommand('npx', ['jest', '--config', 'jest.server.config.js'])
  },

  coverage: async () => {
    console.log('📊 Running tests with coverage...\n')
    await runCommand('npx', ['jest', '--coverage'])
  },

  watch: async () => {
    console.log('👀 Running tests in watch mode...\n')
    await runCommand('npx', ['jest', '--watch'])
  },

  integration: async () => {
    console.log('🔗 Running integration tests...\n')
    await runCommand('npx', ['jest', '--testPathPattern=integration'])
  },

  component: async () => {
    const componentName = args[1]
    if (!componentName) {
      console.error('❌ Please specify a component name: npm run test:component sidebar')
      process.exit(1)
    }
    console.log(`🧩 Running tests for ${componentName} component...\n`)
    await runCommand('npx', ['jest', '--testPathPattern', componentName])
  },

  help: () => {
    console.log(`
🧪 Test Runner Commands:

  all         Run all tests (default)
  ui          Run UI component tests only
  server      Run server/API tests only
  coverage    Run tests with coverage report
  watch       Run tests in watch mode

Examples:
  node scripts/test-runner.js
  node scripts/test-runner.js ui
  node scripts/test-runner.js coverage
    `)
  }
}

const main = async () => {
  try {
    if (commands[command]) {
      await commands[command]()
      console.log('\n✅ Tests completed successfully!')
    } else {
      console.error(`❌ Unknown command: ${command}`)
      commands.help()
      process.exit(1)
    }
  } catch (error) {
    console.error('\n❌ Tests failed:', error.message)
    process.exit(1)
  }
}

main()
