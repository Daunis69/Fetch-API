import { useEffect, useState } from 'react'
import Joke from './components/Joke.jsx'
import localJokes from './data/jokes.json'

const API_URL =
  'https://v2.jokeapi.dev/joke/Any?safe-mode&type=twopart&amount=10'

function App() {
  const [jokes, setJokes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function fetchJokes() {
      try {
        const response = await fetch(API_URL)
        if (!response.ok) {
          throw new Error(`Server responded with ${response.status}`)
        }
        const data = await response.json()
        if (data.error) {
          throw new Error(data.message)
        }
        const jokesFromAPI = data.jokes.map((joke) => ({
          id: joke.id,
          type: joke.category.toLowerCase(),
          setup: joke.setup,
          punchline: joke.delivery,
        }))
        setJokes(jokesFromAPI)
      } catch (err) {
        setError(err.message)
        setJokes(localJokes)
      } finally {
        setLoading(false)
      }
    }

    fetchJokes()
  }, [])

  return (
    <main className="app">
      <h1>Joki</h1>
      {loading ? (
        <p className="loading">Lādējas...</p>
      ) : (
        <>
          {error && (
            <p className="error">
              API nav pieejams ({error}), rādu rezerves jokus.
            </p>
          )}
          <div className="jokes">
            {jokes.map((joke) => (
              <Joke key={joke.id} {...joke} />
            ))}
          </div>
        </>
      )}
    </main>
  )
}

export default App
