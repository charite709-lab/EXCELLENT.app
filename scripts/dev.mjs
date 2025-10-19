#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const envPath = path.resolve(process.cwd(), '.env')
const envExists = fs.existsSync(envPath)

console.log('Dev workflow ready!')
console.log('- Node version:', process.version)
console.log('- .env present:', envExists ? 'yes' : 'no (using defaults)')
console.log('- DATABASE_URL:', process.env.DATABASE_URL ?? 'file:./dev.db (default)')
console.log('\nReplace this script with your app server when ready.')
