import { supabaseAdmin } from './lib/supabase'

async function testSupabaseConnection() {
    console.log('🔍 Testing Supabase connection...')
    
    try {
        // Test basic connection
        const { data, error } = await supabaseAdmin
            .from('users')
            .select('count')
            .limit(1)
        
        if (error) {
            console.error('❌ Supabase connection failed:', error.message)
            return false
        }
        
        console.log('✅ Supabase connection successful!')
        
        // Test if tables exist
        const tables = ['users', 'students', 'teachers', 'notices', 'recordings', 'schedules', 'doubts', 'submissions', 'documents']
        
        for (const table of tables) {
            try {
                const { data: tableData, error: tableError } = await supabaseAdmin
                    .from(table)
                    .select('count')
                    .limit(1)
                
                if (tableError) {
                    console.log(`⚠️  Table '${table}' may not exist:`, tableError.message)
                } else {
                    console.log(`✅ Table '${table}' exists`)
                }
            } catch (err) {
                console.log(`⚠️  Error checking table '${table}':`, err)
            }
        }
        
        return true
        
    } catch (error) {
        console.error('❌ Connection test failed:', error)
        return false
    }
}

testSupabaseConnection()
