import { supabaseAdmin } from './lib/supabase'

async function createTestData() {
    console.log('🌱 Creating test data in Supabase...')
    
    try {
        // Create a test user
        const { data: user, error: userError } = await supabaseAdmin
            .from('users')
            .insert({
                email: 'test@brain.app',
                password: 'test123',
                name: 'Test User',
                role: 'student'
            })
            .select()
            .single()
        
        if (userError) {
            console.error('❌ Error creating user:', userError)
            return
        }
        
        console.log('✅ Created test user:', user.name)
        
        // Create a test student
        const { data: student, error: studentError } = await supabaseAdmin
            .from('students')
            .insert({
                user_id: user.id,
                student_id: 'TEST001',
                grade: '10th',
                status: 'Active'
            })
            .select()
            .single()
        
        if (studentError) {
            console.error('❌ Error creating student:', studentError)
            return
        }
        
        console.log('✅ Created test student:', student.student_id)
        
        // Create a test notice
        const { data: notice, error: noticeError } = await supabaseAdmin
            .from('notices')
            .insert({
                title: 'Welcome to BRAIN!',
                content: 'This is a test notice from your Supabase database.'
            })
            .select()
            .single()
        
        if (noticeError) {
            console.error('❌ Error creating notice:', noticeError)
            return
        }
        
        console.log('✅ Created test notice:', notice.title)
        
        // Create a test doubt
        const { data: doubt, error: doubtError } = await supabaseAdmin
            .from('doubts')
            .insert({
                student_id: student.id,
                question: 'How do I connect to Supabase?',
                status: 'Open'
            })
            .select()
            .single()
        
        if (doubtError) {
            console.error('❌ Error creating doubt:', doubtError)
            return
        }
        
        console.log('✅ Created test doubt')
        
        console.log('🎉 Test data created successfully!')
        console.log('📊 Summary:')
        console.log(`- Users: 1`)
        console.log(`- Students: 1`)
        console.log(`- Notices: 1`)
        console.log(`- Doubts: 1`)
        
    } catch (error) {
        console.error('❌ Failed to create test data:', error)
    }
}

createTestData()
