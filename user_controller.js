

const db=require('../utils/db_connection')


const addUser=(req,res)=>{
        const {name,email}=req.body;


        const insertquery=`INSERT INTO Users (name,email) VALUES (?,?)`

        db.execute(insertquery,[name,email],(err)=>{
                if(err){
                        console.log(err.message)
                        res.status(500).send(err.message)
                        db.end()
                        return;
                }
                console.log("User created successfully")
                res.status(200).send(`User name is ${name} having email id : ${email}`)

        })
}
const getUser=(req,res)=>{
        const getquery=`SELECT * FROM Users`
         db.execute(getquery,(err,result)=>{
                if(err){
                        console.log(err.message)
                        res.status(500).send(err.message)
                        db.end()
                        return;
                }
                console.log("User data")
                res.status(200).json(result)

        })
}
module.exports={addUser,getUser}