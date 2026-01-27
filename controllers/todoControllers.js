const Todo = require("../models/Todo");

exports.Addtask = async (req, res) => {
  console.log(req.body);
  try {
    const todo = await Todo.insertMany(req.body);
    res.status(201).json(todo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.Showtask = async (req, res) => {
  try {
    const alltodo = await Todo.find();
    res.status(201).json(alltodo);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.Updatetask = async (req, res) => {
  console.log("REQ BODY:", req.body);
  console.log("REQ PARAMS:", req.params.id);

  try {
    const task = await Todo.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.title = req.body.title ?? task.title;
    task.description = req.body.description ?? task.description;
    task.completed = req.body.completed ?? task.completed;

    const updatedTask = await task.save();

    res.status(200).json(updatedTask);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.Deltask = async (req,res) => {
    try{
      const taskId = req.params.id;

      const task = await Todo.findByIdAndDelete(taskId);
      if(!task){
         return res.status(404).json({message :"Task not found"})
      }
     res.status(200).json({message :"task is deleted",task});

    }
    catch(error){
      res.status(500).json({message:error.message});
    }
};
