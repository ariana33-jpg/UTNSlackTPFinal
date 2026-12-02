import express from 'express';
import userController from '../controllers/user.controller.js';
import validateInput from '../middlewares/validateInput.middleware.js';

const userRouter = express.Router();

userRouter.get('/me', userController.getUserById);
userRouter.put(
    '/me',
    validateInput({
        userName: { required: true, minLength: 3, maxLength: 50 }
    }),
    userController.updateUser
);
userRouter.delete('/me', userController.deleteUser);


export default userRouter;
