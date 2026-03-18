import { pool } from "../database/connection"

export class user{
    static async get(){
        const [coluna] = await pool.execute(
            "Select * from user"
        )
        return coluna
    }
    static async create(name:string,email:string,senha:string){
        await pool.execute(
            "INSERT INTO user (name,email,senha) values (?,?,?)", [name,email,senha]
        )
    }
    static async update(name:string,email:string,senha:string,id:number){
        await pool.execute(
            "UPDATE user SET name = ?, email = ?, senha = ? WHERE id = ?",[name,email,senha,id]
        )
    }
    static async delete(id:number){
        await pool.execute(
            "DELETE user WHERE id=?",[id]
        )
    }
}