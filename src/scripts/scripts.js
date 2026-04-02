const data = new Date()
const hora = data.getHours()

const saudacao_cinema = document.querySelector("Bem-vindo à Sessão Matinê!")
const seuNome = document.querySelector('#nome')

saudacao_cinema.textContent = hora < 12 ?
"Boa Tarde!, Sessão da Tarde Liberada!" : "Boa Noite!, Prepare-se para a Sessão Coruja!"

const banner_vip = document.querySelector("#banner_vip").banner_vip.addEventListener("mouseover", () => {
    banner_vip.classList("#modo-vip")
}) 

const bannerVip = document.querySelector("#banner_vip").banner_vip.addEventListener("mouseout", () => {
    banner_vip.classList("#modo-vip")
})

const qtd_ingressos = document.querySelector("#qtd_ingressos")

const number = document.querySelector("#number")

qtd_ingressos.addEventListener("input", () => {
    number.textContent = `Digitando: ${number.value * 35}:`, total_pagar
})

const publicar_filme = document.querySelector("#btn-publicar")
const mural_criticas = document.querySelector("#nome-filme")

publicar_filme.addEventListener("input", () => {
    mural_criticas.textContent = `Filme: ${nome-filme}`
})

const muralCriticas = document.querySelector("#nome-filme")

if (muralCriticas && nome-filme){
    muralCriticas.addEventListener
    ("click", () => {
        muralCriticas = muralCriticas =+ novo-filme
    })
}
