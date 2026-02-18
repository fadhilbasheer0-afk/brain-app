import { supabaseAdmin } from './supabase'

// Simple cache for performance
const cache = new Map<string, { data: any; timestamp: number }>()
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

function getCachedData(key: string): any | null {
  const cached = cache.get(key)
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return cached.data
  }
  return null
}

function setCachedData(key: string, data: any): void {
  cache.set(key, { data, timestamp: Date.now() })
}

// Optimized database operations
export const optimizedDb = {
  // Fast student dashboard data fetch
  getStudentDashboardData: async (userId: string) => {
    const cacheKey = `student_dashboard_${userId}`
    const cached = getCachedData(cacheKey)
    
    if (cached) return cached

    try {
      // Get student data first
      const { data: student, error: studentError } = await supabaseAdmin
        .from('students')
        .select('*, users(*)')
        .eq('user_id', userId)
        .single()

      if (studentError || !student) throw new Error('Student not found')

      // Fetch all data in parallel for better performance
      const [
        noticesResult,
        recordingsResult,
        schedulesResult,
        documentsResult,
        doubtsResult
      ] = await Promise.all([
        supabaseAdmin
          .from('notices')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(1),
        
        supabaseAdmin
          .from('recordings')
          .select('*')
          .eq('grade', student.grade)
          .order('date', { ascending: false })
          .limit(5),
        
        supabaseAdmin
          .from('schedules')
          .select('*')
          .gte('date', new Date().toISOString().split('T')[0])
          .order('date', { ascending: true })
          .limit(5),
        
        supabaseAdmin
          .from('documents')
          .select('*')
          .eq('grade', student.grade)
          .order('created_at', { ascending: false })
          .limit(5),
        
        supabaseAdmin
          .from('doubts')
          .select('*')
          .eq('student_id', student.id)
          .order('created_at', { ascending: false })
          .limit(5)
      ])

      const result = {
        student: {
          id: student.id,
          studentId: student.student_id,
          grade: student.grade,
          status: student.status,
          user: student.users,
          createdAt: student.created_at,
          updatedAt: student.updated_at
        },
        latestNotice: noticesResult.data?.[0] || null,
        recordings: recordingsResult.data?.map((r: any) => ({
          id: r.id,
          title: r.title,
          subject: r.subject,
          grade: r.grade,
          url: r.url,
          duration: r.duration,
          date: r.date,
          createdAt: r.created_at,
          updatedAt: r.updated_at
        })) || [],
        schedules: schedulesResult.data?.map((s: any) => ({
          id: s.id,
          title: s.title,
          subject: s.subject,
          grade: s.grade,
          date: s.date,
          startTime: s.start_time,
          endTime: s.end_time,
          teacherId: s.teacher_id,
          createdAt: s.created_at,
          updatedAt: s.updated_at
        })) || [],
        documents: documentsResult.data?.map((d: any) => ({
          id: d.id,
          title: d.title,
          subject: d.subject,
          grade: d.grade,
          url: d.url,
          fileType: d.file_type,
          createdAt: d.created_at,
          updatedAt: d.updated_at
        })) || [],
        doubts: doubtsResult.data?.map((d: any) => ({
          id: d.id,
          question: d.question,
          answer: d.answer,
          status: d.status,
          studentId: d.student_id,
          createdAt: d.created_at,
          updatedAt: d.updated_at
        })) || []
      }

      setCachedData(cacheKey, result)
      return result
    } catch (error) {
      console.error('Dashboard data fetch error:', error)
      throw error
    }
  },
  
  // Fast teacher dashboard data fetch
  getTeacherDashboardData: async () => {
    const cacheKey = 'teacher_dashboard_stats'
    const cached = getCachedData(cacheKey)
    
    if (cached) return cached

    try {
      // Parallel queries for teacher stats
      const [
        studentCount,
        noticeCount,
        recordingCount,
        doubtCount,
        scheduleCount
      ] = await Promise.all([
        supabaseAdmin.from('students').select('*', { count: 'exact', head: true }),
        supabaseAdmin.from('notices').select('*', { count: 'exact', head: true }),
        supabaseAdmin.from('recordings').select('*', { count: 'exact', head: true }),
        supabaseAdmin.from('doubts').select('*', { count: 'exact', head: true }).is('answer', null),
        supabaseAdmin.from('schedules').select('*', { count: 'exact', head: true }).gte('date', new Date().toISOString().split('T')[0])
      ])

      const result = {
        studentCount: studentCount.count || 0,
        noticeCount: noticeCount.count || 0,
        recordingCount: recordingCount.count || 0,
        doubtCount: doubtCount.count || 0,
        scheduleCount: scheduleCount.count || 0
      }

      setCachedData(cacheKey, result)
      return result
    } catch (error) {
      console.error('Teacher dashboard error:', error)
      throw error
    }
  },

  // Clear cache function
  clearCache: (pattern?: string) => {
    if (pattern) {
      for (const key of cache.keys()) {
        if (key.includes(pattern)) {
          cache.delete(key)
        }
      }
    } else {
      cache.clear()
    }
  }
}
