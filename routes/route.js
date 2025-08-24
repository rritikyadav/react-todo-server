import express from 'express';
import { TODO } from '../models/todo.model.js';
import Authentication from '../utilities/authenticate.js';

const route = express.Router();

route.get("/", Authentication, async (req, res) => {
    const sendtodo = await TODO.find()
    res.json(sendtodo)
})

route.post('/', Authentication, async (req, res) => {
    const newtodo = new TODO(req.body);
    const savedtodo = await newtodo.save();
    res.json(savedtodo)
});

route.put('/:id', Authentication, async (req, res) => {
    const updatedtodo = await TODO.findByIdAndUpdate(req.params.id, { Completed: true }, { new: true });
    res.json(updatedtodo)
});

route.delete('/:id', Authentication, async (req, res) => {
    await TODO.findByIdAndDelete(req.params.id);
    const afterdlt = await TODO.find();
    res.json(afterdlt)
});

export default route;