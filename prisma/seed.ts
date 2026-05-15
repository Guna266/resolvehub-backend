import { PrismaClient, Role, TicketStatus } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Start seeding...');

  // 1. Create Users
  const admin = await prisma.user.upsert({
    where: { email: 'admin@resolvehub.com' },
    update: {},
    create: {
      name: 'System Admin',
      email: 'admin@resolvehub.com',
      role: Role.ADMIN,
    },
  });

  const agent1 = await prisma.user.upsert({
    where: { email: 'agent1@resolvehub.com' },
    update: {},
    create: {
      name: 'Alice Agent',
      email: 'agent1@resolvehub.com',
      role: Role.SUPPORT_AGENT,
    },
  });

  const customer1 = await prisma.user.upsert({
    where: { email: 'customer1@example.com' },
    update: {},
    create: {
      name: 'Bob Customer',
      email: 'customer1@example.com',
      role: Role.CUSTOMER,
    },
  });

  console.log('Created Users.');

  // 2. Create Tickets
  const ticket1 = await prisma.ticket.create({
    data: {
      title: 'Cannot access my account',
      description: 'I forgot my password and the reset link is not working.',
      status: TicketStatus.OPEN,
      creatorId: customer1.id,
    },
  });

  const ticket2 = await prisma.ticket.create({
    data: {
      title: 'Billing issue',
      description: 'I was overcharged on my last invoice.',
      status: TicketStatus.IN_PROGRESS,
      creatorId: customer1.id,
      assigneeId: agent1.id,
    },
  });

  console.log('Created Tickets.');

  // 3. Create Comments
  await prisma.comment.create({
    data: {
      content: 'I am looking into this right away.',
      ticketId: ticket2.id,
      authorId: agent1.id,
    },
  });

  await prisma.comment.create({
    data: {
      content: 'Please let me know if you need any more info.',
      ticketId: ticket2.id,
      authorId: customer1.id,
    },
  });

  console.log('Created Comments.');
  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
