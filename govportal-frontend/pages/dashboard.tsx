import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function Dashboard() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      const { data } = await supabase
        .from('users')
        .select('*')
        .eq('id', user.id)
        .single()
      setUser(data)
    }
    fetchUser()
  }, [])

  if (!user) return <div>Загрузка...</div>

  return (
    <div>
      <h1>Добро пожаловать, {user.nickname}!</h1>
      <p>Ваша роль: {user.role}</p>
      {user.role === 'prosecutor' && (
        <button onClick={() => window.location.href='/acts-gov'}>
          Создать акт
        </button>
      )}
    </div>
  )
}