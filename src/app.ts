import express, { Express } from 'express'
//aqui declaramos uma variável que contem o módulo express, que estamos pegando na pasta node_modules
import dotenv from 'dotenv'
import { pessoaRoute } from './routes/pessoas'

dotenv.config();

const app: Express = express();
const port = process.env.PORT;

app.use(express.json());
app.use('/pessoas', pessoaRoute);

app.get('/', function (req, res) {
    res.send('Laurete 8/80.');
});
app.listen(port, () => {
    console.log(`rodando aqui dentro ó --> http://localhost:${port}`);
});
// listen inicia um servidor, e colocamos ele para escutar a porta 8000. Ele responde com "Hello World!"S