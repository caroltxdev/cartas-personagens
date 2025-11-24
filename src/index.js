import { Personagem } from "./modules/personagem.js"
import { PersonagemView } from "./components/personagem-view.js"
import { Mago } from "./modules/mago.js"
import { Arqueiro } from "./modules/arqueiro.js"
import { ArqueiroMago } from "./modules/arqueiro-mago.js"
import { Guerreiro } from "./modules/guerreiro.js"

const magoLuiz = new Mago('Luíz', 4, 'fogo', 4, 3)
const magaCarol = new Mago('Carol', 8, 'gelo', 7, 10)
const arqueiroBruno = new Arqueiro('Bruno', 7, 8)
const arqueiroMagoChico = new ArqueiroMago('Chico', 7, 10, 'ar', 4, 8)
const guerreiroAlpha = new Guerreiro('Alpha', 10, 10)

const personagens = [magoLuiz, magaCarol, arqueiroBruno, arqueiroMagoChico, guerreiroAlpha]

new PersonagemView(personagens).render()


// console.log(Personagem.verificarVencedor(arqueiroBruno, magoLuiz));
console.log(arqueiroBruno);