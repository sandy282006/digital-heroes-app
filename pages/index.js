import { supabase } from '../lib/supabaseClient'
import { useEffect } from 'react'

export default function Home() {
  useEffect(() => {
    async function testConnection() {
      const { data, error } = await supabase.from('test_table').select('*')
      console.log('Data:', data, 'Error:', error)
    }
    testConnection()
  }, [])

  return <h1>🚀 Digital Heroes App</h1>
}