const express=require("express")

const {addBus,getAvailableSeats}=require('../controllers/bus_controller')

const router=express.Router();

router.post('/buses',addBus)


router.get('/buses/available/:seats',getAvailableSeats)


module.exports=router