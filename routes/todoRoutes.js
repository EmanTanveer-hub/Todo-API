const express = require("express");
const router = express.Router();


const { Addtask , Showtask, Updatetask , Deltask } = require("../controllers/todoControllers");


//-----add task
router.post("/",Addtask);
//------tasklist
router.get("/",Showtask);
//-----update task
router.put("/:id",Updatetask);
//------ delete task
router.delete("/:id",Deltask);

module.exports = router;











