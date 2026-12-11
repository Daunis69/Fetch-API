function Joke({ type, setup, punchline }) {
  return (
    <article className="joke">
      <span className={`joke-type joke-type--${type}`}>{type}</span>
      <p className="joke-setup">{setup}</p>
      <p className="joke-punchline">{punchline}</p>
    </article>
  )
}

export default Joke
