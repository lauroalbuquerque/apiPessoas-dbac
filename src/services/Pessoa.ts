import { PessoaDTO } from "../data/pessoa.dto";
import { cpfValidator } from "../utils/cpfValidator";


export default class PessoaService {
    validate(pessoa: PessoaDTO) {
        let errors: any[] = []
        if (!pessoa.id) errors.push({
            id: "id não pode ser null"
        })
        if (typeof pessoa.id !== 'string') errors.push({ id: "id deve ser uma string" })


        if (!pessoa.nome) errors.push({
            id: "nome não pode ser null"
        })
        if (typeof pessoa.nome !== 'string') errors.push({ nome: "nome deve ser uma string" })
        if (pessoa.nome.trim() === "") errors.push({ nome: "Nome é obrigatório e não pode ser vazio" })



        if (!pessoa.cpf) errors.push({
            id: "cpf não pode ser null"
        })
        const cpfValidado = cpfValidator(pessoa.cpf)
        if (!cpfValidator(pessoa.cpf)) errors.push({ cpf: "o cpf deve ser válido" })


        if (!pessoa.dataNascimento) errors.push({
            id: "data de nascimento não pode estar vazia e deve ser uma data válida"
        })

        if (errors.length === 0) return true;
        return errors
    }
}

