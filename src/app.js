import express from 'express';
import routes from './routes/index.js' 

const app =express();

//configuraciones
app.set('port', 3000)
//middlewares
app.use(express.json())
//rutas
app.use('',routes)
export default app;