/*
  Rich demo seed for the sample project/task tracker.
  Run with Prisma after installing dependencies:

    pnpm add -D prisma
    pnpm add @prisma/client
    npx prisma generate
    npx prisma migrate dev
    pnpm db:seed

  The db:seed script can be adapted as needed in package.json.
*/

import { PrismaClient, TaskStatus } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Clean slate for idempotency in local dev
  await prisma.comment.deleteMany()
  await prisma.task.deleteMany()
  await prisma.projectMember.deleteMany()
  await prisma.project.deleteMany()
  await prisma.user.deleteMany()

  const [alice, bob, charlie] = await prisma.$transaction([
    prisma.user.create({ data: { email: 'alice@example.com', name: 'Alice' } }),
    prisma.user.create({ data: { email: 'bob@example.com', name: 'Bob' } }),
    prisma.user.create({ data: { email: 'charlie@example.com', name: 'Charlie' } }),
  ])

  const projectA = await prisma.project.create({
    data: {
      name: 'Launch Website',
      description: 'Marketing site and landing pages',
      ownerId: alice.id,
    },
  })

  const projectB = await prisma.project.create({
    data: {
      name: 'Mobile App',
      description: 'Cross-platform MVP',
      ownerId: bob.id,
    },
  })

  await prisma.$transaction([
    prisma.projectMember.create({ data: { userId: alice.id, projectId: projectA.id, role: 'owner' } }),
    prisma.projectMember.create({ data: { userId: bob.id, projectId: projectA.id, role: 'maintainer' } }),
    prisma.projectMember.create({ data: { userId: charlie.id, projectId: projectA.id, role: 'contributor' } }),

    prisma.projectMember.create({ data: { userId: bob.id, projectId: projectB.id, role: 'owner' } }),
    prisma.projectMember.create({ data: { userId: alice.id, projectId: projectB.id, role: 'contributor' } }),
  ])

  const [task1, task2, task3] = await prisma.$transaction([
    prisma.task.create({
      data: {
        title: 'Design homepage',
        description: 'Wireframes and high-fidelity mockups',
        status: TaskStatus.IN_PROGRESS,
        projectId: projectA.id,
        assigneeId: alice.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Implement hero section',
        description: 'Responsive layout with CTA',
        status: TaskStatus.TODO,
        projectId: projectA.id,
        assigneeId: bob.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Analytics instrumentation',
        description: 'Add page view and conversion tracking',
        status: TaskStatus.TODO,
        projectId: projectA.id,
        assigneeId: charlie.id,
      },
    }),
  ])

  await prisma.$transaction([
    prisma.comment.create({ data: { body: 'Draft ready for review.', authorId: alice.id, taskId: task1.id } }),
    prisma.comment.create({ data: { body: 'CTA copy suggestions added.', authorId: bob.id, taskId: task2.id } }),
    prisma.comment.create({ data: { body: 'Setup PR to add tracking code.', authorId: charlie.id, taskId: task3.id } }),
  ])

  const [task4, task5] = await prisma.$transaction([
    prisma.task.create({
      data: {
        title: 'Build onboarding screens',
        description: 'Sign in and first-run experience',
        status: TaskStatus.IN_PROGRESS,
        projectId: projectB.id,
        assigneeId: bob.id,
      },
    }),
    prisma.task.create({
      data: {
        title: 'Push notifications',
        description: 'Basic push setup',
        status: TaskStatus.TODO,
        projectId: projectB.id,
        assigneeId: alice.id,
      },
    }),
  ])

  await prisma.$transaction([
    prisma.comment.create({ data: { body: 'Added UX notes for onboarding.', authorId: alice.id, taskId: task4.id } }),
    prisma.comment.create({ data: { body: 'Checking provider support.', authorId: bob.id, taskId: task5.id } }),
  ])

  console.log('Seed complete: users, projects, tasks, and comments created.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
