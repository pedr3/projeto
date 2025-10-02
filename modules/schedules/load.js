import { hoursLoad } from "../form/hours-load.js"; 

//Seleciona o input de data.
const selectedDate = document.getElementById('date')

export function schedulesDay() {
    //obtém a data do input 
    const date = selectedDate.value

    //renderizar as horas disponiveis
    hoursLoad({ date })
}