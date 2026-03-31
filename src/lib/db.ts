import { PrismaClient } from '@prisma/client'

const prismaClientSingleton = () => {
  return new PrismaClient()
}

// Ensure the typescript namespace has prisma global
declare global {
  var prismaGlobal: undefined | ReturnType<typeof prismaClientSingleton>
}

// In development, the command `next param` can clear node.js cache, which creates a new PrismaClient instance
// and can exhaust database connections. The global variable prevents this.
export const db = globalThis.prismaGlobal ?? prismaClientSingleton()

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = db
