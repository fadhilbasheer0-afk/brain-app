import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()

async function main() {
    const teacher = await prisma.user.upsert({
        where: { email: 'teacher@demo.com' },
        update: {},
        create: {
            email: 'teacher@demo.com',
            name: 'Admin Teacher',
            password: 'password123',
            role: 'teacher',
        },
    })

    const student = await prisma.user.upsert({
        where: { email: 'student@demo.com' },
        update: {},
        create: {
            email: 'student@demo.com',
            name: 'Demo Student',
            password: 'password123',
            role: 'student',
            studentProfile: {
                create: {
                    studentId: 'STU-DEMO',
                    grade: '10th'
                }
            }
        },
    })

    // Add sample Schedule
    await prisma.schedule.createMany({
        data: [
            {
                title: "In-Depth Physics Discussion",
                subject: "Physics",
                date: new Date(Date.now() + 86400000), // Tomorrow
                startTime: "09:00 AM",
                endTime: "10:30 AM",
                type: "Class"
            },
            {
                title: "Weekly Algebra Quiz",
                subject: "Math",
                date: new Date(Date.now() + 172800000), // Day after tomorrow
                startTime: "11:00 AM",
                endTime: "12:00 PM",
                type: "Test"
            }
        ]
    });

    // Add sample Test for assignments
    await prisma.test.create({
        data: {
            title: "Calculus Worksheet #1",
            subject: "Math",
            grade: "10th",
            date: new Date()
        }
    });

    console.log({ teacher, student })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
