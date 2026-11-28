import express from 'express';
import channelController from '../controllers/channel.controller.js';
import MessagesChannelRouter from './messagesChannel.router.js';
import channelMiddleware from '../middlewares/channel.middleware.js';
import validateInput from '../middlewares/validateInput.middleware.js';

const channelRouter = express.Router({ mergeParams: true });

channelRouter.use('/:channel_id/messages', channelMiddleware, MessagesChannelRouter);

channelRouter.post(
    '/',
    validateInput({
        name: { required: true, minLength: 2, maxLength: 50 },
        description: { required: true, maxLength: 500 }
    }),
    channelController.createChannel
);

channelRouter.get('/:channel_id', channelMiddleware, channelController.getMessagesByChannelId);

channelRouter.put(
    '/:channel_id',
    channelMiddleware,
    validateInput({
        name: { required: true, minLength: 2, maxLength: 50 },
        description: { required: true, maxLength: 500 }
    }),
    channelController.updateChannel
);

channelRouter.delete('/:channel_id', channelMiddleware, channelController.deleteChannel);

export default channelRouter;
