import express from "express";

export interface PessoaDTO {
    id: string;
    nome: string;
    cpf: string;
    dataNascimento: Date;
}