const express=require("express")
const createTable=require('./models/connectiondb')
const userRoute=require('./routes/user_route')
const busRoute=require('./routes/bus_route')
const app=express();

app.use(express.json())

createTable()

app.get("/",(req,res)=>{
    res.send(`Here everything is fine`)
})

app.use('/',userRoute)
app.use('/',busRoute)


app.listen(4000,()=>{
    console.log("Server is running fine")
})