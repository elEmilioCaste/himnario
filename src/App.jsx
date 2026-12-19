import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import data from './data/himnario.json'
import { buildIndex, highlight, search, tokenize } from './search'
import './App.css'

const SONGS = { h: data.himnos, c: data.coritos }
const INDEX = buildIndex(data.himnos, data.coritos)

// ---------- utilidades ----------
function parseHash() {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [path, qs] = raw.split('?')
  return { parts: path.split('/').filter(Boolean), params: new URLSearchParams(qs || '') }
}

function useRoute() {
  const [route, setRoute] = useState(parseHash)
  useEffect(() => {
    const onChange = () => setRoute(parseHash())
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

function useStored(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const v = localStorage.getItem(key)
      return v === null ? initial : JSON.parse(v)
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* almacenamiento no disponible */
    }
  }, [key, value])
  return [value, setValue]
}

const IS_IOS = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
const IS_STANDALONE = window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true

const songKey = (kind, n) => `${kind}${n}`
const songHref = (kind, n, q) => `#/${kind}/${n}${q ? `?q=${encodeURIComponent(q)}` : ''}`

function Marked({ text, tokens }) {
  return highlight(text, tokens).map((p, i) => (p.mark ? <mark key={i}>{p.text}</mark> : <span key={i}>{p.text}</span>))
}

function sectionTitle(label) {
  if (label === 'CORO') return 'Coro'
  return label
}

// ---------- pantalla principal ----------
function Home({ query, setQuery, tab, setTab, sort, setSort, favorites, theme, setTheme, installPrompt, onInstall }) {
  const inputRef = useRef(null)
  const [num, setNum] = useState('')
  const [showIosHelp, setShowIosHelp] = useState(false)
  const results = useMemo(() => search(INDEX, query), [query])
  const tokens = useMemo(() => tokenize(query), [query])
  const searching = query.trim().length > 0

  const list = useMemo(() => {
    let items
    if (tab === 'f') {
      items = favorites
        .map((k) => ({ kind: k[0], n: parseInt(k.slice(1), 10) }))
        .map(({ kind, n }) => SONGS[kind]?.[n - 1] && { kind, song: SONGS[kind][n - 1] })
        .filter(Boolean)
    } else {
      items = SONGS[tab].map((song) => ({ kind: tab, song }))
    }
    if (sort === 'az') items = [...items].sort((a, b) => a.song.t.localeCompare(b.song.t, 'es', { sensitivity: 'base', ignorePunctuation: true }))
    return items
  }, [tab, sort, favorites])

  const goNumber = (e) => {
    e.preventDefault()
    const n = parseInt(num, 10)
    if (n >= 1 && n <= SONGS.h.length) {
      setNum('')
      window.location.hash = songHref('h', n)
    }
  }
  const numInvalid = num !== '' && !(parseInt(num, 10) >= 1 && parseInt(num, 10) <= SONGS.h.length)

  return (
    <div className="home">
      <header className="top">
        <div className="brand">
          <img src="icons/icon-192.png" alt="" width="44" height="44" />
          <h1>Nuestro Himnario</h1>
        </div>
        <button
          className="icon-btn"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          aria-label={theme === 'dark' ? 'Usar modo claro' : 'Usar modo oscuro'}
          title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </header>

      <div className="search-box">
        <label htmlFor="q" className="visually-hidden">
          Buscar himno
        </label>
        <span className="search-icon" aria-hidden="true">
          🔍
        </span>
        <input
          id="q"
          ref={inputRef}
          type="search"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          autoCorrect="off"
          spellCheck="false"
          placeholder="Buscar por nombre o letra…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
        />
        {query && (
          <button
            className="clear-btn"
            onClick={() => {
              setQuery('')
              inputRef.current?.focus()
            }}
            aria-label="Borrar búsqueda"
          >
            ✕
          </button>
        )}
      </div>

      {!searching && (
        <form className="number-box" onSubmit={goNumber}>
          <label htmlFor="num">Ir al himno número:</label>
          <input
            id="num"
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={3}
            enterKeyHint="go"
            value={num}
            onChange={(e) => setNum(e.target.value.replace(/\D/g, ''))}
            aria-invalid={numInvalid}
          />
          <button type="submit" className="go-btn" disabled={!num || numInvalid}>
            Ir
          </button>
        </form>
      )}
      {!searching && numInvalid && <p className="hint">Los himnos van del 1 al {SONGS.h.length}.</p>}

      {installPrompt && !searching && (
        <button className="install-banner" onClick={onInstall}>
          📲 Instalar el himnario en este teléfono
        </button>
      )}

      {IS_IOS && !IS_STANDALONE && !searching && (
        <div className="ios-help">
          <button className="install-banner" onClick={() => setShowIosHelp((v) => !v)} aria-expanded={showIosHelp}>
            📲 ¿Cómo instalar el himnario en el iPhone?
          </button>
          {showIosHelp && (
            <ol>
              <li>
                Toque el botón <strong>Compartir</strong> (el cuadrito con una flecha hacia arriba ⬆).
              </li>
              <li>
                Elija <strong>«Agregar a pantalla de inicio»</strong>.
              </li>
              <li>
                Toque <strong>«Agregar»</strong>. El himnario quedará como una app más.
              </li>
            </ol>
          )}
        </div>
      )}

      {searching ? (
        <section aria-live="polite">
          <p className="count">
            {results.length === 0
              ? 'No se encontró ningún himno. Pruebe con otras palabras.'
              : `${results.length} ${results.length === 1 ? 'resultado' : 'resultados'}`}
          </p>
          <ul className="list">
            {results.map(({ song, line }) => (
              <li key={songKey(song.kind, song.n)}>
                <a className="item" href={songHref(song.kind, song.n, query.trim())}>
                  <span className={`num ${song.kind}`}>{song.kind === 'c' ? `C${song.n}` : song.n}</span>
                  <span className="item-text">
                    <span className="item-title">
                      <Marked text={song.title} tokens={tokens} />
                    </span>
                    {line && (
                      <span className="snippet">
                        «<Marked text={line.text} tokens={tokens} />»
                      </span>
                    )}
                    {song.kind === 'c' && <span className="tag">Corito</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <section>
          <div className="tabs" role="tablist">
            {[
              ['h', `Himnos`],
              ['c', `Coritos`],
              ['f', `★ Favoritos`],
            ].map(([k, label]) => (
              <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'tab active' : 'tab'} onClick={() => setTab(k)}>
                {label}
              </button>
            ))}
          </div>
          <div className="sort">
            <span>Ordenar:</span>
            <button className={sort === 'num' ? 'chip active' : 'chip'} onClick={() => setSort('num')} aria-pressed={sort === 'num'}>
              Por número
            </button>
            <button className={sort === 'az' ? 'chip active' : 'chip'} onClick={() => setSort('az')} aria-pressed={sort === 'az'}>
              Por nombre (A-Z)
            </button>
          </div>
          {tab === 'f' && list.length === 0 && (
            <p className="empty">
              Todavía no tiene favoritos. Abra un himno y toque <strong>☆ Favorito</strong> para guardarlo aquí.
            </p>
          )}
          <ul className="list">
            {list.map(({ kind, song }) => (
              <li key={songKey(kind, song.n)}>
                <a className="item" href={songHref(kind, song.n)}>
                  <span className={`num ${kind}`}>{kind === 'c' ? `C${song.n}` : song.n}</span>
                  <span className="item-text">
                    <span className="item-title">{song.t}</span>
                    {tab === 'f' && kind === 'c' && <span className="tag">Corito</span>}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <footer className="foot">Iglesia Pentecostal Unida de El Salvador</footer>
    </div>
  )
}

// ---------- vista de un himno ----------
function SongView({ kind, n, q, cameFromList, favorites, toggleFavorite, fontScale, setFontScale }) {
  const songs = SONGS[kind]
  const song = songs[n - 1]
  const tokens = useMemo(() => tokenize(q || ''), [q])
  const articleRef = useRef(null)
  const touch = useRef(null)
  const isFav = favorites.includes(songKey(kind, n))

  const go = useCallback(
    (target) => {
      if (target < 1 || target > songs.length) return
      // replace: así «Volver» regresa a la lista y no al himno anterior
      window.location.replace(songHref(kind, target))
    },
    [kind, songs.length],
  )

  useEffect(() => {
    const first = q && articleRef.current?.querySelector('mark')
    if (first) first.scrollIntoView({ block: 'center' })
    else window.scrollTo(0, 0)
  }, [kind, n, q])

  // Mantener la pantalla encendida mientras se canta.
  useEffect(() => {
    let lock = null
    let cancelled = false
    const request = async () => {
      try {
        if ('wakeLock' in navigator && document.visibilityState === 'visible') {
          lock = await navigator.wakeLock.request('screen')
          if (cancelled) lock.release()
        }
      } catch {
        /* no soportado o rechazado */
      }
    }
    request()
    const onVis = () => document.visibilityState === 'visible' && request()
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', onVis)
      lock?.release().catch(() => {})
    }
  }, [])

  if (!song) {
    return (
      <div className="notfound">
        <p>No se encontró ese himno.</p>
        <a className="big-link" href="#/">
          Ir al inicio
        </a>
      </div>
    )
  }

  const back = () => {
    // Si se llegó desde la lista, regresar conserva la búsqueda y la posición.
    if (cameFromList.current) window.history.back()
    else window.location.hash = '#/'
  }

  const onTouchStart = (e) => {
    const t = e.touches[0]
    touch.current = { x: t.clientX, y: t.clientY, time: Date.now() }
  }
  const onTouchEnd = (e) => {
    if (!touch.current) return
    const t = e.changedTouches[0]
    const dx = t.clientX - touch.current.x
    const dy = t.clientY - touch.current.y
    const dt = Date.now() - touch.current.time
    touch.current = null
    if (dt < 700 && Math.abs(dx) > 90 && Math.abs(dy) < 60) go(dx < 0 ? n + 1 : n - 1)
  }

  const label = kind === 'c' ? `Corito ${n}` : `Himno ${n}`

  return (
    <div className="song-page">
      <header className="song-bar">
        <button className="back-btn" onClick={back} aria-label="Volver a la lista">
          ← Volver
        </button>
        <div className="size-btns" role="group" aria-label="Tamaño de letra">
          <button className="icon-btn" onClick={() => setFontScale((s) => Math.max(0.8, +(s - 0.1).toFixed(2)))} aria-label="Letra más pequeña">
            A−
          </button>
          <button className="icon-btn big" onClick={() => setFontScale((s) => Math.min(2, +(s + 0.1).toFixed(2)))} aria-label="Letra más grande">
            A+
          </button>
        </div>
      </header>

      <article ref={articleRef} className="song" style={{ '--fs': fontScale }} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <p className="song-kicker">{label}</p>
        <h2 className="song-title">{song.t}</h2>
        <button className={isFav ? 'fav-btn on' : 'fav-btn'} onClick={() => toggleFavorite(kind, n)} aria-pressed={isFav}>
          {isFav ? '★ En favoritos' : '☆ Favorito'}
        </button>

        {song.s.map((sec, i) => (
          <section key={i} className={sec.l === 'CORO' ? 'stanza coro' : 'stanza'}>
            {sec.l && <h3 className="stanza-label">{sectionTitle(sec.l)}</h3>}
            {sec.v.map((line, j) => (
              <p key={j} className="line">
                <Marked text={line} tokens={tokens} />
              </p>
            ))}
          </section>
        ))}
      </article>

      <nav className="song-nav" aria-label="Cambiar de himno">
        <button onClick={() => go(n - 1)} disabled={n <= 1}>
          ◀ {n > 1 ? (kind === 'c' ? `C${n - 1}` : n - 1) : ''}
          <span className="nav-sub">Anterior</span>
        </button>
        <a className="home-btn" href="#/" aria-label="Ir al inicio">
          ⌂<span className="nav-sub">Inicio</span>
        </a>
        <button onClick={() => go(n + 1)} disabled={n >= songs.length}>
          {n < songs.length ? (kind === 'c' ? `C${n + 1}` : n + 1) : ''} ▶<span className="nav-sub">Siguiente</span>
        </button>
      </nav>
    </div>
  )
}

// ---------- aplicación ----------
export default function App() {
  const route = useRoute()
  const [query, setQuery] = useState('')
  const [tab, setTab] = useStored('tab', 'h')
  const [sort, setSort] = useStored('sort', 'num')
  const [favorites, setFavorites] = useStored('favoritos', [])
  const [fontScale, setFontScale] = useStored('tamano', 1.1)
  const [theme, setTheme] = useStored(
    'tema',
    window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
  )
  const [installPrompt, setInstallPrompt] = useState(null)
  const homeScroll = useRef(0)
  const homeSeen = useRef(false)
  const cameFromList = useRef(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#121417' : '#1b2a4a')
  }, [theme])

  useEffect(() => {
    const onPrompt = (e) => {
      e.preventDefault()
      setInstallPrompt(e)
    }
    const onInstalled = () => setInstallPrompt(null)
    window.addEventListener('beforeinstallprompt', onPrompt)
    window.addEventListener('appinstalled', onInstalled)
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt)
      window.removeEventListener('appinstalled', onInstalled)
    }
  }, [])

  const [kind, num] = route.parts
  const isSong = (kind === 'h' || kind === 'c') && /^\d+$/.test(num || '')

  // Guardar y recuperar la posición de la lista al entrar y salir de un himno.
  useEffect(() => {
    if (!isSong) {
      const y = homeScroll.current
      requestAnimationFrame(() => window.scrollTo(0, y))
      const onScroll = () => (homeScroll.current = window.scrollY)
      homeSeen.current = true
      cameFromList.current = false
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }
    cameFromList.current = homeSeen.current
  }, [isSong])

  useEffect(() => {
    if (isSong) document.title = `${kind === 'c' ? 'Corito' : 'Himno'} ${num} · ${SONGS[kind][num - 1]?.t ?? ''}`
    else document.title = 'Nuestro Himnario'
  }, [isSong, kind, num])

  const toggleFavorite = (k, n) => {
    const key = songKey(k, n)
    setFavorites((f) => (f.includes(key) ? f.filter((x) => x !== key) : [...f, key]))
  }

  const onInstall = async () => {
    if (!installPrompt) return
    installPrompt.prompt()
    await installPrompt.userChoice.catch(() => {})
    setInstallPrompt(null)
  }

  if (isSong) {
    return (
      <SongView
        kind={kind}
        n={parseInt(num, 10)}
        q={route.params.get('q')}
        cameFromList={cameFromList}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
        fontScale={fontScale}
        setFontScale={setFontScale}
      />
    )
  }
  return (
    <Home
      query={query}
      setQuery={setQuery}
      tab={tab}
      setTab={setTab}
      sort={sort}
      setSort={setSort}
      favorites={favorites}
      theme={theme}
      setTheme={setTheme}
      installPrompt={installPrompt}
      onInstall={onInstall}
    />
  )
}
