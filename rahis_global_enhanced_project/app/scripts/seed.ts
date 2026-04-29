
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seed...')

  // Create default admin user (for testing only - not displayed to user)
  const defaultAdminPassword = await bcrypt.hash('johndoe123', 10)
  const defaultAdmin = await prisma.user.upsert({
    where: { email: 'john@doe.com' },
    update: {},
    create: {
      email: 'john@doe.com',
      name: 'John Doe',
      password: defaultAdminPassword,
      role: 'ADMIN'
    }
  })
  console.log('✓ Default admin user created')

  // Create test user account with credentials that will be shown to the user
  const testPassword = await bcrypt.hash('TestPass123!', 10)
  const testUser = await prisma.user.upsert({
    where: { email: 'test@aishchat.com' },
    update: {},
    create: {
      email: 'test@aishchat.com',
      name: 'Test User',
      password: testPassword,
      role: 'FREE'
    }
  })
  console.log('✓ Test user created: test@aishchat.com / TestPass123!')

  // Create admin user for demonstration
  const adminPassword = await bcrypt.hash('Admin123!', 10)
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@aishchat.com' },
    update: {},
    create: {
      email: 'admin@aishchat.com',
      name: 'Admin User',
      password: adminPassword,
      role: 'ADMIN'
    }
  })
  console.log('✓ Admin user created: admin@aishchat.com / Admin123!')

  // Create premium user for demonstration
  const premiumPassword = await bcrypt.hash('Premium123!', 10)
  const premiumUser = await prisma.user.upsert({
    where: { email: 'premium@aishchat.com' },
    update: {},
    create: {
      email: 'premium@aishchat.com',
      name: 'Premium User',
      password: premiumPassword,
      role: 'PREMIUM'
    }
  })
  console.log('✓ Premium user created: premium@aishchat.com / Premium123!')

  console.log('✅ Database seeded successfully!')
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
