#!/usr/bin/env node
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

const tryPrismaSeed = () => {
  try {
    // Check for local prisma installation to avoid network calls via npx
    require.resolve('prisma/package.json')
    console.log('Seeding via Prisma (prisma/seed.ts)...')
    const bin = process.platform === 'win32' ? '.\\node_modules\\.bin\\prisma.cmd' : './node_modules/.bin/prisma'
    execSync(`${bin} db seed`, { stdio: 'inherit', shell: '/bin/bash' })
    return true
  } catch {
    return false
  }
}

const trySqliteSeed = () => {
  try {
    execSync('sqlite3 -version', { stdio: 'ignore' })
    const dbPath = path.join(process.cwd(), 'prisma', 'dev.db')
    const sqlPath = path.join(process.cwd(), 'scripts', 'sqlite-seed.sql')
    fs.mkdirSync(path.dirname(dbPath), { recursive: true })
    console.log('Seeding via sqlite3 CLI fallback...')
    execSync(`sqlite3 ${dbPath} \'PRAGMA foreign_keys = ON;\' < ${sqlPath}`, { stdio: 'inherit', shell: '/bin/bash' })
    return true
  } catch {
    return false
  }
}

if (tryPrismaSeed()) {
  process.exit(0)
}

if (trySqliteSeed()) {
  console.log('SQLite seed complete.')
  process.exit(0)
}

console.log('No seeding tool available. To enable Prisma seeding:')
console.log('  pnpm add -D prisma && pnpm add @prisma/client')
console.log('  npx prisma generate && npx prisma migrate dev && pnpm db:seed')
