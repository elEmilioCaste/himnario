// Búsqueda sin distinguir tildes, mayúsculas ni signos de puntuación.
// La normalización es carácter a carácter, así el texto normalizado tiene
// el mismo largo que el original y se puede resaltar sin desfases.

function normChar(c) {
  const base = c.normalize('NFD')[0].toLowerCase()
  return /[a-z0-9]/.test(base) ? base : ' '
}

export function normalize(text) {
  let out = ''
  for (const c of text) out += normChar(c)
  return out
}

export function tokenize(query) {
  return normalize(query).split(' ').filter(Boolean)
}

export function buildIndex(himnos, coritos) {
  const make = (kind) => (song) => {
    const lines = []
    song.s.forEach((sec, si) =>
      sec.v.forEach((text, li) => lines.push({ text, norm: normalize(text), si, li })),
    )
    return {
      kind,
      n: song.n,
      title: song.t,
      normTitle: normalize(song.t),
      lines,
      normAll: lines.map((l) => l.norm).join(' | '),
    }
  }
  return [...himnos.map(make('h')), ...coritos.map(make('c'))]
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function search(index, query, limit = 150) {
  const q = query.trim()
  if (!q) return []
  const tokens = tokenize(q)
  const digits = /^\d+$/.test(q) ? parseInt(q, 10) : null
  if (!tokens.length) return []
  const phraseRe = new RegExp(tokens.map(escapeRe).join('\\s+'))
  const results = []

  for (const song of index) {
    let score = 0
    if (digits !== null && song.n === digits) score += song.kind === 'h' ? 2000 : 1500
    const inTitle = tokens.every((t) => song.normTitle.includes(t))
    if (inTitle) {
      score += 400
      if (phraseRe.test(song.normTitle)) score += 200
      if (song.normTitle.trimStart().startsWith(tokens[0])) score += 50
    }
    // Cada palabra debe aparecer en el título o en la letra.
    const allPresent = tokens.every((t) => song.normTitle.includes(t) || song.normAll.includes(t))
    let bestLine = null
    if (allPresent && digits === null) {
      let best = 0
      for (const line of song.lines) {
        let s = 0
        for (const t of tokens) if (line.norm.includes(t)) s += 1
        if (s && phraseRe.test(line.norm)) s += tokens.length + 1
        if (s > best) {
          best = s
          bestLine = line
        }
      }
      if (bestLine) score += 100 + best * 20
      // Coincidencia de palabra completa vale un poco más que una parte de palabra.
      for (const t of tokens) {
        if (new RegExp(`(^|\\s)${escapeRe(t)}(\\s|$)`).test(song.normAll)) score += 5
      }
    }
    if (score > 0) results.push({ song, score, line: inTitle && !bestLine ? null : bestLine })
  }
  results.sort((a, b) => b.score - a.score || (a.song.kind === b.song.kind ? a.song.n - b.song.n : a.song.kind === 'h' ? -1 : 1))
  return results.slice(0, limit)
}

// Devuelve [{text, mark}] para resaltar las palabras buscadas dentro de un texto.
export function highlight(text, tokens) {
  if (!tokens || !tokens.length) return [{ text, mark: false }]
  const norm = normalize(text)
  const chars = Array.from(text)
  const marks = new Array(chars.length).fill(false)
  for (const t of tokens) {
    let i = norm.indexOf(t)
    while (i !== -1) {
      for (let k = i; k < i + t.length; k++) marks[k] = true
      i = norm.indexOf(t, i + 1)
    }
  }
  const parts = []
  for (let i = 0; i < chars.length; i++) {
    const last = parts[parts.length - 1]
    if (last && last.mark === marks[i]) last.text += chars[i]
    else parts.push({ text: chars[i], mark: marks[i] })
  }
  return parts
}
