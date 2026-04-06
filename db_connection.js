const mysql=require('mysql2')


const connection=mysql.createConnection({
    "host":"localhost",
   "user":"root",

    "password":"Raghav@123",
    "database":"bus_booking_database"
})

connection.connect((err)=>{
    if(err){
        console.log("Connection failed",err.message)
        return
    }
    console.log("Connection has been created")
})

module.exports=connection