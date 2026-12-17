import { request } from './api'

export function listarPessoas() {
    return request('/pessoas')
}

export function criarPessoas(dados) {
    return request('/pessoas', {
        method: 'POST',
        body: JSON.stringify(dados),
    })
}

export function atualizarPessoa(id, dados) {
    return request(`/pessoas/${id}`, {
        method: 'PUT',
        body: JSON.stringify(dados),
    })
}

export function removerPessoa(id) {
    return request(`/pessoas/${id}`, {
        method: 'DELETE',
    })
}