const express=require("express")

const {addUser,getUser}=require('../controllers/user_controller')

const router=express.Router()

router.post('/add',addUser)

router.get('/users',getUser)


module.exports=router