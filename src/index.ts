import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes";

const app = express();
const port = 3000;

app.use(express.json());
app.use(cors());

app.use("/auth", authRoutes);

app.get("/", (req,res) => {
    res.json({message:"Ecommerce API running! 🛒 "})
})
app.listen(port,() => {
    console.log(`App is running ${port}`);
});