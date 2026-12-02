import express from 'express';
import workspaceController from '../controllers/workspace.controller.js';
import channelRouter from './channel.router.js';
import workSpaceMiddleware from '../middlewares/workSpace.middleware.js';
import memberRouter from './member.router.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import validateInput from '../middlewares/validateInput.middleware.js';

const workspaceRouter = express.Router();

// Sub-router de canales
workspaceRouter.use(
    '/:workspace_id/channels',
    authMiddleware,
    workSpaceMiddleware(['owner', 'admin', 'user']),
    channelRouter
);

// Sub-router de miembros
workspaceRouter.use('/:workspace_id/members', memberRouter);

// Listar workspaces del usuario
workspaceRouter.get(
    '/',
    authMiddleware,
    workspaceController.getWorkspacesByUserId
);

// Crear workspace
workspaceRouter.post(
    '/',
    authMiddleware,
    validateInput({
        name: { required: true, minLength: 2, maxLength: 50 },
        description: { required: true, maxLength: 300 }
    }),
    workspaceController.createWorkspace
);

// Solo owner puede eliminar workspace
workspaceRouter.delete(
    '/:workspace_id',
    authMiddleware,
    workSpaceMiddleware(['owner']),
    workspaceController.deleteWorkspaceById
);

// Solo owner y admin pueden actualizar workspace
workspaceRouter.put(
    '/:workspace_id',
    authMiddleware,
    workSpaceMiddleware(['owner', 'admin']),
    validateInput({
        name: { required: true, minLength: 2, maxLength: 50 },
        description: { required: true, maxLength: 300 }
    }),
    workspaceController.updateWorkspaceById
);

// Canales del workspace
workspaceRouter.get(
    '/:workspace_id',
    authMiddleware,
    workSpaceMiddleware(['owner', 'admin', 'user']),
    workspaceController.getChannelsByWorkspaceId
);

// Invitar a nuevos usuarios
workspaceRouter.post(
    '/invite-new-user',
    authMiddleware,
    validateInput({
        email: { required: true, isEmail: true }
    }),
    workspaceController.inviteNewUser
);

export default workspaceRouter;
