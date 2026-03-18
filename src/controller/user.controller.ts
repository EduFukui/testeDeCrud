import {Request,Response} from "express"
import { user } from "../model/user"

export class userController{
    static async Lista(req:Request,res:Response){
        const usuarios = await user.get()
        return res.json(usuarios)
    }
    static async create(req:Request,res:Response){
        const {name, email, senha} = req.body
        const novo = await user.create(
            name,email,senha
        )
        return res.status(201).json(novo)
    }
    static async update(req:Request,res:Response){
        const id = Number(req.params.id)
        const {name, email, senha} = req.body
        const att = await user.update(
            name, email, senha ,id
        )
        return res.json(att)
    }
    static async delete(req:Request,res:Response){
        const id = Number(req.params.id)
        const del = await user.delete(id)

        return res.status(204).send()
    }
}