import { useState } from 'react'
import { registrar } from '../services/authService'

const inputStyle =
    'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm outline-none focus:border-emerald-500'

function Registro({ aoIrParaLogin }) {

    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [erro, setErro] = useState('')
    const [carregando, setCarregando] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        setErro('')

        if (senha.length < 4) {
            setErro('A senha deve ter no mínimo 4 caracteres.')
            return
        }

        try {
            setCarregando(true)
            await registrar({
                nome: nome.trim(),
                email: email.trim(),
                senha,
            })
            aoIrParaLogin()

        } catch (err) {
            setErro(err.message || 'Erro ao criar conta.')

        } finally {
            setCarregando(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 space-y-5">
                <div className="text-center space-y-1">
                    <div className="w-11 h-11 mx-auto rounded-xl bg-emerald-600 text-white font-bold flex items-center justify-center">
                        R$
                    </div>
                    <h1 className="text-xl font-bold pt-1">Criar conta</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                        Preencha seus dados para começar
                    </p>
                </div>

                {erro && (
                    <p className="text-sm text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 rounded-lg px-3 py-2">
                        {erro}
                    </p>
                )}

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm mb-1">Nome</label>
                        <input
                            type="text"
                            required
                            value={nome}
                            onChange={(e) => setNome(e.target.value)}
                            placeholder="Digite seu nome"
                            className={inputStyle} />
                    </div>

                    <div>
                        <label className="block text-sm mb-1">E-mail</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Digite seu email"
                            className={inputStyle} />
                    </div>

                    <div>
                        <label className="block text-sm mb-1">Senha</label>
                        <input
                            type="password"
                            required
                            minLength={4}
                            value={senha}
                            onChange={(e) => setSenha(e.target.value)}
                            placeholder="Mínimo 4 caracteres"
                            className={inputStyle} />
                    </div>
                </div>

                <button
                    type="submit"
                    disabled={carregando}
                    className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg"
                >
                    {carregando ? 'Criando conta...' : 'Criar conta'}
                </button>

                <p className="text-center text-sm text-slate-500 dark:text-slate-400">
                    Já tem conta?{' '}
                    <button
                        type="button"
                        onClick={aoIrParaLogin}
                        className="text-emerald-600 dark:text-emerald-400 font-medium hover:underline"
                    >
                        Entrar
                    </button>
                </p>
            </form>
        </div>
    )
}

export default Registro