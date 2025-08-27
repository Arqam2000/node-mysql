import express from 'express';
import { getUsers, login, signup } from '../controllers/user.controller.js';

const router = express.Router();

router.route('/signup').post(signup)
router.route('/login').post(login);
router.route('/get-users').get(getUsers);

export default router;