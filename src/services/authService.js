import { request } from "./api";

export async function login(dados) {
    const resposta = await request('/auth/login', {
        method: 'POST',
        body: JSON.stringify(dados),
    })
    salvarSessao(resposta)
    return resposta
}

export async function registrar(dados) {
    const resposta = await request('/auth/register', {
        method: 'POST',
        body: JSON.stringify(dados),
    })
    return resposta
}

function salvarSessao(dados) {
    localStorage.setItem('token', dados.token)
    localStorage.setItem(
        'usuario',
        JSON.stringify({
            nome: dados.nome,
            email: dados.email,
            role: dados.role,
        })
    )
}

export function sair() {
    localStorage.removeItem('token')
    localStorage.removeItem('usuario')
}


export function obterUsuarioSalvo() {
    const salvo = localStorage.getItem('usuario')
    return salvo ? JSON.parse(salvo) : null
}


