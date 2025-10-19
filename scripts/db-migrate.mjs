#!/usr/bin/env node
import { execSync } from 'node:child_process'

const hasPrisma = (() => {
  try {
    require.resolve('prisma/package.json')
    return true
  } catch {
    return false
  }
})()

if (hasPrisma) {
  console.log('Running Prisma migrate...')
  const bin = process.platform === 'win32' ? '.\\node_modules\\.bin\\prisma.cmd' : './node_modules/.bin/prisma'
  execSync(`${bin} migrate dev`, { stdio: 'inherit', shell: '/bin/bash' })
} else {
  console.log('Prisma not installed. Skipping schema-aware migration.')
  console.log('SQLite is used by default. To reset the database quickly:')
  console.log('  rm -f prisma/dev.db && echo "Database reset."')
  console.log('\nTo enable Prisma migrations, install Prisma and generate the client:')
  console.log('  pnpm add -D prisma && pnpm add @prisma/client')
  console.log('  npx prisma generate')
  console.log('  npx prisma migrate dev')
}
