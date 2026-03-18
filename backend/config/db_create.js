import mysql from 'mysql2/promise'
import dotenv from 'dotenv'
dotenv.config()

//const {host,user,password} = db_config
const host = process.env.DB_HOST, user = process.env.DB_USER, password = process.env.DB_PASSWORD, database = process.env.DB_NAME
async function db_connection() {
    try {
        const connection = await mysql.createConnection({host,user,password})

        await connection.query(`CREATE DATABASE IF NOT EXISTS ${database}`)

        console.log('Base de données créée ou déjà existante')

        await connection.end();
    }
    catch (error) {
        console.error('Erreur lors de la création de la base de données:', error)
        process.exit(1)  // Arrête le processus avec une erreur
    }
}

await db_connection()