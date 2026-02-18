import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function seedDashboardData() {
    console.log('Seeding dashboard data...\n');

    try {
        // Add some recordings
        console.log('Adding recordings...');
        await prisma.recording.createMany({
            data: [
                {
                    title: 'Introduction to Calculus',
                    subject: 'Mathematics',
                    grade: '12th',
                    url: 'https://www.youtube.com/watch?v=WUvTyaaNkzM',
                    duration: '45 mins',
                    date: new Date('2024-02-10')
                },
                {
                    title: 'Organic Chemistry Basics',
                    subject: 'Chemistry',
                    grade: '11th',
                    url: 'https://www.youtube.com/watch?v=GOGYQw8g8iM',
                    duration: '50 mins',
                    date: new Date('2024-02-12')
                },
                {
                    title: 'Newton\'s Laws of Motion',
                    subject: 'Physics',
                    grade: '10th',
                    url: 'https://www.youtube.com/watch?v=kKKM8Y-u7ds',
                    duration: '40 mins',
                    date: new Date('2024-02-14')
                }
            ]
        });
        console.log('✓ Added 3 recordings\n');

        // Add some doubts
        console.log('Adding doubts...');
        const students = await prisma.student.findMany({ take: 3 });

        if (students.length > 0) {
            await prisma.doubt.createMany({
                data: [
                    {
                        studentId: students[0].id,
                        question: 'How do I solve quadratic equations using the quadratic formula?',
                        status: 'Open',
                        answer: null
                    },
                    {
                        studentId: students[1] ? students[1].id : students[0].id,
                        question: 'What is the difference between ionic and covalent bonds?',
                        status: 'Open',
                        answer: null
                    }
                ]
            });
            console.log('✓ Added 2 pending doubts\n');
        }

        // Add more notices
        console.log('Adding notices...');
        await prisma.notice.createMany({
            data: [
                {
                    title: 'Mid-Term Exams Schedule',
                    content: 'Mid-term examinations will be conducted from March 1st to March 10th. Please prepare accordingly.'
                },
                {
                    title: 'Science Fair Announcement',
                    content: 'Annual Science Fair will be held on March 15th. Students are encouraged to participate.'
                }
            ]
        });
        console.log('✓ Added 2 more notices\n');

        console.log('Dashboard data seeded successfully!');
        console.log('\nNew Statistics:');
        console.log(`- Recordings: ${await prisma.recording.count()}`);
        console.log(`- Pending Doubts: ${await prisma.doubt.count({ where: { answer: null } })}`);
        console.log(`- Notices: ${await prisma.notice.count()}`);

    } catch (error) {
        console.error('❌ Error occurred:', error);
    } finally {
        await prisma.$disconnect();
    }
}

seedDashboardData();
