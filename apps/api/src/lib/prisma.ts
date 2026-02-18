import { PrismaClient } from '../generated/prisma/client'
import { adapter } from './prisma-adapter'

export const prisma = new PrismaClient({
  adapter,
  log: ['query'],
})
