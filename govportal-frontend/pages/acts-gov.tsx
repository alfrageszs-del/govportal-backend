import { useState } from 'react'
import { supabase } from '../lib/supabaseClient'

export default function ActsGov() {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { data: { user } } = await supabase.auth.getUser()
    const { error } = await supabase
      .from('acts_gov')
      .insert([{ 
        author_id: user.id, 
        title, 
        content 
      }])
    
    if (error) alert(error.message)
    else alert('Акт опубликован!')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Название акта"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Текст акта"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <button type="submit">Опубликовать</button>
    </form>
  )
}