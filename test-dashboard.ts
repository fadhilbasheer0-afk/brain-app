import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function testDashboardQueries() {
    console.log('Testing Teacher Dashboard Queries...\n');

    try {
        // Test 1: Student Count
        console.log('1. Testing Student Count...');
        const studentCount = await prisma.student.count();
        console.log(`   ✓ Total Students: ${studentCount}\n`);

        // Test 2: Notice Count
        console.log('2. Testing Notice Count...');
        const noticeCount = await prisma.notice.count();
        console.log(`   ✓ Active Notices: ${noticeCount}\n`);

        // Test 3: Recording Count
        console.log('3. Testing Recording Count...');
        const recordingCount = await prisma.recording.count();
        console.log(`   ✓ Total Recordings: ${recordingCount}\n`);

        // Test 4: Pending Doubts Count
        console.log('4. Testing Pending Doubts Count...');
        const doubtCount = await prisma.doubt.count({ where: { answer: null } });
        console.log(`   ✓ Pending Doubts: ${doubtCount}\n`);

        // Test 5: Schedule Count
        console.log('5. Testing Schedule Count...');
        const scheduleCount = await prisma.schedule.count({
            where: { date: { gte: new Date() } }
        });
        console.log(`   ✓ Upcoming Schedules: ${scheduleCount}\n`);

        console.log('All queries executed successfully!');
        console.log('\nSummary:');
        console.log(`- Students: ${studentCount}`);
        console.log(`- Notices: ${noticeCount}`);
        console.log(`- Recordings: ${recordingCount}`);
        console.log(`- Pending Doubts: ${doubtCount}`);
        console.log(`- Upcoming Schedules: ${scheduleCount}`);

    } catch (error) {
        console.error('❌ Error occurred:', error);
    } finally {
        await prisma.$disconnect();
    }
}

testDashboardQueries();
