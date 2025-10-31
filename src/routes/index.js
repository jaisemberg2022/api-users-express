import { Router } from "express";
import apiRoutes from './api/index.js'

const router = Router();

router.get('/', (req,res)=>{
    res.send('Hola')
});

//rutas de la api
router.use('/api', apiRoutes)

export default router;