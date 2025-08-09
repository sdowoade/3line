// Server test setup
process.env.NODE_ENV = 'test'
process.env.PORT = '0' // Use random port for tests

// Add Node.js globals for server tests
const { TextEncoder, TextDecoder } = require('util')
global.TextEncoder = TextEncoder
global.TextDecoder = TextDecoder

// Add additional crypto polyfills if needed
if (!global.crypto) {
  global.crypto = require('crypto').webcrypto
}

// Ensure we have the global fetch for node
if (!global.fetch) {
  global.fetch = require('node-fetch')
}
