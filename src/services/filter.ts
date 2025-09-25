import { Op } from "sequelize";

export class UserFilter {
    private static validateField(field: string, value: any) {
        switch (field) {
            case "cpf":
                if (!/^\d{11}$/.test(value)) {
                    throw new Error("CPF inválido: deve conter 11 dígitos numéricos");
                }
                break;
            case "nome":
                if (typeof value !== "string" || value.trim() === "") {
                    throw new Error("Nome é obrigatório e não pode ser vazio");
                }
                break;
        }
    }

    static build(query: any) {
        const where: any = {};

        if (query.id) {
            where.id = query.id;
        }

        if (query.nome) {
            this.validateField("nome", query.nome);
            where.nome = { [Op.like]: `%${query.nome}%` };
        }

        if (query.cpf) {
            this.validateField("cpf", query.cpf);
            where.cpf = query.cpf;
        }

        return where;
    }
}