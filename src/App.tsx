import { useState } from 'react'
import { useCookie } from './useCookie'

function App() {
  const { value, setCookie, deleteCookie } = useCookie('username')
  const [name, setName] = useState(value)

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setCookie(name)
  }

  function handleDelete() {
    deleteCookie()
    setName('')
  }

  return (
    <main>
      <h1>Cookie POC</h1>

      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Type a name"
        />

        <div className="buttons">
          <button type="submit">Save cookie</button>
          <button type="button" onClick={handleDelete}>
            Delete cookie
          </button>
        </div>
      </form>

      <p>
        Cookie value: <strong>{value || 'empty'}</strong>
      </p>
    </main>
  )
}

export default App
