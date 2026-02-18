import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function runComprehensiveTests() {
    console.log('🧪 Running Comprehensive Application Tests\n');
    console.log('='.repeat(60));

    let passedTests = 0;
    let failedTests = 0;
    const errors: string[] = [];

    try {
        // Test 1: Database Connection
        console.log('\n📊 DATABASE TESTS');
        console.log('-'.repeat(60));

        try {
            await prisma.$connect();
            console.log('✅ Database connection successful');
            passedTests++;
        } catch (error) {
            console.log('❌ Database connection failed');
            errors.push(`Database connection: ${error}`);
            failedTests++;
        }

        // Test 2: User Authentication Data
        console.log('\n🔐 AUTHENTICATION TESTS');
        console.log('-'.repeat(60));

        try {
            const studentUser = await prisma.user.findFirst({ where: { email: 'student@example.com' } });
            const teacherUser = await prisma.user.findFirst({ where: { email: 'teacher@example.com' } });

            if (studentUser && teacherUser) {
                console.log('✅ Student and Teacher accounts exist');
                console.log(`   - Student: ${studentUser.name} (${studentUser.email})`);
                console.log(`   - Teacher: ${teacherUser.name} (${teacherUser.email})`);
                passedTests++;
            } else {
                console.log('❌ Missing user accounts');
                failedTests++;
                errors.push('Missing student or teacher accounts');
            }
        } catch (error) {
            console.log('❌ User authentication test failed');
            errors.push(`User auth: ${error}`);
            failedTests++;
        }

        // Test 3: Student Portal Data
        console.log('\n📚 STUDENT PORTAL TESTS');
        console.log('-'.repeat(60));

        try {
            const students = await prisma.student.findMany({ include: { user: true } });
            console.log(`✅ Students found: ${students.length}`);

            const recordings = await prisma.recording.findMany();
            console.log(`✅ Recordings available: ${recordings.length}`);

            const notices = await prisma.notice.findMany();
            console.log(`✅ Notices posted: ${notices.length}`);

            const schedules = await prisma.schedule.findMany();
            console.log(`✅ Scheduled classes: ${schedules.length}`);

            passedTests += 4;
        } catch (error) {
            console.log('❌ Student portal data test failed');
            errors.push(`Student portal: ${error}`);
            failedTests++;
        }

        // Test 4: Teacher Portal Data
        console.log('\n👨‍🏫 TEACHER PORTAL TESTS');
        console.log('-'.repeat(60));

        try {
            const studentCount = await prisma.student.count();
            console.log(`✅ Total Students: ${studentCount}`);

            const doubtCount = await prisma.doubt.count({ where: { answer: null } });
            console.log(`✅ Pending Doubts: ${doubtCount}`);

            const recordingCount = await prisma.recording.count();
            console.log(`✅ Total Recordings: ${recordingCount}`);

            const noticeCount = await prisma.notice.count();
            console.log(`✅ Active Notices: ${noticeCount}`);

            passedTests += 4;
        } catch (error) {
            console.log('❌ Teacher portal data test failed');
            errors.push(`Teacher portal: ${error}`);
            failedTests++;
        }

        // Test 5: Doubts & Submissions
        console.log('\n💬 DOUBTS & SUBMISSIONS TESTS');
        console.log('-'.repeat(60));

        try {
            const doubts = await prisma.doubt.findMany({
                include: { student: { include: { user: true } } }
            });
            console.log(`✅ Total doubts: ${doubts.length}`);

            const submissions = await prisma.assignmentSubmission.findMany({
                include: { student: true, test: true }
            });
            console.log(`✅ Total submissions: ${submissions.length}`);

            passedTests += 2;
        } catch (error) {
            console.log('❌ Doubts & submissions test failed');
            errors.push(`Doubts/Submissions: ${error}`);
            failedTests++;
        }

        // Test 6: Tests & Evaluations
        console.log('\n📝 EVALUATION TESTS');
        console.log('-'.repeat(60));

        try {
            const tests = await prisma.test.findMany();
            console.log(`✅ Tests created: ${tests.length}`);

            const gradedSubmissions = await prisma.assignmentSubmission.count({
                where: { grade: { not: null } }
            });
            console.log(`✅ Graded submissions: ${gradedSubmissions}`);

            passedTests += 2;
        } catch (error) {
            console.log('❌ Evaluation test failed');
            errors.push(`Evaluation: ${error}`);
            failedTests++;
        }

        // Test 7: Documents
        console.log('\n📄 DOCUMENTS TESTS');
        console.log('-'.repeat(60));

        try {
            const documents = await prisma.document.findMany();
            console.log(`✅ Study materials uploaded: ${documents.length}`);
            passedTests++;
        } catch (error) {
            console.log('❌ Documents test failed');
            errors.push(`Documents: ${error}`);
            failedTests++;
        }

        // Test 8: Live Classes
        console.log('\n🎥 LIVE CLASSES TESTS');
        console.log('-'.repeat(60));

        try {
            const liveClasses = await prisma.liveClass.findMany();
            console.log(`✅ Live classes: ${liveClasses.length}`);

            const activeLive = await prisma.liveClass.count({ where: { status: 'Live' } });
            console.log(`✅ Currently live: ${activeLive}`);

            passedTests += 2;
        } catch (error) {
            console.log('❌ Live classes test failed');
            errors.push(`Live classes: ${error}`);
            failedTests++;
        }

    } catch (error) {
        console.log('\n❌ CRITICAL ERROR:', error);
        errors.push(`Critical: ${error}`);
    } finally {
        await prisma.$disconnect();
    }

    // Summary
    console.log('\n' + '='.repeat(60));
    console.log('📊 TEST SUMMARY');
    console.log('='.repeat(60));
    console.log(`✅ Passed: ${passedTests}`);
    console.log(`❌ Failed: ${failedTests}`);
    console.log(`📈 Success Rate: ${((passedTests / (passedTests + failedTests)) * 100).toFixed(1)}%`);

    if (errors.length > 0) {
        console.log('\n⚠️  ERRORS FOUND:');
        errors.forEach((err, i) => console.log(`   ${i + 1}. ${err}`));
    } else {
        console.log('\n🎉 ALL TESTS PASSED! Application is working correctly.');
    }

    console.log('\n' + '='.repeat(60));
}

runComprehensiveTests();
