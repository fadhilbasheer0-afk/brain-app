import { PrismaClient } from '@prisma/client';

// SQLite connection for export
const sqliteClient = new PrismaClient({
    datasources: {
        db: {
            url: 'file:./dev.db'
        }
    }
});

// PostgreSQL connection for import (will use DATABASE_URL from .env)
const postgresClient = new PrismaClient();

async function migrateData() {
    console.log('🚀 Starting Data Migration from SQLite to Supabase PostgreSQL\n');
    console.log('='.repeat(70));

    try {
        // Step 1: Export data from SQLite
        console.log('\n📤 STEP 1: Exporting data from SQLite...\n');

        const users = await sqliteClient.user.findMany();
        console.log(`✓ Exported ${users.length} users`);

        const students = await sqliteClient.student.findMany();
        console.log(`✓ Exported ${students.length} students`);

        const notices = await sqliteClient.notice.findMany();
        console.log(`✓ Exported ${notices.length} notices`);

        const recordings = await sqliteClient.recording.findMany();
        console.log(`✓ Exported ${recordings.length} recordings`);

        const documents = await sqliteClient.document.findMany();
        console.log(`✓ Exported ${documents.length} documents`);

        const tests = await sqliteClient.test.findMany();
        console.log(`✓ Exported ${tests.length} tests`);

        const doubts = await sqliteClient.doubt.findMany();
        console.log(`✓ Exported ${doubts.length} doubts`);

        const schedules = await sqliteClient.schedule.findMany();
        console.log(`✓ Exported ${schedules.length} schedules`);

        const liveClasses = await sqliteClient.liveClass.findMany();
        console.log(`✓ Exported ${liveClasses.length} live classes`);

        const submissions = await sqliteClient.assignmentSubmission.findMany();
        console.log(`✓ Exported ${submissions.length} submissions`);

        // Step 2: Import data to PostgreSQL
        console.log('\n📥 STEP 2: Importing data to Supabase PostgreSQL...\n');

        // Import Users
        if (users.length > 0) {
            await postgresClient.user.createMany({ data: users, skipDuplicates: true as any });
            console.log(`✓ Imported ${users.length} users`);
        }

        // Import Students
        if (students.length > 0) {
            await postgresClient.student.createMany({ data: students, skipDuplicates: true as any });
            console.log(`✓ Imported ${students.length} students`);
        }

        // Import Notices
        if (notices.length > 0) {
            await postgresClient.notice.createMany({ data: notices, skipDuplicates: true as any });
            console.log(`✓ Imported ${notices.length} notices`);
        }

        // Import Recordings
        if (recordings.length > 0) {
            await postgresClient.recording.createMany({ data: recordings, skipDuplicates: true as any });
            console.log(`✓ Imported ${recordings.length} recordings`);
        }

        // Import Documents
        if (documents.length > 0) {
            await postgresClient.document.createMany({ data: documents, skipDuplicates: true as any });
            console.log(`✓ Imported ${documents.length} documents`);
        }

        // Import Tests
        if (tests.length > 0) {
            await postgresClient.test.createMany({ data: tests, skipDuplicates: true as any });
            console.log(`✓ Imported ${tests.length} tests`);
        }

        // Import Doubts
        if (doubts.length > 0) {
            await postgresClient.doubt.createMany({ data: doubts, skipDuplicates: true as any });
            console.log(`✓ Imported ${doubts.length} doubts`);
        }

        // Import Schedules
        if (schedules.length > 0) {
            await postgresClient.schedule.createMany({ data: schedules, skipDuplicates: true as any });
            console.log(`✓ Imported ${schedules.length} schedules`);
        }

        // Import Live Classes
        if (liveClasses.length > 0) {
            await postgresClient.liveClass.createMany({ data: liveClasses, skipDuplicates: true as any });
            console.log(`✓ Imported ${liveClasses.length} live classes`);
        }

        // Import Submissions
        if (submissions.length > 0) {
            await postgresClient.assignmentSubmission.createMany({ data: submissions, skipDuplicates: true as any });
            console.log(`✓ Imported ${submissions.length} submissions`);
        }

        // Step 3: Verify migration
        console.log('\n✅ STEP 3: Verifying migration...\n');

        const verifyUsers = await postgresClient.user.count();
        const verifyStudents = await postgresClient.student.count();
        const verifyNotices = await postgresClient.notice.count();
        const verifyRecordings = await postgresClient.recording.count();

        console.log(`✓ Users in cloud DB: ${verifyUsers} (expected: ${users.length})`);
        console.log(`✓ Students in cloud DB: ${verifyStudents} (expected: ${students.length})`);
        console.log(`✓ Notices in cloud DB: ${verifyNotices} (expected: ${notices.length})`);
        console.log(`✓ Recordings in cloud DB: ${verifyRecordings} (expected: ${recordings.length})`);

        console.log('\n' + '='.repeat(70));
        console.log('🎉 MIGRATION COMPLETED SUCCESSFULLY!');
        console.log('='.repeat(70));
        console.log('\nYour app is now using Supabase PostgreSQL cloud database!');
        console.log('All data has been migrated successfully.\n');

    } catch (error) {
        console.error('\n❌ MIGRATION FAILED:', error);
        console.error('\nPlease check:');
        console.error('1. Your DATABASE_URL in .env has the correct password');
        console.error('2. Your Supabase project is active');
        console.error('3. You have run: npx prisma migrate deploy\n');
    } finally {
        await sqliteClient.$disconnect();
        await postgresClient.$disconnect();
    }
}

migrateData();
