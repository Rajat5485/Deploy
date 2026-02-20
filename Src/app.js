import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser" //server se user ke browser ki cookies ko access kar payu
const app =express()
app.use(cors({
    origin:process.env.CORS_ORIGIN,
    credentials:true

}))
// data kaha kaha se aaye aur kitna aaye yeh decide kare
app.use(express.json({limit:"16kb"})) // form bhara tab  jo data aaya hai 
app.use(express.urlencoded({ extended:true,limit:"16kb"})) //url se
app.use(express.static("public"))
app.use(cookieParser()) 

//import routes
import userRouter from './routes/user.routes.js'

//routes declaration

// router dusari file me hai idhr lane ke liye ham middleware use karege
app.use("/api/v1/users",userRouter)
app.get("/test", (req, res) => {
  res.json({ message: "Postman working ✅" });
});


//http://localhost:8000/users/login  // agr koi user "users" type karega toh userRouter method call ho ajyega   
export{app}