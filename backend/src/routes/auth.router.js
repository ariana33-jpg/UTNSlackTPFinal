import express from 'express';
import authController from '../controllers/auth.controller.js';
import validateInput from '../middlewares/validateInput.middleware.js';

const authRouter = express.Router();

authRouter.post(
    '/register',
    validateInput({
        userName: { required: true, minLength: 3, maxLength: 50 },
        email: { required: true, isEmail: true },
        password: { required: true, minLength: 6 }
    }),
    authController.registerUser
);

authRouter.post(
    '/login',
    validateInput({
        email: { required: true, isEmail: true },
        password: { required: true }
    }),
    authController.loginUser
);

authRouter.get('/verify-email/:token_email_verify', authController.verifyEmail);

authRouter.post(
    '/resend-verification',
    validateInput({
        email: { required: true, isEmail: true }
    }),
    authController.resendVerificationEmail
);

authRouter.post(
    '/reset-password',
    validateInput({
        email: { required: true, isEmail: true }
    }),
    authController.resetPassword
);

authRouter.patch(
    '/reset-password',
    validateInput({
        newPassword: { required: true, minLength: 6 },
        confirmNewPassword: { required: true },
        token: { required: true }
    }),
    authController.changePassword
);

export default authRouter;
