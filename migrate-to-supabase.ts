import { supabaseAdmin } from './supabase'
import prisma from './db'

export async function migrateToSupabase() {
    console.log('🚀 Starting migration to Supabase...')
    
    try {
        // Migrate Users
        console.log('📤 Migrating users...')
        const users = await prisma.user.findMany()
        
        for (const user of users) {
            const { error } = await supabaseAdmin
                .from('users')
                .upsert({
                    id: user.id,
                    email: user.email,
                    password: user.password,
                    name: user.name,
                    role: user.role,
                    created_at: user.createdAt,
                    updated_at: user.updatedAt
                })
            
            if (error) {
                console.error(`❌ Error migrating user ${user.email}:`, error)
            } else {
                console.log(`✅ Migrated user: ${user.email}`)
            }
        }
        
        // Migrate Students
        console.log('📤 Migrating students...')
        const students = await prisma.student.findMany({ include: { user: true } })
        
        for (const student of students) {
            const { error } = await supabaseAdmin
                .from('students')
                .upsert({
                    id: student.id,
                    user_id: student.userId,
                    student_id: student.studentId,
                    grade: student.grade,
                    status: student.status,
                    created_at: student.createdAt,
                    updated_at: student.updatedAt
                })
            
            if (error) {
                console.error(`❌ Error migrating student ${student.studentId}:`, error)
            } else {
                console.log(`✅ Migrated student: ${student.studentId}`)
            }
        }
        
        // Migrate Teachers
        console.log('📤 Migrating teachers...')
        const teachers = await prisma.teacher.findMany({ include: { user: true } })
        
        for (const teacher of teachers) {
            const { error } = await supabaseAdmin
                .from('teachers')
                .upsert({
                    id: teacher.id,
                    user_id: teacher.userId,
                    employee_id: teacher.employeeId,
                    department: teacher.department,
                    status: teacher.status,
                    created_at: teacher.createdAt,
                    updated_at: teacher.updatedAt
                })
            
            if (error) {
                console.error(`❌ Error migrating teacher ${teacher.employeeId}:`, error)
            } else {
                console.log(`✅ Migrated teacher: ${teacher.employeeId}`)
            }
        }
        
        // Migrate Notices
        console.log('📤 Migrating notices...')
        const notices = await prisma.notice.findMany()
        
        for (const notice of notices) {
            const { error } = await supabaseAdmin
                .from('notices')
                .upsert({
                    id: notice.id,
                    title: notice.title,
                    content: notice.content,
                    created_at: notice.createdAt,
                    updated_at: notice.updatedAt
                })
            
            if (error) {
                console.error(`❌ Error migrating notice ${notice.title}:`, error)
            } else {
                console.log(`✅ Migrated notice: ${notice.title}`)
            }
        }
        
        // Migrate Recordings
        console.log('📤 Migrating recordings...')
        const recordings = await prisma.recording.findMany()
        
        for (const recording of recordings) {
            const { error } = await supabaseAdmin
                .from('recordings')
                .upsert({
                    id: recording.id,
                    title: recording.title,
                    subject: recording.subject,
                    grade: recording.grade,
                    url: recording.url,
                    duration: recording.duration,
                    date: recording.date,
                    created_at: recording.createdAt,
                    updated_at: recording.updatedAt
                })
            
            if (error) {
                console.error(`❌ Error migrating recording ${recording.title}:`, error)
            } else {
                console.log(`✅ Migrated recording: ${recording.title}`)
            }
        }
        
        // Migrate Schedules
        console.log('📤 Migrating schedules...')
        const schedules = await prisma.schedule.findMany()
        
        for (const schedule of schedules) {
            const { error } = await supabaseAdmin
                .from('schedules')
                .upsert({
                    id: schedule.id,
                    title: schedule.title,
                    subject: schedule.subject,
                    grade: schedule.grade,
                    date: schedule.date,
                    start_time: schedule.startTime,
                    end_time: schedule.endTime,
                    teacher_id: schedule.teacherId,
                    created_at: schedule.createdAt,
                    updated_at: schedule.updatedAt
                })
            
            if (error) {
                console.error(`❌ Error migrating schedule ${schedule.title}:`, error)
            } else {
                console.log(`✅ Migrated schedule: ${schedule.title}`)
            }
        }
        
        // Migrate Doubts
        console.log('📤 Migrating doubts...')
        const doubts = await prisma.doubt.findMany()
        
        for (const doubt of doubts) {
            const { error } = await supabaseAdmin
                .from('doubts')
                .upsert({
                    id: doubt.id,
                    student_id: doubt.studentId,
                    question: doubt.question,
                    answer: doubt.answer,
                    status: doubt.status,
                    created_at: doubt.createdAt,
                    updated_at: doubt.updatedAt
                })
            
            if (error) {
                console.error(`❌ Error migrating doubt:`, error)
            } else {
                console.log(`✅ Migrated doubt`)
            }
        }
        
        // Migrate Submissions
        console.log('📤 Migrating submissions...')
        const submissions = await prisma.submission.findMany()
        
        for (const submission of submissions) {
            const { error } = await supabaseAdmin
                .from('submissions')
                .upsert({
                    id: submission.id,
                    student_id: submission.studentId,
                    test_id: submission.testId,
                    content: submission.content,
                    file_url: submission.fileUrl,
                    grade: submission.grade,
                    submitted_at: submission.submittedAt,
                    graded_at: submission.gradedAt
                })
            
            if (error) {
                console.error(`❌ Error migrating submission:`, error)
            } else {
                console.log(`✅ Migrated submission`)
            }
        }
        
        // Migrate Documents
        console.log('📤 Migrating documents...')
        const documents = await prisma.document.findMany()
        
        for (const document of documents) {
            const { error } = await supabaseAdmin
                .from('documents')
                .upsert({
                    id: document.id,
                    title: document.title,
                    subject: document.subject,
                    grade: document.grade,
                    url: document.url,
                    file_type: document.fileType,
                    created_at: document.createdAt,
                    updated_at: document.updatedAt
                })
            
            if (error) {
                console.error(`❌ Error migrating document ${document.title}:`, error)
            } else {
                console.log(`✅ Migrated document: ${document.title}`)
            }
        }
        
        console.log('🎉 Migration completed successfully!')
        
    } catch (error) {
        console.error('❌ Migration failed:', error)
    } finally {
        await prisma.$disconnect()
    }
}

// Run the migration if this file is executed directly
if (require.main === module) {
    migrateToSupabase()
}
