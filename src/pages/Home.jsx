import { prankPages } from './pageConfig'

function Home({ onOpen }) {
  return (
    <main className="app-shell page page-home">
      <header className="header-row page-header">
        <h1>Prank Pages</h1>
      </header>

      <section className="card-grid page-stage home-grid">
        {prankPages.map((page) => (
          <article className="card home-card" key={page.id}>
            <h2>{page.title}</h2>
            <button type="button" onClick={() => onOpen(page.id)}>
              Open
            </button>
          </article>
        ))}
      </section>
    </main>
  )
}

export default Home
