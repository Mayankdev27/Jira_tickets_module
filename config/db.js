import mysql from "mysql2"
const db = mysql.createConnection({
    host:'localhost',
    user:"root",
    password:"1478",
    database:"express_crud"
})

db.connect((errr)=>{
    if(errr){
     console.log("db Error")
    }
    else{
        console.log("My sql connected")
    }
})

export default db;
