import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

interface ShoppingItem {
  id: number
  name: string
  checked: boolean
}

function App() {
  const [items, setItems] = useState<ShoppingItem[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchItems()
  }, [])

  const fetchItems = async () => {
    const { data, error } = await supabase
      .from('shopping_items')
      .select('id, name, checked')
      .order('created_at', { ascending: true })
    if (!error && data) setItems(data)
    setLoading(false)
  }

  const addItem = async () => {
    const name = input.trim()
    if (!name) return
    const { data, error } = await supabase
      .from('shopping_items')
      .insert({ name, checked: false })
      .select()
      .single()
    if (!error && data) {
      setItems([...items, data])
      setInput('')
    }
  }

  const toggleItem = async (id: number, checked: boolean) => {
    const { error } = await supabase
      .from('shopping_items')
      .update({ checked: !checked })
      .eq('id', id)
    if (!error) {
      setItems(items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      ))
    }
  }

  const deleteItem = async (id: number) => {
    const { error } = await supabase
      .from('shopping_items')
      .delete()
      .eq('id', id)
    if (!error) {
      setItems(items.filter(item => item.id !== id))
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') addItem()
  }

  if (loading) return <div className="app"><p className="empty">로딩 중...</p></div>

  return (
    <div className="app">
      <h1>쇼핑 리스트</h1>
      <div className="input-row">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="아이템을 입력하세요"
          autoFocus
        />
        <button className="add-btn" onClick={addItem}>추가</button>
      </div>
      <ul className="item-list">
        {items.map(item => (
          <li key={item.id} className={item.checked ? 'checked' : ''}>
            <label>
              <input
                type="checkbox"
                checked={item.checked}
                onChange={() => toggleItem(item.id, item.checked)}
              />
              <span className="item-name">{item.name}</span>
            </label>
            <button className="delete-btn" onClick={() => deleteItem(item.id)}>
              삭제
            </button>
          </li>
        ))}
      </ul>
      {items.length === 0 && <p className="empty">리스트가 비어있습니다</p>}
    </div>
  )
}

export default App
