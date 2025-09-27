const express = require("express")
const router = express.Router()
const {userRegister, userLogin, userLogout, authMiddelware } = require('../../controllers/auth/auth-controller')


router.post("/register",userRegister )
router.post("/login", userLogin)
router.post('/logout',userLogout)
router.get('/checkauth', authMiddelware, (req,res) => {
    
    res.status(200).json({
        succes : true,
        message: "authenticated user",
        user:req.user
    })
})

module.exports = router;