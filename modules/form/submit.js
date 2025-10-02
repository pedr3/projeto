import dayjs from "dayjs"

const form = document.querySelector('form')
const selectedDate = document.getElementById('date')

// data atual para formatar o input date
const inputToday = dayjs(new Date()).format('YYYY-MM-DD')

//carrega a data atual e define a data minima como sendo a data atual
selectedDate.value = inputToday
selectedDate.min = inputToday


form.onsubmit = (event) => {
    // Previni o comportamento padrão de carregar a página
    event.preventDefault()

    console.log('Enviado!')
}