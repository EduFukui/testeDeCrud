import  express  from "express";
import { userRoutes } from "./routes/user.routes";

const app = express()
const PORT = 3000;

app.use(express.json());
app.use(userRoutes);

app.listen(PORT, ()=> {
    console.log(`Servidor Rodando em: https://localhost:${PORT}`)
})