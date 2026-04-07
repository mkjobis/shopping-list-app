import { useState } from 'react'
import './App.css'

interface ShoppingItem {
  id: number
  name: string
  checked: boolean
}

function App() {
  const [items, setItems] = useState<ShoppingItem[]>([])
  const [input, setInput] = useState('')

  const addItem = () => {
    const name = input.trim()
    if (!name) return
    setItems([...items, { id: Date.now(), name, checked: false }])
    setInput('')
  }

  const toggleItem = (id: number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, checked: !item.checked } : item
    ))
  }

  const deleteItem = (id: number) => {
    setItems(items.filter(item => item.id !== id))
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') addItem()
  }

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
                onChange={() => toggleItem(item.id)}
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
