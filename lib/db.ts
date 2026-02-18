import { supabaseAdmin } from './supabase'

// Database operations using Supabase
const db = {
    // User operations
    user: {
        findUnique: async ({ where }: { where: { email?: string; id?: string } }) => {
            let query = supabaseAdmin.from('users').select('*')
            
            if (where.email) {
                query = query.eq('email', where.email)
            } else if (where.id) {
                query = query.eq('id', where.id)
            }
            
            const { data, error } = await query.single()
            
            if (error) throw error
            return data
        },
        
        findMany: async () => {
            const { data, error } = await supabaseAdmin
                .from('users')
                .select('*')
            
            if (error) throw error
            return data
        },
        
        create: async ({ data }: { data: any }) => {
            const { data: result, error } = await supabaseAdmin
                .from('users')
                .insert(data)
                .select()
                .single()
            
            if (error) throw error
            return result
        }
    },
    
    // Student operations
    student: {
        findMany: async ({ include }: { include?: { user?: boolean } } = {}) => {
            let query = supabaseAdmin.from('students').select('*')
            
            if (include?.user) {
                query = query.select('*, users(*)')
            }
            
            const { data, error } = await query
            if (error) throw error
            
            // Transform data to match Prisma format
            return data.map((student: any) => ({
                ...student,
                user: include?.user ? student.users : undefined,
                studentId: student.student_id,
                createdAt: student.created_at,
                updatedAt: student.updated_at
            }))
        },
        
        count: async () => {
            const { count, error } = await supabaseAdmin
                .from('students')
                .select('*', { count: 'exact', head: true })
            
            if (error) throw error
            return count || 0
        },
        
        create: async ({ data }: { data: any }) => {
            const { data: result, error } = await supabaseAdmin
                .from('students')
                .insert({
                    user_id: data.userId,
                    student_id: data.studentId,
                    grade: data.grade,
                    status: data.status
                })
                .select()
                .single()
            
            if (error) throw error
            return result
        },
        
        delete: async ({ where }: { where: { id: string } }) => {
            const { error } = await supabaseAdmin
                .from('students')
                .delete()
                .eq('id', where.id)
            
            if (error) throw error
        }
    },
    
    // Teacher operations
    teacher: {
        findMany: async ({ include }: { include?: { user?: boolean } } = {}) => {
            let query = supabaseAdmin.from('teachers').select('*')
            
            if (include?.user) {
                query = query.select('*, users(*)')
            }
            
            const { data, error } = await query
            if (error) throw error
            
            return data.map((teacher: any) => ({
                ...teacher,
                user: include?.user ? teacher.users : undefined,
                employeeId: teacher.employee_id,
                createdAt: teacher.created_at,
                updatedAt: teacher.updated_at
            }))
        }
    },
    
    // Notice operations
    notice: {
        findMany: async ({ orderBy }: { orderBy?: { createdAt: 'desc' } } = {}) => {
            const { data, error } = await supabaseAdmin
                .from('notices')
                .select('*')
                .order('created_at', { ascending: false })
            
            if (error) throw error
            
            return data.map((notice: any) => ({
                ...notice,
                createdAt: notice.created_at,
                updatedAt: notice.updated_at
            }))
        },
        
        count: async () => {
            const { count, error } = await supabaseAdmin
                .from('notices')
                .select('*', { count: 'exact', head: true })
            
            if (error) throw error
            return count || 0
        },
        
        createMany: async ({ data }: { data: any[] }) => {
            const { data: result, error } = await supabaseAdmin
                .from('notices')
                .insert(data)
                .select()
            
            if (error) throw error
            return result
        }
    },
    
    // Recording operations
    recording: {
        findMany: async ({ orderBy }: { orderBy?: { date: 'desc' } } = {}) => {
            const { data, error } = await supabaseAdmin
                .from('recordings')
                .select('*')
                .order('date', { ascending: false })
            
            if (error) throw error
            
            return data.map((recording: any) => ({
                ...recording,
                createdAt: recording.created_at,
                updatedAt: recording.updated_at
            }))
        },
        
        count: async () => {
            const { count, error } = await supabaseAdmin
                .from('recordings')
                .select('*', { count: 'exact', head: true })
            
            if (error) throw error
            return count || 0
        },
        
        createMany: async ({ data }: { data: any[] }) => {
            const { data: result, error } = await supabaseAdmin
                .from('recordings')
                .insert(data)
                .select()
            
            if (error) throw error
            return result
        }
    },
    
    // Schedule operations
    schedule: {
        findMany: async ({ where, orderBy }: { where?: { date?: { gte: Date } }; orderBy?: { date: 'asc' } } = {}) => {
            let query = supabaseAdmin.from('schedules').select('*')
            
            if (where?.date) {
                query = query.gte('date', where.date.gte.toISOString().split('T')[0])
            }
            
            if (orderBy?.date) {
                query = query.order('date', { ascending: true })
            }
            
            const { data, error } = await query
            if (error) throw error
            
            return data.map((schedule: any) => ({
                ...schedule,
                startTime: schedule.start_time,
                endTime: schedule.end_time,
                teacherId: schedule.teacher_id,
                createdAt: schedule.created_at,
                updatedAt: schedule.updated_at
            }))
        },
        
        count: async ({ where }: { where?: { date?: { gte: Date } } } = {}) => {
            let query = supabaseAdmin.from('schedules').select('*', { count: 'exact', head: true })
            
            if (where?.date) {
                query = query.gte('date', where.date.gte.toISOString().split('T')[0])
            }
            
            const { count, error } = await query
            if (error) throw error
            return count || 0
        }
    },
    
    // Doubt operations
    doubt: {
        findMany: async ({ include, where, orderBy }: { include?: { student?: { include?: { user?: boolean } } }; where?: { answer?: null }; orderBy?: { createdAt: 'desc' } } = {}) => {
            let query = supabaseAdmin.from('doubts').select('*')
            
            if (where?.answer === null) {
                query = query.is('answer', null)
            }
            
            if (orderBy?.createdAt) {
                query = query.order('created_at', { ascending: false })
            }
            
            const { data, error } = await query
            if (error) throw error
            
            // Transform data to match Prisma format
            return data.map((doubt: any) => ({
                ...doubt,
                studentId: doubt.student_id,
                createdAt: doubt.created_at,
                updatedAt: doubt.updated_at
            }))
        },
        
        count: async ({ where }: { where?: { answer?: null } } = {}) => {
            let query = supabaseAdmin.from('doubts').select('*', { count: 'exact', head: true })
            
            if (where?.answer === null) {
                query = query.is('answer', null)
            }
            
            const { count, error } = await query
            if (error) throw error
            return count || 0
        },
        
        createMany: async ({ data }: { data: any[] }) => {
            const { data: result, error } = await supabaseAdmin
                .from('doubts')
                .insert(data)
                .select()
            
            if (error) throw error
            return result
        },
        
        create: async ({ data }: { data: any }) => {
            const { data: result, error } = await supabaseAdmin
                .from('doubts')
                .insert({
                    student_id: data.studentId,
                    question: data.question,
                    answer: data.answer,
                    status: data.status
                })
                .select()
                .single()
            
            if (error) throw error
            return result
        }
    },
    
    // Document operations
    document: {
        findMany: async () => {
            const { data, error } = await supabaseAdmin
                .from('documents')
                .select('*')
            
            if (error) throw error
            
            return data.map((doc: any) => ({
                ...doc,
                fileType: doc.file_type,
                createdAt: doc.created_at,
                updatedAt: doc.updated_at
            }))
        }
    },
    
    // Submission operations
    submission: {
        findMany: async ({ where }: { where?: { studentId?: string } } = {}) => {
            let query = supabaseAdmin.from('submissions').select('*')
            
            if (where?.studentId) {
                query = query.eq('student_id', where.studentId)
            }
            
            const { data, error } = await query
            if (error) throw error
            
            return data.map((submission: any) => ({
                ...submission,
                studentId: submission.student_id,
                testId: submission.test_id,
                fileUrl: submission.file_url,
                submittedAt: submission.submitted_at,
                gradedAt: submission.graded_at
            }))
        }
    }
}

export default db as any
