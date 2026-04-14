import { getAllUsers, showUser, RenderNewUser, createUser, renderUpdateUser, updateUser, destroy, search } from '../controller/userController.js';
import express from 'express';

const router = express.Router();

router
.route('/')
.get(getAllUsers)
.post(createUser);

router.get('/new', RenderNewUser);

router.get('/search', search);

router.get('/:id/edit', renderUpdateUser);

router
.route('/:id')
.get(showUser)
.patch(updateUser)
.delete(destroy);

export default router;