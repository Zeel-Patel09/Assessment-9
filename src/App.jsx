import { useState } from 'react'
import './App.css'

const initialItems = [
  { id: 1, name: 'Learn React Hooks', category: 'Study', done: false },
  { id: 2, name: 'Build Portfolio', category: 'Project', done: true },
]

export default function App() {
  const [items, setItems] = useState(initialItems)
  const [form, setForm] = useState({ name: '', category: '' })
  const [editId, setEditId] = useState(null)

  const resetForm = () => { setForm({ name: '', category: '' }); setEditId(null) }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return
    if (editId) {
      setItems(items.map((i) => (i.id === editId ? { ...i, ...form } : i)))
    } else {
      setItems([...items, { id: Date.now(), ...form, done: false }])
    }
    resetForm()
  }

  const handleEdit = (item) => {
    setForm({ name: item.name, category: item.category })
    setEditId(item.id)
  }

  const handleDelete = (id) => setItems(items.filter((i) => i.id !== id))
  const toggleDone = (id) => setItems(items.map((i) => (i.id === id ? { ...i, done: !i.done } : i)))

  return (
    <div className="crud-app">
      <h1>📋 CRUD Application</h1>
      <p className="subtitle">Assessment 9 — React Hooks</p>

      <form onSubmit={handleSubmit} className="crud-form">
        <input
          placeholder="Item name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          placeholder="Category"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />
        <button type="submit">{editId ? 'Update' : 'Create'}</button>
        {editId && <button type="button" onClick={resetForm} className="cancel">Cancel</button>}
      </form>

      <table>
        <thead>
          <tr><th>Name</th><th>Category</th><th>Status</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id} className={item.done ? 'done' : ''}>
              <td>{item.name}</td>
              <td><span className="tag">{item.category}</span></td>
              <td>
                <button className="toggle" onClick={() => toggleDone(item.id)}>
                  {item.done ? '✅ Done' : '⏳ Pending'}
                </button>
              </td>
              <td className="actions">
                <button onClick={() => handleEdit(item)}>Edit</button>
                <button onClick={() => handleDelete(item.id)} className="delete">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {items.length === 0 && <p className="empty">No items. Create one above!</p>}
    </div>
  )
}
