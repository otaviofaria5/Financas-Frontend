import { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Registro from './pages/Registro'
import Pessoas from './pages/Pessoas'
import { obterUsuarioSalvo, sair } from './services/authService'

function App() {
  const [usuario, setUsuario] = useState(() =>
    localStorage.getItem('token') ? obterUsuarioSalvo() : null,
  )
  const [telaAuth, setTelaAuth] = useState('login')
  const [paginaAtual, setPaginaAtual] = useState('dashboard')

  const [temaEscuro, setTemaEscuro] = useState(() => {
    return localStorage.getItem('tema') === 'dark'
  })

  useEffect(() => {
    const html = document.documentElement
    if (temaEscuro) {
      html.classList.add('dark')
      localStorage.setItem('tema', 'dark')
    } else {
      html.classList.remove('dark')
      localStorage.setItem('tema', 'light')
    }
  }, [temaEscuro])

  const botaoTema = (
    <button
      type="button"
      onClick={() => setTemaEscuro((anterior) => !anterior)}
      title={temaEscuro ? 'Mudar para modo claro' : 'Mudar para modo escuro'}
      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors"
    >
      {temaEscuro ? (
        <>
          <svg className="w-4 h-4 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
          </svg>
          <span>Claro</span>
        </>
      ) : (
        <>
          <svg className="w-4 h-4 text-indigo-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
          </svg>
          <span>Escuro</span>
        </>
      )}
    </button>
  )

  if (!usuario) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
        <div className="fixed top-4 right-4">{botaoTema}</div>

        {telaAuth === 'login' ? (
          <Login
            aoIrParaRegistro={() => setTelaAuth('registro')}
            aoEntrar={(dados) => setUsuario(dados)}
          />
        ) : (
          <Registro aoIrParaLogin={() => setTelaAuth('login')} />
        )}
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col md:flex-row transition-colors">
      <Navbar paginaAtual={paginaAtual} aoMudarPagina={setPaginaAtual} />

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur border-b border-slate-200 dark:border-slate-800 px-4 md:px-8 flex items-center justify-between sticky top-0 z-10 transition-colors">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400 capitalize">
            {paginaAtual}
          </span>

          <div className="flex items-center gap-2">
            {botaoTema}
            <button
              type="button"
              onClick={() => {
                sair()
                setUsuario(null)
                setTelaAuth('login')
              }}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-rose-50 dark:hover:bg-rose-500/10 text-xs font-medium text-rose-600 dark:text-rose-400 transition-colors"
            >
              Sair
            </button>
          </div>
        </header>

        <main className="flex-1 max-w-5xl w-full mx-auto px-4 md:px-8 py-8">
          {paginaAtual === 'pessoas' ? (
            <Pessoas />
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-8 text-center text-slate-500 dark:text-slate-400">
              Tela <strong className="capitalize text-slate-800 dark:text-white">{paginaAtual}</strong> pronta para você montar!
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App