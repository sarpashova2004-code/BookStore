import express from 'express';
import {getBook} from '../controllers/bookController.js'

const bookRouter = express.Router();

bookRouter.get("/all", getBook);

export default bookRouter;
