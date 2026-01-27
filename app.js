require("dotenv").config();

const express = require('express');
const app = express();

const connectDB = require("./config/db")
connectDB();

app.use(express.json());

const todoRoutes = require("./routes/todoRoutes");
app.use("/api/todos",todoRoutes);




const PORT = process.env.PORT
app.listen(PORT,()=>{

    console.log(`yor server is working ${PORT}`);

});


