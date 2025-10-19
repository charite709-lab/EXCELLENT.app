import { PrismaClient, MessageRole, MessageType, ParticipantRole } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding sample data...');

  // Clear existing data (for local dev)
  await prisma.message.deleteMany();
  await prisma.conversationParticipant.deleteMany();
  await prisma.conversation.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  // Create users with profiles
  const [alice, bob, charlie] = await Promise.all([
    prisma.user.create({
      data: {
        email: 'alice@example.com',
        profile: { create: { name: 'Alice', avatarUrl: 'https://example.com/alice.png' } },
      },
    }),
    prisma.user.create({
      data: {
        email: 'bob@example.com',
        profile: { create: { name: 'Bob', avatarUrl: 'https://example.com/bob.png' } },
      },
    }),
    prisma.user.create({
      data: {
        email: 'charlie@example.com',
        profile: { create: { name: 'Charlie', avatarUrl: 'https://example.com/charlie.png' } },
      },
    }),
  ]);

  // Create a 1:1 conversation between Alice and Bob
  const conv1 = await prisma.conversation.create({
    data: {
      title: 'Project Kickoff',
      isGroup: false,
      participants: {
        create: [
          { userId: alice.id, role: ParticipantRole.OWNER },
          { userId: bob.id, role: ParticipantRole.MEMBER },
        ],
      },
    },
  });

  // Messages in conv1
  await prisma.message.createMany({
    data: [
      {
        conversationId: conv1.id,
        senderId: alice.id,
        role: MessageRole.user,
        type: MessageType.TEXT,
        content: { text: 'Hey Bob, are you ready for the kickoff?' },
      },
      {
        conversationId: conv1.id,
        senderId: bob.id,
        role: MessageRole.user,
        type: MessageType.TEXT,
        content: { text: 'Absolutely, Alice! Let\'s get started.' },
      },
    ],
  });
  await prisma.conversation.update({ where: { id: conv1.id }, data: { lastMessageAt: new Date() } });

  // Create a group conversation with all three
  const conv2 = await prisma.conversation.create({
    data: {
      title: 'General Chat',
      isGroup: true,
      participants: {
        create: [
          { userId: alice.id, role: ParticipantRole.ADMIN },
          { userId: bob.id, role: ParticipantRole.MEMBER },
          { userId: charlie.id, role: ParticipantRole.MEMBER },
        ],
      },
    },
  });

  await prisma.message.createMany({
    data: [
      {
        conversationId: conv2.id,
        senderId: charlie.id,
        role: MessageRole.user,
        type: MessageType.TEXT,
        content: { text: 'Hey everyone!' },
      },
      {
        conversationId: conv2.id,
        senderId: alice.id,
        role: MessageRole.user,
        type: MessageType.TEXT,
        content: { text: 'Welcome to the chat, team.' },
      },
      {
        conversationId: conv2.id,
        senderId: null,
        role: MessageRole.system,
        type: MessageType.EVENT,
        content: { event: 'charlie_joined' },
      },
    ],
  });
  await prisma.conversation.update({ where: { id: conv2.id }, data: { lastMessageAt: new Date() } });

  console.log('Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
