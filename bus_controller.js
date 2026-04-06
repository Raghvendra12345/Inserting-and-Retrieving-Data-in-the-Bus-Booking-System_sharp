
const db=require('../utils/db_connection')


const addBus=(req,res)=>{

   const {busNumber,totalSeats,availableSeats}=req.body

   const busQuery=`INSERT INTO buses (busNumber,totalSeats,availableSeats) VALUES (?,?,?)`;
   db.execute(busQuery,[busNumber,totalSeats,availableSeats],(err)=>{
      if(err){
        console.log(err.message)

        res.status(500).send(err.message)

        return;
      }
      console.log("Values has been Inserted")
      res.status(201).send(`Bus added successfully`)
   })

}

const getAvailableSeats=(req,res)=>{
    const seats=parseInt(req.params.seats)

    const query=`SELECT * FROM Buses WHERE availableSeats > ?`

    db.execute(query,[seats],(err,result)=>{
         if(err){
            console.log(err.message)
            res.status(500).send(err.message)
            
            return;
         }
         res.status(200).json(result)
    })
}

module.exports={addBus,getAvailableSeats}

