import { supabase } from '../lib/supabaseClient'

export default function Register() {
  const [nickname, setNickname] = useState('')
  const [staticId, setStaticId] = useState('')
  const [faction, setFaction] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const { data, error } = await supabase
      .from('users')
      .insert([{ nickname, static_id: staticId, faction }])
    
    if (error) alert(error.message)
    else alert('Регистрация успешна!')
  }

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        placeholder="Никнейм" 
        value={nickname}
        onChange={(e) => setNickname(e.target.value)}
      />
      <input 
        type="text" 
        placeholder="Static ID" 
        value={staticId}
        onChange={(e) => setStaticId(e.target.value)}
      />
      <select value={faction} onChange={(e) => setFaction(e.target.value)}>
        <option value="">Выберите фракцию</option>
        <option value="LSPD">LSPD</option>
        <option value="GOV">Правительство</option>
      </select>
      <button type="submit">Зарегистрироваться</button>
    </form>
  )
}