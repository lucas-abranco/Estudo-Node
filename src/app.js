import express from 'express'

const app = express()

app.use(express.json())

const cursos = [
    {id:4, diciplina: 'ADS'},
    {id: 3, diciplina: 'ADS2'},
    {id: 2, diciplina: 'ADS3'},
    {id: 1, diciplina: 'ADS4'}
]

function buscarObjetoPorId (id){
    return cursos.filter(cursos => cursos.id == id )
    //A função tem obj: Trazer O objeto que tenha o mesmo id, filtro percorre a lista toda
}

function buscarERetornarIndex(id) {
    return cursos.findIndex(cursos => cursos.id == id)
//A função tem o objtivo de retornar o index correspondente da lista de cursos// se tiver ele retorna o valor do id(index) se não ele retorna -1 (como sinal de não encontrado) "se tiver +de 1 el fica com o 1º"
}
function deletarPeloId(id){
    let valor = cursos.findIndex(cursos => cursos.id == id)
    if ( valor != -1 )
        {cursos.splice(valor , 1)
        return `O elemento ${id} foi removido!`}
    else {
        return null
    }
    }


// Crinado uma rota default (endpoint)
// app.get('/', (req, res) => {
//     res.send('Hello Lucas')
// })

app.get('/cursos', (req, res) => {
    res.status(200).send(cursos)
})

app.post('/cursos', (req, res) => {
    cursos.push(req.body)
    res.status(200).send('Seleção cadastrada com sucesso!')

})

app.get('/cursos/:id', (req, res) => {
    res.json(buscarObjetoPorId(req.params.id))

})

app.delete('/cursos/:id', (req, res)=> {
    const resultado = deletarPeloId(req.params.id)

    if(resultado != null){
        res.json({message: resultado})}
        else{
            res.json(`O id: ${req.params.id} não foi encontrado`)
        }
})
   
app.put('/cursos/:id', (req, res)=> {
    let  index = buscarERetornarIndex(req.params.id)
    cursos[index].diciplina = req.body.diciplina 
    res.json(cursos)

})




export default app
