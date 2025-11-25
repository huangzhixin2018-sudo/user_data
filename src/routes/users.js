import { Router } from 'express';
import { createUser, getUserByUid } from '../userService.js';

const router = Router();

router.post('/', (req, res) => {
  try {
    const { nickname } = req.body;
    const user = createUser(nickname);
    res.status(201).json(user);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/:uid', (req, res) => {
  try {
    const { uid } = req.params;
    const user = getUserByUid(uid);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    return res.json(user);
  } catch (error) {
    return res.status(400).json({ message: error.message });
  }
});

export default router;

