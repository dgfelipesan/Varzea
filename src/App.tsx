import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const paths = {
  home: 'M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  calendar: 'M4 6h16v15H4zM4 10h16M8 3v5m8-5v5',
  ball: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5 4 3-1.5 4.5h-5L8 10zm0 0V2m4 8 5-2m-6.5 6.5 3.5 5m-8.5-5-3.5 5M8 10 3 8',
  trophy: 'M8 3h8v7a4 4 0 0 1-8 0zm0 2H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4m-4 3v6m-5 1h10',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0zM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
  pin: 'M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 0 1 16 0zm-5 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  whistle: 'M3 12h7l3-4h8v4h-6l-2 4a5 5 0 1 1-10-4zM17 3v2m4 0-2 1',
  search: 'M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0z',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9zm-8 12a2 2 0 0 0 4 0',
  plus: 'M12 5v14M5 12h14', arrow: 'M4 12h15m-6-6 6 6-6 6', chevron: 'm9 5 7 7-7 7',
  heart: 'M20.8 4.8a5 5 0 0 0-7.1 0L12 6.5l-1.7-1.7a5 5 0 0 0-7.1 7.1L12 21l8.8-9.1a5 5 0 0 0 0-7.1z',
  chat: 'M21 11.5a8.5 8.5 0 0 1-8.5 8.5H4l1.5-4A8.5 8.5 0 1 1 21 11.5z',
  share: 'M8 13l8 5M8 11l8-5M8 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm14-7a3 3 0 1 1-6 0 3 3 0 0 1 6 0zm0 14a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  image: 'M3 4h18v16H3zM3 17l6-6 4 4 3-3 5 5M16 8h.01',
  video: 'M3 5h13v14H3zM16 10l5-3v10l-5-3', clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 5v5l3 2',
  close: 'm6 6 12 12M18 6 6 18', dots: 'M5 12h.01M12 12h.01M19 12h.01',
  bolt: 'm13 2-9 12h7l-1 8 10-12h-7z', check: 'm5 12 4 4L19 6',
  bookmark: 'M6 3h12v18l-6-4-6 4z',
}
type Glyph = keyof typeof paths
function Icon({ name, size = 20 }: { name: Glyph; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={name === 'dots' ? 3 : 1.75} strokeLinecap="round" strokeLinejoin="round"><path d={paths[name]} /></svg>
}
const nav = [['Início', 'home'], ['Jogos', 'calendar'], ['Skills', 'video'], ['Ranking', 'trophy'], ['Perfil', 'user'], ['Quadras', 'pin'], ['Encerrar partida', 'whistle']] as const
type View = typeof nav[number][0]
type Player = { name: string; pos: string; goals: number; saves: number; tackles: number; sum: number; votes: number; clips: number; avatar?: string; bio?: string; cover?: string; theme?: string; private?: boolean }
const players: Player[] = [
  { name: 'Você', pos: 'Linha', goals: 3, saves: 0, tackles: 4, sum: 7, votes: 2, clips: 0 },
  { name: 'Rafa Martins', pos: 'Goleiro', goals: 0, saves: 21, tackles: 0, sum: 23, votes: 5, clips: 0, avatar: '12' },
  { name: 'Bia Santos', pos: 'Zagueira', goals: 2, saves: 0, tackles: 18, sum: 19, votes: 4, clips: 0, avatar: '47' },
  { name: 'Léo Oliveira', pos: 'Atacante', goals: 11, saves: 0, tackles: 3, sum: 18, votes: 4, clips: 0, avatar: '11' },
]
type Place = { name: string; type: string; access: string }
const places: Place[] = [{ name: 'Quadra da Praça Central', type: 'Quadra', access: 'Pública' }, { name: 'Arena Gol de Placa', type: 'Society', access: 'Privada' }, { name: 'Campo do Bairro', type: 'Campo', access: 'Pública' }]
type Game = { place: number; date: string; line: number; bench: number; price: number; squad: Record<string, string>; invites?: number[] }
const rankScopes = ['Global', 'Nacional', 'Estadual', 'Municipal'] as const
const skillCategories = ['Gol', 'Desarme', 'Defesa', 'Assistência', 'Drible', 'Passe', 'Outro'] as const
const geography = [['country', 'País'], ['state', 'Estado / região'], ['city', 'Cidade']] as const
type RankScope = typeof rankScopes[number]
type Entry = { category: typeof skillCategories[number]; scope: RankScope; region: string[] }
type Post = { id: number; by: number; text: string; likes: number; liked?: boolean; saved?: boolean; edited?: boolean; comments: string[]; shares: number; image?: string; video?: string; clip?: boolean; original?: number; entry?: Entry }
const future = (days: number, hour: number) => { const d = new Date(); d.setDate(d.getDate() + days); d.setHours(hour, 0, 0, 0); return d.toISOString() }
const seed = {
  players, places, following: [] as number[],
  games: [{ place: 1, date: future(3, 20), line: 12, bench: 4, price: 180, squad: { 1: 'Goleiro', 2: 'Zagueiro', 3: 'Atacante' } }, { place: 0, date: future(6, 9), line: 8, bench: 3, price: 0, squad: { 3: 'Pivô' } }] as Game[],
  posts: [{ id: 1, by: 1, text: 'Noite de futebol na várzea. Fechei o gol hoje! Quem topa a revanche no próximo jogo?', likes: 24, comments: ['Bia Santos: Tô dentro!', 'Léo Oliveira: Já quero a revanche.'], shares: 3, image: '/varzea-field.jpg' }, { id: 2, by: 2, text: 'Às vezes o melhor lance da partida é aquele desarme que ninguém filmou.', likes: 12, comments: [], shares: 0 }] as Post[],
}
const likesPerPoint = 100
const skillPoints = (p: Post) => Math.floor(p.likes / likesPerPoint)
const regionKey = (region: string[]) => JSON.stringify(region.map(part => part.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/\s+/g, ' ').trim()))
function rankRows(posts: Post[]) {
  const byPlayer = new Map<number, { id: number; score: number; likes: number; videos: number }>()
  for (const p of posts) {
    const row = byPlayer.get(p.by) ?? { id: p.by, score: 0, likes: 0, videos: 0 }
    row.score += skillPoints(p)
    row.likes += p.likes
    row.videos++
    byPlayer.set(p.by, row)
  }
  return [...byPlayer.values()].sort((a, b) => b.score - a.score || b.likes - a.likes || a.id - b.id)
}
const rating = (p: Player) => p.votes ? p.sum / p.votes : 0
const fmtDate = (date: string) => new Date(date).toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: 'short' })
const fmtTime = (date: string) => new Date(date).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
const money = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
const card = 'rounded-2xl border border-edge bg-panel'
const primary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-acid px-4 font-bold text-ink hover:bg-[#d6ff8e]'
const secondary = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-edge bg-raised px-3 font-semibold hover:border-muted'
const field = 'min-h-11 w-full rounded-xl border border-edge bg-base px-3 py-2 text-slate-100 placeholder:text-muted'
const iconButton = 'relative grid size-11 shrink-0 place-items-center rounded-xl text-muted hover:bg-raised hover:text-acid'
const title = 'font-display text-4xl leading-none font-extrabold uppercase tracking-wide'
function Avatar({ player, size = 42 }: { player: Player; size?: number }) {
  const [failed, setFailed] = useState(false)
  return <span className="relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-[#284233] font-bold text-acid ring-1 ring-white/15" style={{ width: size, height: size }}>{player.name.split(' ').slice(0, 2).map(n => n[0]).join('')}{player.avatar && !failed && <img className="absolute inset-0 size-full object-cover" src={player.avatar.startsWith('data:') ? player.avatar : `https://i.pravatar.cc/100?img=${player.avatar}`} alt="" onError={() => setFailed(true)} />}</span>
}
function Pitch() {
  return <svg aria-hidden="true" viewBox="0 0 210 135" className="pointer-events-none absolute -right-8 -top-6 w-56 rotate-[-18deg] text-acid/25" fill="none" stroke="currentColor" strokeWidth="1.4"><rect x="7" y="8" width="196" height="119" rx="5"/><path d="M105 8v119M7 39h34v57H7m196-57h-34v57h34M7 51h15v33H7m196-33h-15v33h15"/><circle cx="105" cy="67.5" r="21"/><circle cx="105" cy="67.5" r="2"/></svg>
}
const coverThemes = {
  Campo: 'from-[#263f2c] via-[#1a3228] to-[#435c31]',
  Noturno: 'from-[#172940] via-[#253e60] to-[#344e68]',
  Arquibancada: 'from-[#492a31] via-[#643737] to-[#50304e]',
}
function Cover({ player }: { player: Player }) {
  const [failed, setFailed] = useState(false)
  const theme = player.theme as keyof typeof coverThemes
  return <div className={`relative h-36 overflow-hidden bg-linear-to-br sm:h-48 ${coverThemes[theme] || coverThemes.Campo}`}>
    <Pitch />
    <span className="absolute top-4 left-5 rounded-md bg-base/85 px-2.5 py-1 text-xs font-bold tracking-[.16em] text-acid uppercase">Perfil de jogador</span>
    {player.cover && !failed && <img src={player.cover} alt="Capa do perfil" className="absolute inset-0 size-full object-cover" onError={() => setFailed(true)} />}
  </div>
}
function readImage(file: FormDataEntryValue | null): Promise<string | undefined> {
  if (!(file instanceof File) || !file.size) return Promise.resolve(undefined)
  if (file.size > 1_000_000 || !file.type.startsWith('image/')) return Promise.reject(new Error('Escolha imagens de até 1 MB cada.'))
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(new Error('Não foi possível abrir a imagem.'))
    reader.readAsDataURL(file)
  })
}
function localVideo(id: number, file?: File): Promise<Blob | undefined> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open('varzea-skills', 1)
    request.onupgradeneeded = () => request.result.createObjectStore('videos')
    request.onerror = () => reject(request.error)
    request.onsuccess = () => {
      const db = request.result
      const tx = db.transaction('videos', file ? 'readwrite' : 'readonly')
      const store = tx.objectStore('videos')
      const op = file ? store.put(file, id) : store.get(id)
      tx.oncomplete = () => { db.close(); resolve(file ? undefined : op.result) }
      tx.onabort = () => { db.close(); reject(tx.error) }
    }
  })
}
function PostVideo({ post, skill = false }: { post: Post; skill?: boolean }) {
  const [src, setSrc] = useState(post.video)
  const [failed, setFailed] = useState(false)
  const [loading, setLoading] = useState(!post.video)
  useEffect(() => {
    if (post.video) return
    let active = true
    let url: string | undefined
    localVideo(post.original ?? post.id).then(blob => {
      if (active && blob) { url = URL.createObjectURL(blob); setSrc(url) }
    }).catch(() => {}).finally(() => { if (active) setLoading(false) })
    return () => { active = false; if (url) URL.revokeObjectURL(url) }
  }, [post.video, post.original, post.id])
  if (!src || failed) return <p className={`p-4 text-center text-muted ${skill ? 'max-w-64' : ''}`}>{loading ? 'Carregando vídeo…' : failed ? 'Não foi possível reproduzir este vídeo.' : 'O vídeo não está disponível neste navegador.'}</p>
  return <video aria-label={post.text} className={skill ? 'size-full object-contain' : 'max-h-96 w-full bg-black'} playsInline controls loop={skill} preload="metadata" src={src} onError={() => setFailed(true)}/>
}
function Modal({ title: heading, close, children }: { title: string; close: () => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => { ref.current?.showModal() }, [])
  return <dialog ref={ref} aria-labelledby="modal-title" onCancel={e => { e.preventDefault(); close() }} className={`fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto p-5 text-slate-100 backdrop:bg-black/70 ${card}`}><div className="mb-4 flex items-center justify-between gap-2"><h2 id="modal-title" className={title}>{heading}</h2><button className={iconButton} aria-label="Fechar" onClick={close}><Icon name="close" /></button></div>{children}</dialog>
}
function Form({ onSave, children, action }: { onSave: (d: FormData) => void; children: ReactNode; action: string }) {
  return <form className="grid gap-3" onSubmit={(e: FormEvent<HTMLFormElement>) => { e.preventDefault(); onSave(new FormData(e.currentTarget)) }}>{children}<button className={primary}>{action}</button></form>
}
function Input({ label, name, type = 'text', value, min, step, required = true }: { label: string; name: string; type?: string; value?: string | number; min?: number; step?: string; required?: boolean }) {
  return <label className="grid gap-1.5 font-medium">{label}<input className={field} name={name} type={type} defaultValue={value} min={min} step={step} required={required} /></label>
}
function Select({ label, name, options, value, change }: { label: string; name: string; options: string[]; value?: string; change?: (s: string) => void }) {
  return <label className="grid gap-1.5 font-medium">{label}<select className={field} name={name} defaultValue={value} onChange={e => change?.(e.target.value)}>{options.map(o => <option key={o}>{o}</option>)}</select></label>
}
function SkillEntryFields() {
  const [scope, setScope] = useState('')
  return <fieldset className="grid gap-3 rounded-xl border border-edge p-3">
    <legend className="px-2 font-bold">Inscrição no ranking</legend>
    <label className="grid gap-1.5">Categoria da jogada<select required name="category" defaultValue="" className={field}><option value="" disabled>Selecione uma categoria</option>{skillCategories.map(c => <option key={c}>{c}</option>)}</select></label>
    <label className="grid gap-1.5">Ranking do vídeo<select required name="scope" value={scope} onChange={e => setScope(e.target.value)} className={field}><option value="" disabled>Selecione um ranking</option>{rankScopes.map((s, i) => <option key={s} value={s}>{s}{i > 0 && ` · por ${['', 'país', 'estado', 'cidade'][i]}`}</option>)}</select></label>
    {geography.slice(0, Math.max(0, rankScopes.indexOf(scope as RankScope))).map(([name, label]) => <Input key={name} name={name} label={label}/>)}
    <p className="text-muted">Cada vídeo disputa apenas o ranking escolhido e ganha 1 ponto a cada 100 curtidas.</p>
  </fieldset>
}
const str = (d: FormData, k: string) => String(d.get(k) ?? '').trim()
const num = (d: FormData, k: string) => Number(d.get(k)) || 0
const rules = (type: string) => type === 'Campo' ? { line: 20, bench: 6, roles: ['Zagueiro', 'Lateral', 'Meio-campo', 'Atacante'] } : type === 'Society' ? { line: 12, bench: 4, roles: ['Zagueiro', 'Ala', 'Atacante'] } : { line: 8, bench: 3, roles: ['Fixo', 'Ala', 'Pivô'] }

export default function App() {
  const [data, setData] = useState<typeof seed>(() => { try { return JSON.parse(localStorage.getItem('varzea-social-v1') || 'null') || seed } catch { return seed } })
  const [view, setView] = useState<View>('Início')
  const [filter, setFilter] = useState('Para você')
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState('')
  const [comment, setComment] = useState<number>()
  const [menu, setMenu] = useState<number>()
  const [toast, setToast] = useState('')
  const [rankScope, setRankScope] = useState<RankScope>('Global')
  const [rankRegion, setRankRegion] = useState('')
  const [rankCategory, setRankCategory] = useState('Todas')
  const [placeIndex, setPlaceIndex] = useState(0)
  const [galleryErrors, setGalleryErrors] = useState<number[]>([])
  const [joinChoice, setJoinChoice] = useState<Record<string, string>>({})
  const [squadOpen, setSquadOpen] = useState<number>()
  const [mobileSearch, setMobileSearch] = useState(false)
  const [profileId, setProfileId] = useState(0)
  const [profileTab, setProfileTab] = useState('Publicações')
  const [postAction, setPostAction] = useState<number>()
  const [formError, setFormError] = useState('')
  const [inviteGame, setInviteGame] = useState<number>()
  useEffect(() => { try { localStorage.setItem('varzea-social-v1', JSON.stringify({ ...data, posts: data.posts.map(p => ({ ...p, video: undefined, image: p.image?.startsWith('blob:') ? undefined : p.image })) })) } catch { /* browser storage may be unavailable */ } }, [data])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 3300); return () => clearTimeout(t) }, [toast])
  const go = (v: View) => { setView(v); setProfileId(0); setProfileTab('Publicações'); setQuery(''); setMobileSearch(false); setMenu(undefined); setComment(undefined); window.scrollTo({ top: 0 }) }
  const openProfile = (id: number) => { go('Perfil'); setProfileId(id) }
  const me = data.players[0]
  const profile = data.players[profileId]
  const activePost = data.posts.find(p => p.id === postAction)
  const activeGame = inviteGame === undefined ? undefined : data.games[inviteGame]
  const invites = data.following.filter(id => data.players[id])
  const publicPost = (p: Post) => !data.players[p.by].private && !data.players[data.posts.find(source => source.id === p.original)?.by ?? p.by].private
  const inviteMessage = (game: Game, id: number) => `Oi, ${data.players[id].name.split(' ')[0]}! Bora jogar? Marquei uma partida na Várzea: ${data.places[game.place].name}, ${fmtDate(game.date)} às ${fmtTime(game.date)}. Me avisa se você consegue ir!`
  const follow = (id: number) => setData(s => ({ ...s, following: s.following.includes(id) ? s.following.filter(x => x !== id) : [...s.following, id] }))
  const upcoming = data.games.map((g, i) => ({ g, i })).sort((a, b) => a.g.date.localeCompare(b.g.date))
  const next = upcoming.find(({ g }) => new Date(g.date) > new Date())?.g
  const matches = (s: string) => s.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{Diacritic}/gu, '').includes(query.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/\p{Diacritic}/gu, '').trim())
  const competitors = data.posts.filter(p => p.clip && !p.original && p.entry && publicPost(p))
  const scoped = competitors.filter(p => p.entry?.scope === rankScope)
  const regions = [...new Map(scoped.flatMap(p => p.entry?.region.length ? [[regionKey(p.entry.region), p.entry.region.join(' · ')] as const] : [])).entries()].sort((a, b) => a[1].localeCompare(b[1], 'pt-BR'))
  const region = regions.some(([key]) => key === rankRegion) ? rankRegion : regions[0]?.[0] ?? ''
  const leaderboard = rankRows(scoped.filter(p => (rankScope === 'Global' || regionKey(p.entry!.region) === region) && (rankCategory === 'Todas' || p.entry?.category === rankCategory)))
  const globalLeaders = rankRows(competitors.filter(p => p.entry?.scope === 'Global'))
  const playerPoints = (id: number) => competitors.filter(p => p.by === id).reduce((sum, p) => sum + skillPoints(p), 0)
  const patchPost = (id: number, fn: (p: Post) => Post) => setData(d => ({ ...d, posts: d.posts.map(p => p.id === id ? fn(p) : p) }))
  const done = (message: string) => { setFormError(''); setModal(''); setToast(message) }
  const editProfile = async (d: FormData) => {
    if (!str(d, 'name')) { setFormError('Informe seu nome.'); return }
    try {
      const [avatar, cover] = await Promise.all([readImage(d.get('avatar')), readImage(d.get('cover'))])
      setData(s => ({ ...s, players: s.players.map((p, i) => i ? p : { ...p, name: str(d, 'name'), pos: str(d, 'pos'), bio: str(d, 'bio'), theme: str(d, 'theme'), private: str(d, 'visibility') === 'Privado', avatar: avatar ?? p.avatar, cover: cover ?? (d.has('removeCover') ? undefined : p.cover) }) }))
      done('Perfil atualizado.')
    } catch (e) { setFormError(e instanceof Error ? e.message : 'Não foi possível salvar o perfil.') }
  }
  const openPostAction = (id: number, action: string) => { setPostAction(id); setMenu(undefined); setModal(action) }
  const shareText = (p: Post) => `${data.players[p.by].name} na Várzea:\n${p.text}`
  const repost = (p: Post) => {
    setData(s => ({ ...s, posts: [{ id: Date.now(), by: 0, text: `Compartilhado de ${s.players[p.by].name}: ${p.text}`, likes: 0, comments: [], shares: 0, image: p.image, clip: p.clip, video: p.video, original: p.original ?? p.id }, ...s.posts.map(x => x.id === p.id ? { ...x, shares: x.shares + 1 } : x)] }))
    go('Início'); setFilter('Para você'); done('Republicado no seu feed.')
  }
  const publish = (d: FormData) => {
    const file = d.get('media') as File | null
    const clip = modal === 'Vídeo'
    const text = str(d, 'text')
    if (!text) { setFormError('Escreva uma legenda para a publicação.'); return }
    let entry: Entry | undefined
    if (clip) {
      const category = str(d, 'category') as Entry['category']
      const scope = str(d, 'scope') as RankScope
      const level = rankScopes.indexOf(scope)
      const region = geography.slice(0, Math.max(0, level)).map(([key]) => str(d, key))
      if (!file?.size || !skillCategories.includes(category) || level < 0 || region.some(part => !part)) {
        setFormError('Selecione o vídeo, a categoria, o ranking e preencha a região, quando aplicável.')
        return
      }
      entry = { category, scope, region }
    }
    const id = Date.now()
    const url = file?.size ? URL.createObjectURL(file) : undefined
    if (clip && file?.size) localVideo(id, file).catch(() => setToast('Vídeo disponível só nesta sessão: não foi possível salvá-lo.'))
    setData(s => ({ ...s, players: clip ? s.players.map((p, i) => i ? p : { ...p, clips: p.clips + 1 }) : s.players, posts: [{ id, by: 0, text, likes: 0, comments: [], shares: 0, clip, entry, video: clip ? url : undefined, image: clip ? undefined : url }, ...s.posts] }))
    setFilter('Para você'); setQuery(''); done('Publicação adicionada.')
  }
  const schedule = (d: FormData) => {
    const date = new Date(str(d, 'date'))
    if (!Number.isFinite(date.getTime()) || date <= new Date()) { setFormError('Escolha uma data futura.'); return }
    const selected = invites.filter(id => d.getAll('invite').includes(String(id)))
    const game: Game = { place: placeIndex, date: date.toISOString(), line: num(d, 'line'), bench: num(d, 'bench'), price: num(d, 'price'), squad: { 0: rules(data.places[placeIndex].type).roles[0] }, invites: selected }
    setData(s => ({ ...s, games: [...s.games, game] }))
    if (selected.length) { setInviteGame(data.games.length); setModal('Convites da partida') }
    else done('Jogo marcado.')
  }
  const search = <label className="flex min-h-11 w-full items-center gap-3 rounded-xl border border-edge bg-base px-3 text-muted"><Icon name="search" size={18}/><input aria-label="Buscar nesta página" className="min-w-0 flex-1 bg-transparent text-slate-100 placeholder:text-muted" type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar na Várzea..." /></label>
  const visiblePosts = data.posts.filter(p => (view === 'Perfil'
    ? profileTab === 'Salvos' ? p.saved && (p.by === 0 || publicPost(p)) : p.by === profileId && (profileId === 0 || publicPost(p))
    : publicPost(p) && (filter !== 'Seguindo' || p.by === 0 || data.following.includes(p.by))) && matches(`${data.players[p.by].name} ${p.text}`))
  const skills = data.posts.filter(p => p.clip && publicPost(p) && matches(`${data.players[p.by].name} ${p.text}`))
  const showPosts = view === 'Início' || (view === 'Perfil' && profileTab !== 'Pessoas')
  const emptyPosts = query ? 'Nenhuma publicação encontrada.' : view === 'Perfil' ? profileTab === 'Salvos' ? 'Salve publicações no feed para encontrá-las aqui.' : profileId !== 0 && profile.private ? 'As publicações deste perfil são privadas.' : 'Nenhuma publicação neste perfil ainda.' : 'Siga jogadores na aba Pessoas do seu perfil para ver as publicações deles aqui.'
  const message = (text: string) => <p className={`${card} p-5 text-muted`}>{text}</p>
  return <>
    <header className="sticky top-0 z-20 border-b border-edge bg-panel pt-[env(safe-area-inset-top)] pl-[env(safe-area-inset-left)] pr-[env(safe-area-inset-right)]">
      <div className="mx-auto flex h-[72px] max-w-[1384px] items-center justify-between gap-1 px-3 min-[360px]:gap-4 min-[360px]:px-4 sm:px-7">
        <button className="flex min-h-11 shrink-0 items-center gap-2 text-left" onClick={() => go('Início')} aria-label="Várzea, início"><span className="grid size-10 place-items-center rounded-xl bg-acid text-ink"><Icon name="ball" size={24}/></span><span className="font-display text-[28px] leading-none font-extrabold italic tracking-wide min-[360px]:text-[34px]">VÁRZEA<span className="text-acid">.</span></span></button>
        <div className="hidden w-[390px] md:block">{search}</div>
        <div className="flex items-center gap-2"><button className={`${iconButton} md:hidden`} aria-label="Buscar" aria-expanded={mobileSearch} onClick={() => setMobileSearch(v => !v)}><Icon name="search"/></button><button className={`${iconButton} border border-edge`} aria-label="Notificações" onClick={() => setModal('Notificações')}><Icon name="bell"/><span className="absolute right-2.5 top-2 size-2 rounded-full bg-acid"/></button><button className="ml-1 grid min-h-11 min-w-11 place-items-center" aria-label="Meu perfil" onClick={() => go('Perfil')}><Avatar player={me} size={34}/></button></div>
      </div>
      {mobileSearch && <div className="px-4 pb-3 md:hidden">{search}</div>}
    </header>
    <div className="mx-auto grid max-w-[1384px] gap-5 px-4 pt-5 pb-28 sm:px-7 lg:grid-cols-[208px_minmax(0,1fr)] lg:gap-6 lg:pt-7 min-[1180px]:grid-cols-[216px_minmax(0,1fr)_300px] xl:gap-7">
      <aside className="hidden lg:block">
        <div className="sticky top-24 grid gap-5">
          <div className={`${card} flex items-center gap-3 p-3`}><Avatar player={me}/><div className="min-w-0"><p className="truncate font-bold">{me.name}</p><p className="text-muted">{playerPoints(0)} pontos Skills</p></div></div>
          <nav aria-label="Navegação principal" className="grid gap-1"><p className="px-3 pb-1 text-xs font-bold tracking-[.18em] text-muted uppercase">Comunidade</p>{nav.map(([name, glyph], i) => <button key={name} aria-current={view === name ? 'page' : undefined} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-left font-semibold ${i === 5 ? 'mt-3' : ''} ${view === name ? 'bg-acid/12 text-acid ring-1 ring-inset ring-acid/25' : 'text-muted hover:bg-panel hover:text-white'}`} onClick={() => go(name)}><Icon name={glyph}/>{name}</button>)}</nav>
          <button className={primary} onClick={() => setModal('Publicar')}><Icon name="plus"/> Nova publicação</button>
          <p className="px-2 leading-relaxed text-muted">Protótipo local · Várzea</p>
        </div>
      </aside>
      <main className="min-w-0 space-y-4">
        {view === 'Início' ? <>
          <section aria-label="Espaço publicitário" className="relative isolate overflow-hidden rounded-2xl border border-[#35482c] bg-linear-to-r from-[#1c2e24] to-[#18271d] px-5 py-6 sm:px-7 sm:py-7">
            <div className="relative z-10 mb-3 flex justify-end"><span className="rounded-md border border-acid/30 bg-base/85 px-2 py-1 text-xs font-bold tracking-wider text-acid uppercase">Espaço publicitário</span></div>
            <Pitch/><div className="relative"><p className="mb-2 flex items-center gap-2 text-xs font-bold tracking-[.19em] text-acid uppercase"><span className="size-2 rounded-full bg-acid"/> A rede do futebol</p><h1 className="font-display text-[clamp(2.6rem,5vw,4rem)] leading-[.92] font-extrabold italic uppercase">O jogo não acaba<br/> <span className="text-acid">no apito.</span></h1><p className="mt-3 max-w-[340px] text-slate-200">O ponto de encontro de quem vive o futebol de várzea.</p></div>
          </section>
          <div className="flex flex-wrap items-end justify-between gap-x-3 border-b border-edge"><h2 className="py-3 font-display text-3xl font-bold uppercase">Seu feed</h2><div className="flex gap-3" aria-label="Filtros do feed">{['Para você', 'Seguindo'].map(f => <button key={f} aria-pressed={filter === f} className={`min-h-12 border-b-2 px-1 font-semibold ${filter === f ? 'border-acid text-acid' : 'border-transparent text-muted hover:text-white'}`} onClick={() => setFilter(f)}>{f}</button>)}</div></div>
          <section aria-label="Criar publicação" className={`${card} p-3 sm:p-4`}><div className="flex items-center gap-3"><Avatar player={me}/><button className="min-h-11 flex-1 rounded-xl border border-edge bg-base px-3 text-left text-muted hover:border-muted" onClick={() => setModal('Publicar')}>O que rolou no jogo?</button></div><div className="mt-2.5 flex flex-wrap items-center justify-between gap-1 border-t border-edge pt-2"><div className="flex flex-wrap gap-1"><button className="flex min-h-11 items-center gap-2 rounded-lg px-2 text-muted hover:bg-raised hover:text-acid" onClick={() => setModal('Foto')}><Icon name="image" size={18}/> Foto</button><button className="flex min-h-11 items-center gap-2 rounded-lg px-2 text-muted hover:bg-raised hover:text-acid" onClick={() => setModal('Vídeo')}><Icon name="video" size={18}/> Vídeo</button></div><button className={primary} onClick={() => setModal('Publicar')}>Publicar <span className="hidden sm:inline"><Icon name="arrow" size={16}/></span></button></div></section>
        </> : view !== 'Perfil' && <div className="flex flex-wrap items-center justify-between gap-3 py-2"><h1 className={title}>{view}</h1>{(['Jogos', 'Skills', 'Quadras'] as View[]).includes(view) && <button className={primary} onClick={() => { setPlaceIndex(0); setFormError(''); setModal({ Jogos: 'Marcar jogo', Skills: 'Vídeo', Quadras: 'Cadastrar local' }[view as 'Jogos'|'Skills'|'Quadras']) }}><Icon name="plus" size={18}/>{{ Jogos: 'Marcar jogo', Skills: 'Publicar vídeo', Quadras: 'Cadastrar local' }[view as 'Jogos'|'Skills'|'Quadras']}</button>}</div>}
        {view === 'Skills' && <>
          <p className="text-muted">Dribles, gols e jogadas em vídeos curtos de perfis públicos.</p>
          {me.private && message('Seu perfil é privado. Seus vídeos ficam no seu perfil e não aparecem em Skills.')}
          {skills.length ? <section aria-label="Vídeos Skills" tabIndex={0} className="mx-auto grid max-h-[68dvh] w-full max-w-md snap-y snap-mandatory gap-3 overflow-y-auto overscroll-contain rounded-2xl">
            {skills.map(p => <SkillCard key={p.id} post={p} player={data.players[p.by]} open={() => openProfile(p.by)} like={() => patchPost(p.id, x => ({ ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) }))} share={() => { setFormError(''); openPostAction(p.id, 'Compartilhar publicação') }}/>)}
          </section> : <section className={`${card} mx-auto grid min-h-72 w-full max-w-md place-content-center justify-items-center gap-3 bg-linear-to-br from-[#1c2e24] to-panel p-6 text-center`}><span className="grid size-14 place-items-center rounded-2xl bg-acid/12 text-acid"><Icon name="video" size={26}/></span><h2 className="font-display text-3xl font-bold uppercase">{query ? 'Nenhum vídeo encontrado' : 'A primeira jogada é sua'}</h2><p className="text-muted">{query ? 'Tente buscar por outro jogador ou legenda.' : 'Publique um vídeo com perfil público para ele aparecer aqui.'}</p></section>}
        </>}
        {view === 'Perfil' && <>
          {profileId !== 0 && <button className={secondary} onClick={() => { openProfile(0); setProfileTab('Pessoas') }}>Ver comunidade</button>}
          <section className={`${card} overflow-hidden`}>
            <Cover key={`${profileId}:${profile.cover ?? ''}`} player={profile}/>
            <div className="relative -mt-8 grid gap-4 px-4 pb-5 sm:px-6">
              <div className="flex flex-wrap items-end justify-between gap-3"><Avatar key={profile.avatar} player={profile} size={72}/>
                {profileId === 0 ? <button className={secondary} onClick={() => { setFormError(''); setModal('Editar perfil') }}><Icon name="image" size={17}/> Editar perfil</button> : <button className={data.following.includes(profileId) ? secondary : primary} aria-pressed={data.following.includes(profileId)} onClick={() => follow(profileId)}>{data.following.includes(profileId) ? 'Seguindo' : 'Seguir jogador'}</button>}
              </div>
              <div><h1 className={`${title} break-words`}>{profile.name}</h1><p className="mt-2 text-muted">{profile.private ? 'Perfil privado' : 'Perfil público'} · {profile.pos} · Nota {rating(profile).toFixed(1)}{profileId === 0 && ` · Seguindo ${data.following.length}`}</p>{profile.bio && (!profile.private || profileId === 0) && <p className="mt-3 break-words">{profile.bio}</p>}</div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">{[[profile.goals, 'Gols'], [profile.saves, 'Defesas'], [profile.tackles, 'Desarmes'], [playerPoints(profileId), 'Pontos Skills']].map(([value, label]) => <div className="rounded-xl border border-edge bg-base px-3 py-2" key={label}><b className="font-display text-2xl text-acid">{value}</b><p className="text-muted">{label}</p></div>)}</div>
            </div>
          </section>
          <div className="flex flex-wrap gap-2 border-b border-edge" aria-label="Conteúdo do perfil">{(profileId === 0 ? ['Publicações', 'Salvos', 'Pessoas'] : ['Publicações']).map(t => <button key={t} className={`flex min-h-11 items-center gap-2 border-b-2 px-2 font-semibold ${profileTab === t ? 'border-acid text-acid' : 'border-transparent text-muted'}`} aria-pressed={profileTab === t} onClick={() => { setProfileTab(t); setQuery('') }}>{t}{t === 'Salvos' && <Icon name="bookmark" size={16}/>}</button>)}</div>
          {profileTab === 'Pessoas' && <section className={`${card} grid gap-2 p-4`}><h2 className="font-display text-2xl font-bold uppercase">Jogadores da comunidade</h2>
            {data.players.slice(1).map((p, i) => matches(p.name) && <div key={i} className="flex items-center gap-2 border-t border-edge pt-2"><button className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-lg text-left hover:text-acid" onClick={() => openProfile(i + 1)}><Avatar player={p}/><span className="min-w-0"><b className="block truncate">{p.name}</b><span className="text-muted">{p.pos}</span></span></button><button className={data.following.includes(i + 1) ? secondary : primary} aria-pressed={data.following.includes(i + 1)} onClick={() => follow(i + 1)}>{data.following.includes(i + 1) ? 'Seguindo' : 'Seguir'}</button></div>)}
            {!data.players.slice(1).some(p => matches(p.name)) && <p className="text-muted">Nenhum jogador encontrado.</p>}
          </section>}
        </>}
        {showPosts && (visiblePosts.length ? visiblePosts.map(p => <article key={p.id} className={`${card} overflow-hidden`}>
          <div className="flex items-center gap-2 px-4 pt-3"><button className="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-lg text-left hover:text-acid" onClick={() => openProfile(p.by)}><Avatar player={data.players[p.by]}/><span className="min-w-0"><b className="block truncate">{data.players[p.by].name}</b><span className="text-muted">{p.id === 1 ? 'Arena Gol de Placa' : 'Comunidade'}{p.edited ? ' · Editado' : ''}</span></span></button><button className={iconButton} aria-label="Opções da publicação" aria-expanded={menu === p.id} onClick={() => setMenu(menu === p.id ? undefined : p.id)}><Icon name="dots"/></button></div>
          {menu === p.id && <div className="flex flex-wrap justify-end gap-2 px-4 pt-2"><button className={secondary} onClick={() => { setMenu(undefined); openProfile(p.by) }}>Ver perfil</button>{p.by === 0 && <><button className={secondary} onClick={() => openPostAction(p.id, 'Editar publicação')}>Editar</button><button className={`${secondary} text-red-300`} onClick={() => openPostAction(p.id, 'Excluir publicação')}>Excluir</button></>}</div>}
          <p className="break-words px-4 py-3 leading-relaxed text-slate-200">{p.text}</p>
          {p.image && (galleryErrors.includes(p.id) ? <div className="grid aspect-video place-items-center bg-raised text-muted"><span>Imagem indisponível</span></div> : <div className="relative"><img src={p.image} alt={p.id === 1 ? 'Jogadores em campo sob refletores à noite' : 'Foto da publicação'} className="aspect-[2/1] w-full object-cover object-[center_53%]" onError={() => setGalleryErrors(old => [...old, p.id])}/>{p.id === 1 && <span className="absolute left-4 top-4 flex items-center gap-1.5 rounded-md bg-acid px-2 py-1 text-xs font-extrabold tracking-wider text-ink uppercase"><Icon name="bolt" size={13}/> Da comunidade</span>}</div>)}
          {p.clip && <><div className="px-4 pb-3"><SkillBadges post={p}/></div><PostVideo post={p}/></>}
          <div className="flex items-center gap-1 border-t border-edge px-3 py-1 sm:gap-4">
            <button className={`flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 ${p.liked ? 'text-acid' : 'text-muted hover:text-acid'}`} aria-label={`${p.liked ? 'Descurtir' : 'Curtir'}, ${p.likes} curtidas`} aria-pressed={!!p.liked} onClick={() => patchPost(p.id, x => ({ ...x, liked: !x.liked, likes: x.likes + (x.liked ? -1 : 1) }))}><Icon name="heart" size={18}/>{p.likes}</button>
            <button className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 text-muted hover:text-acid" aria-label={`Comentários, ${p.comments.length}`} aria-expanded={comment === p.id} onClick={() => setComment(comment === p.id ? undefined : p.id)}><Icon name="chat" size={18}/>{p.comments.length}</button>
            {publicPost(p) && <button className="flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-lg px-2 text-muted hover:text-acid" aria-label={`Compartilhar, ${p.shares} compartilhamentos`} onClick={() => { setFormError(''); openPostAction(p.id, 'Compartilhar publicação') }}><Icon name="share" size={18}/>{p.shares}</button>}
            <button className={`${iconButton} ml-auto ${p.saved ? '!text-acid' : ''}`} aria-pressed={!!p.saved} aria-label={p.saved ? 'Remover dos salvos' : 'Salvar publicação'} onClick={() => { patchPost(p.id, x => ({ ...x, saved: !x.saved })); setToast(p.saved ? 'Removido dos salvos.' : 'Salvo no seu perfil.') }}><Icon name="bookmark" size={19}/></button>
          </div>
          {comment === p.id && <div className="grid gap-2 border-t border-edge p-4">{p.comments.map((c, i) => <p className="break-words text-muted" key={i}>{c}</p>)}<form className="flex gap-2" onSubmit={e => { e.preventDefault(); const text = str(new FormData(e.currentTarget), 'comment'); if (text) patchPost(p.id, x => ({ ...x, comments: [...x.comments, `${me.name}: ${text}`] })); e.currentTarget.reset() }}><input autoFocus name="comment" aria-label="Seu comentário" placeholder="Escreva um comentário" required className={field}/><button className={primary} aria-label="Enviar comentário"><Icon name="arrow" size={18}/></button></form></div>}
        </article>) : message(emptyPosts))}
        {view === 'Jogos' && <>
          <div className="flex flex-wrap gap-2"><button className={secondary} onClick={() => go('Quadras')}><Icon name="pin" size={17}/> Quadras e campos</button><button className={secondary} onClick={() => go('Encerrar partida')}><Icon name="whistle" size={17}/> Encerrar partida</button></div>
          {upcoming.some(({ g }) => !!g.invites?.length && matches(data.places[g.place].name)) && <section className={`${card} grid gap-2 p-4`}><h2 className="font-display text-2xl font-bold uppercase">Convites preparados</h2>{upcoming.filter(({ g }) => !!g.invites?.length && matches(data.places[g.place].name)).map(({ g, i }) => <button key={i} className={`${secondary} justify-start text-left`} onClick={() => { setInviteGame(i); setModal('Convites da partida') }}><Icon name="share" size={16}/>{data.places[g.place].name} · {fmtDate(g.date)}</button>)}</section>}
          {upcoming.filter(({ g }) => matches(data.places[g.place].name)).map(({ g, i }) => {
            const venue = data.places[g.place]
            const roster = Object.entries(g.squad)
            const keep = roster.filter(([, r]) => r === 'Goleiro').length
            const bench = roster.filter(([, r]) => r === 'Reserva').length
            const line = roster.length - keep - bench
            const available = [...(keep < 2 ? ['Goleiro'] : []), ...(line < g.line ? rules(venue.type).roles : []), ...(bench < g.bench ? ['Reserva'] : [])]
            return <section key={i} className={`${card} grid gap-3 p-4 sm:p-5`}><p className="flex gap-2 font-bold text-acid"><Icon name="calendar" size={18}/>{fmtDate(g.date)} · {fmtTime(g.date)}</p><h2 className="text-xl font-bold">{venue.name}</h2><p className="text-muted">{venue.type} · {venue.access} · {g.price ? `${money(g.price)} no total${roster.length ? ` · ${money(Math.ceil(g.price * 100 / roster.length) / 100)} por jogador` : ''}` : 'Grátis'}</p><p className="text-muted">Goleiros {keep}/2 · Linha {line}/{g.line} · Reservas {bench}/{g.bench}</p><div className="flex flex-wrap gap-2"><button aria-expanded={squadOpen === i} className={secondary} onClick={() => setSquadOpen(squadOpen === i ? undefined : i)}>{squadOpen === i ? 'Ocultar jogadores' : 'Ver jogadores'}</button>{g.squad[0] || available.length ? <>{!g.squad[0] && <select aria-label="Posição para jogar" value={available.includes(joinChoice[i]) ? joinChoice[i] : available[0]} className={`${field} w-auto`} onChange={e => setJoinChoice(old => ({ ...old, [i]: e.target.value }))}>{available.map(r => <option key={r}>{r}</option>)}</select>}<button className={g.squad[0] ? secondary : primary} onClick={() => { setData(s => ({ ...s, games: s.games.map((x, j) => { if (j !== i) return x; const squad = { ...x.squad }; if (squad[0]) delete squad[0]; else squad[0] = available.includes(joinChoice[i]) ? joinChoice[i] : available[0]; return { ...x, squad } }) })); setToast(g.squad[0] ? 'Presença cancelada.' : 'Presença confirmada.') }}>{g.squad[0] ? 'Cancelar presença' : 'Confirmar presença'}</button></> : <p className="self-center text-muted">Jogo lotado</p>}</div>{squadOpen === i && <ul className="grid gap-2 border-t border-edge pt-3">{roster.length ? roster.map(([id, r]) => <li key={id}>{data.players[+id].name} · <span className="text-muted">{r}</span></li>) : <li className="text-muted">Ninguém confirmado ainda.</li>}</ul>}</section>
          })}
          {!upcoming.some(({ g }) => matches(data.places[g.place].name)) && message('Nenhum jogo encontrado.')}
        </>}
        {view === 'Quadras' && (data.places.some(p => matches(p.name)) ? data.places.filter(p => matches(p.name)).map((p, i) => <section className={`${card} flex gap-3 p-4`} key={i}><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-acid/12 text-acid"><Icon name="pin"/></span><div><h2 className="font-bold">{p.name}</h2><p className="mt-1 text-muted">{p.type} · {p.access}</p></div></section>) : message('Nenhum local encontrado.'))}
        {view === 'Ranking' && <section className={`${card} grid gap-4 p-4 sm:p-5`}>
          <div className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-acid/12 text-acid"><Icon name="trophy"/></span><div><h2 className="font-display text-2xl font-bold uppercase">Ranking Skills</h2><p className="text-muted">1 ponto a cada 100 curtidas no mesmo vídeo.</p></div></div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Alcance do ranking">{rankScopes.map((scope, i) => <button key={scope} className={`${secondary} ${rankScope === scope ? 'border-acid/40 bg-acid/12 text-acid' : ''}`} aria-pressed={rankScope === scope} onClick={() => { setRankScope(scope); setRankRegion('') }}>{['Global', 'Por país', 'Por estado', 'Por cidade'][i]}</button>)}</div>
          <div className="grid gap-3 sm:grid-cols-2">
            {rankScope !== 'Global' && regions.length > 0 && <label className="grid gap-1.5 font-medium">{geography[rankScopes.indexOf(rankScope) - 1][1]}<select className={field} value={region} onChange={e => setRankRegion(e.target.value)}>{regions.map(([key, label]) => <option value={key} key={key}>{label}</option>)}</select></label>}
            <Select label="Categoria" name="rank-category" value={rankCategory} change={setRankCategory} options={['Todas', ...skillCategories]}/>
          </div>
          <div className="grid gap-2" aria-live="polite">
            {leaderboard.map((row, i) => matches(data.players[row.id].name) && <RankRow key={row.id} p={data.players[row.id]} i={i} score={row.score} label="pts" detail={`${row.videos} ${row.videos === 1 ? 'vídeo' : 'vídeos'} · ${row.likes} curtidas`} />)}
            {!leaderboard.some(row => matches(data.players[row.id].name)) && <p className="rounded-xl bg-base p-4 text-muted">{query ? 'Nenhum jogador encontrado.' : 'Ainda não há vídeos públicos inscritos neste recorte.'}</p>}
          </div>
          <p className="text-muted">Só vídeos originais de perfis públicos concorrem. Em caso de empate, fica na frente quem tem mais curtidas neste recorte. Dados deste navegador.</p>
        </section>}
        {view === 'Encerrar partida' && <section className={`${card} p-4`}><p className="mb-4 text-muted">Registre os lances e avalie os colegas para atualizar o ranking local.</p><Form action="Finalizar partida" onSave={d => { setData(s => ({ ...s, players: s.players.map((p, i) => ({ ...p, goals: p.goals + num(d, `goals${i}`), saves: p.saves + num(d, `saves${i}`), tackles: p.tackles + num(d, `tackles${i}`), sum: p.sum + num(d, `rating${i}`), votes: p.votes + (i ? 1 : 0) })) })); go('Ranking'); done('Partida registrada.') }}><Select label="Local da partida" name="place" options={data.places.map(p => p.name)}/>{data.players.map((p, i) => <fieldset key={i} className="grid grid-cols-2 gap-2 rounded-xl border border-edge p-3 sm:grid-cols-4"><legend className="px-2 font-bold">{p.name}</legend>{[['Gols', 'goals'], ['Defesas', 'saves'], ['Desarmes', 'tackles']].map(([l, k]) => <Input key={k} label={l} name={`${k}${i}`} type="number" min={0} value={0}/>)}{i > 0 && <Select label="Nota" name={`rating${i}`} options={['1', '2', '3', '4', '5']} value="3"/>}</fieldset>)}</Form></section>}
      </main>
      <aside className="hidden min-[1180px]:block">
        <div className="sticky top-24 grid gap-5">
          <section className={`${card} overflow-hidden`}><div className="flex items-center gap-2 border-b border-edge px-4 py-3"><span className="grid size-8 place-items-center rounded-lg bg-acid/12 text-acid"><Icon name="calendar" size={17}/></span><h2 className="font-display text-[23px] font-bold uppercase">Próximo jogo</h2></div><div className="grid gap-3 p-4">{next ? <><span className="w-fit rounded-md bg-acid/12 px-2 py-1 text-xs font-bold tracking-wide text-acid uppercase">Vagas abertas</span><h3 className="text-lg leading-tight font-extrabold">{data.places[next.place].name}</h3><p className="flex items-center gap-2 text-muted"><Icon name="clock" size={17}/>{fmtDate(next.date)} · {fmtTime(next.date)}</p><p className="flex items-center gap-2 text-muted"><Icon name="pin" size={17}/>{data.places[next.place].type} · {data.places[next.place].access}</p></> : <p className="text-muted">Nenhum jogo marcado.</p>}<button className={`${primary} mt-1`} onClick={() => go('Jogos')}>{next ? 'Ver jogo' : 'Abrir agenda'} <Icon name="arrow" size={17}/></button></div></section>
          <section className={`${card} overflow-hidden`}><div className="flex items-center gap-2 border-b border-edge px-4 py-3"><span className="grid size-8 place-items-center rounded-lg bg-acid/12 text-acid"><Icon name="trophy" size={17}/></span><h2 className="font-display text-[23px] font-bold uppercase">Ranking global Skills</h2></div><div className="grid gap-1 p-3">{globalLeaders.slice(0, 3).map((row, i) => <RankRow key={row.id} p={data.players[row.id]} i={i} score={row.score} label="pts"/>)}{!globalLeaders.length && <p className="px-1 py-2 text-muted">Nenhum vídeo inscrito no global ainda.</p>}<button className={`${secondary} mt-2 text-acid`} onClick={() => { setRankScope('Global'); setRankRegion(''); setRankCategory('Todas'); go('Ranking') }}>Ver ranking completo <Icon name="arrow" size={16}/></button></div></section>
          <p className="px-1 text-muted">Feito para quem joga de verdade.</p>
        </div>
      </aside>
    </div>
    <nav aria-label="Navegação mobile" className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t border-edge bg-panel px-1 pt-1 pb-[max(.35rem,env(safe-area-inset-bottom))] lg:hidden">{nav.slice(0, 5).map(([name, glyph]) => <button className={`grid min-h-14 place-content-center justify-items-center gap-1 rounded-lg font-semibold ${view === name ? 'bg-acid/12 text-acid' : 'text-muted hover:text-white'}`} key={name} aria-current={view === name ? 'page' : undefined} onClick={() => go(name)}><Icon name={glyph} size={19}/>{name}</button>)}</nav>
    {toast && <div role="status" className="fixed right-4 bottom-20 z-30 flex max-w-[calc(100%-2rem)] items-center gap-2 rounded-xl border border-acid/40 bg-panel px-4 py-3 text-acid shadow-xl lg:bottom-6"><Icon name="check"/>{toast}</div>}
    {modal && <Modal key={modal} title={modal === 'Vídeo' ? 'Publicar vídeo' : modal === 'Foto' ? 'Publicar foto' : modal === 'Publicar' ? 'Nova publicação' : modal} close={() => { setFormError(''); setModal('') }}>
      {['Publicar', 'Foto', 'Vídeo'].includes(modal) && <Form action={modal === 'Vídeo' ? 'Publicar vídeo' : 'Publicar'} onSave={publish}>
        <label className="grid gap-2">Texto da publicação<textarea autoFocus name="text" className={field} required maxLength={1000} rows={3} placeholder="O que rolou no jogo?" /></label>
        {modal !== 'Publicar' && <label className="grid gap-2">Arquivo<input required name="media" className={field} type="file" accept={modal === 'Vídeo' ? 'video/*' : 'image/*'}/></label>}
        {modal === 'Vídeo' && <><SkillEntryFields/><p className="text-muted">{me.private ? 'Seu perfil está privado. O vídeo só entra no ranking quando o perfil ficar público.' : 'O vídeo é salvo neste navegador.'}</p></>}
        {modal === 'Foto' && <p className="text-muted">A foto fica disponível até recarregar a página.</p>}
        {formError && <p role="alert" className="text-red-300">{formError}</p>}
      </Form>}
      {modal === 'Notificações' && <p className="text-muted">{next ? `Próximo jogo: ${data.places[next.place].name}, ${fmtDate(next.date)} às ${fmtTime(next.date)}.` : 'Nenhuma novidade por aqui.'}</p>}
      {modal === 'Compartilhar publicação' && activePost && <div className="grid gap-3">
        <p className="text-muted">Republique no feed local ou envie o texto. Fotos, vídeos e comentários locais não acompanham o envio.</p>
        <textarea aria-label="Texto para compartilhar" readOnly value={shareText(activePost)} rows={3} className={field} onFocus={e => e.currentTarget.select()}/>
        {formError && <p role="alert" className="text-red-300">{formError}</p>}
        <button className={primary} onClick={() => repost(activePost)}><Icon name="share" size={18}/> Republicar no feed</button>
        <button className={secondary} onClick={async () => { try { await navigator.clipboard.writeText(shareText(activePost)); done('Texto copiado.') } catch { setFormError('Selecione o texto acima e copie manualmente.') } }}>Copiar texto</button>
        <a className={secondary} href={`https://wa.me/?text=${encodeURIComponent(shareText(activePost))}`} target="_blank" rel="noopener noreferrer" onClick={() => done('Continue o envio pelo WhatsApp.')}>Abrir WhatsApp</a>
      </div>}
      {modal === 'Editar publicação' && activePost?.by === 0 && <Form action="Salvar alterações" onSave={d => { const text = str(d, 'text'); if (!text) return; patchPost(activePost.id, p => ({ ...p, text, edited: true })); done('Publicação atualizada.') }}><label className="grid gap-2">Texto<textarea name="text" required maxLength={1000} defaultValue={activePost.text} rows={4} className={field}/></label></Form>}
      {modal === 'Excluir publicação' && activePost?.by === 0 && <div className="grid gap-3"><p>Esta publicação será removida do perfil, do feed e dos salvos deste navegador.</p><div className="flex flex-wrap justify-end gap-2"><button className={secondary} onClick={() => setModal('')}>Cancelar</button><button className={`${secondary} text-red-300`} onClick={() => { setData(s => ({ ...s, players: activePost.clip && !activePost.original ? s.players.map((p, i) => i ? p : { ...p, clips: Math.max(0, p.clips - 1) }) : s.players, posts: s.posts.filter(p => p.id !== activePost.id) })); done('Publicação excluída.') }}>Excluir publicação</button></div></div>}
      {modal === 'Cadastrar local' && <Form action="Cadastrar local" onSave={d => { if (!str(d, 'name')) return; setData(s => ({ ...s, places: [...s.places, { name: str(d, 'name'), type: str(d, 'type'), access: str(d, 'access') }] })); done('Local cadastrado.') }}><Input label="Nome e bairro" name="name"/><Select label="Tipo" name="type" options={['Quadra', 'Society', 'Campo']}/><Select label="Acesso" name="access" options={['Pública', 'Privada']}/></Form>}
      {modal === 'Marcar jogo' && <Form action="Marcar jogo" onSave={schedule}>
        <label className="grid gap-1.5">Local<select className={field} value={placeIndex} onChange={e => setPlaceIndex(+e.target.value)}>{data.places.map((p, i) => <option key={i} value={i}>{p.name}</option>)}</select></label>
        <Input label="Data e horário" name="date" type="datetime-local"/>
        <div key={placeIndex} className="grid grid-cols-2 gap-2"><Input label="Jogadores na linha" name="line" type="number" min={1} value={rules(data.places[placeIndex].type).line}/><Input label="Reservas" name="bench" type="number" min={0} value={rules(data.places[placeIndex].type).bench}/></div>
        {data.places[placeIndex].access === 'Privada' && <Input label="Valor total (R$)" name="price" type="number" min={0} step="0.01"/>}
        <fieldset className="grid gap-1 rounded-xl border border-edge p-3"><legend className="px-2 font-bold">Convidar conexões</legend>
          <p className="text-muted">{invites.length ? 'Selecione quem você quer convidar. Depois de marcar, envie pelo WhatsApp.' : 'Siga jogadores na aba Pessoas do seu perfil para selecioná-los aqui.'}</p>
          {invites.map(id => <label key={id} className="flex min-h-11 items-center gap-3"><input type="checkbox" name="invite" value={id} className="size-5 shrink-0 accent-acid"/><Avatar player={data.players[id]} size={30}/><span>{data.players[id].name}</span></label>)}
          {!invites.length && <button type="button" className={`${secondary} mt-2 justify-self-start`} onClick={() => { setModal(''); go('Perfil'); setProfileTab('Pessoas') }}>Encontrar jogadores</button>}
        </fieldset>
        {formError && <p role="alert" className="text-red-300">{formError}</p>}
      </Form>}
      {modal === 'Convites da partida' && activeGame && <div className="grid gap-3">
        <p className="text-muted">{data.places[activeGame.place].name} · {fmtDate(activeGame.date)} às {fmtTime(activeGame.date)}. Escolha o destinatário no WhatsApp para concluir o envio.</p>
        {activeGame.invites?.map(id => <div key={id} className="flex flex-wrap items-center gap-2 rounded-xl border border-edge p-2"><Avatar player={data.players[id]} size={32}/><b className="flex-1">{data.players[id].name}</b><a className={secondary} target="_blank" rel="noopener noreferrer" href={`https://wa.me/?text=${encodeURIComponent(inviteMessage(activeGame, id))}`}>Abrir WhatsApp</a></div>)}
      </div>}
      {modal === 'Editar perfil' && <Form action="Salvar perfil" onSave={editProfile}>
        <Input label="Nome" name="name" value={me.name}/>
        <Select label="Posição" name="pos" value={me.pos} options={['Linha', 'Goleiro', 'Zagueiro', 'Atacante']}/>
        <Select label="Visibilidade do perfil" name="visibility" value={me.private ? 'Privado' : 'Público'} options={['Público', 'Privado']}/>
        <p className="text-muted">No modo privado, suas publicações ficam fora do feed e de Skills. Você continua vendo tudo no seu perfil.</p>
        <label className="grid gap-2">Sobre você<textarea name="bio" className={field} defaultValue={me.bio} rows={3} maxLength={300}/></label>
        <label className="grid gap-2">Foto de perfil (até 1 MB)<input type="file" name="avatar" accept="image/*" className={field}/></label>
        <Select label="Tema de fundo" name="theme" options={Object.keys(coverThemes)} value={me.theme || 'Campo'}/>
        <label className="grid gap-2">Imagem de capa (até 1 MB)<input type="file" name="cover" accept="image/*" className={field}/></label>
        {me.cover && <label className="flex min-h-11 items-center gap-2"><input name="removeCover" type="checkbox" className="size-5 accent-acid"/> Remover a imagem de capa atual</label>}
        {formError && <p role="alert" className="text-red-300">{formError}</p>}
      </Form>}
    </Modal>}
  </>
}

function SkillBadges({ post }: { post: Post }) {
  if (!post.entry) return <p className="text-muted">{post.original ? 'Republicação · não pontua' : 'Vídeo sem inscrição no ranking'}</p>
  const remainder = post.likes % likesPerPoint
  const label = `${post.entry.scope}${post.entry.region.length ? ` · ${post.entry.region.join(' · ')}` : ''}`
  return <div className="grid gap-1.5"><div className="flex flex-wrap gap-2">
    <span className="rounded-md bg-acid/12 px-2 py-1 text-xs font-bold text-acid">{post.entry.category}</span>
    <span className="max-w-full rounded-md bg-raised px-2 py-1 text-xs font-bold break-words text-slate-100">{label}</span>
  </div><p className="text-muted">{skillPoints(post)} {skillPoints(post) === 1 ? 'ponto' : 'pontos'} · {likesPerPoint - remainder} curtidas para o próximo ponto</p></div>
}

function SkillCard({ post, player, open, like, share }: { post: Post; player: Player; open: () => void; like: () => void; share: () => void }) {
  return <article className={`${card} snap-start overflow-hidden`}>
    <div className="relative grid h-[clamp(230px,47dvh,480px)] place-items-center bg-black">
      <PostVideo post={post} skill/>
    </div>
    <div className="grid gap-2 px-3 pt-2 pb-3">
      <button className="flex min-h-11 items-center gap-2 justify-self-start text-left font-bold hover:text-acid" onClick={open}><Avatar player={player} size={32}/>{player.name}</button>
      <p className="line-clamp-2 break-words">{post.text}</p>
      <SkillBadges post={post}/>
      <div className="flex flex-wrap gap-2"><button className={`${secondary} ${post.liked ? 'text-acid' : ''}`} aria-pressed={!!post.liked} onClick={like}><Icon name="heart" size={17}/>{post.liked ? 'Curtido' : 'Curtir'} · {post.likes}</button><button className={secondary} onClick={share}><Icon name="share" size={17}/> Compartilhar</button></div>
    </div>
  </article>
}

function RankRow({ p, i, score, label, detail }: { p: Player; i: number; score: number; label: string; detail?: string }) {
  return <div className="flex min-h-[57px] items-center gap-2.5 rounded-xl bg-base/55 px-2.5 py-2"><span className={`w-6 shrink-0 text-center font-display text-xl font-bold ${i === 0 ? 'text-acid' : 'text-muted'}`}>{i + 1}</span><Avatar player={p} size={33}/><div className="min-w-0 flex-1"><p className="truncate font-bold">{p.name}</p><p className="text-muted">{detail ?? p.pos}</p></div><span className="shrink-0 text-right font-bold text-acid">{score} <span className="font-medium text-muted">{label}</span></span></div>
}
