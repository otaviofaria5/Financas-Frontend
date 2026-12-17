const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api'

export async function request(caminho, opcoes = {}) {
    const token = localStorage.getItem('token')

    const headers = {
        'Content-Type': 'application/json',
        ...opcoes.headers,
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`
    }

    const resposta = await fetch(`${API_URL}${caminho}`, {
        ...opcoes,
        headers,
    })

    if (resposta.status === 204) {
        return null
    }

    const texto = await resposta.text()
    const dados = texto ? JSON.parse(texto) : null

    if (!resposta.ok) {
        throw new Error(dados?.message || dados?.error || `Erro ${resposta.status}`)
    }

    return dados
}