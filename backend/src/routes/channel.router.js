import express from 'express';
import channelController from '../controllers/channel.controller.js';
import MessagesChannelRouter from './messagesChannel.router.js';
import channelMiddleware from '../middlewares/channel.middleware.js';

const channelRouter = express.Router({ mergeParams: true });

channelRouter.use('/:channel_id/messages', channelMiddleware, MessagesChannelRouter);


channelRouter.post('/', channelController.createChannel);
channelRouter.get('/:channel_id', channelMiddleware, channelController.getMessagesByChannelId);
channelRouter.put('/:channel_id', channelMiddleware, channelController.updateChannel);
channelRouter.delete('/:channel_id', channelMiddleware, channelController.deleteChannel);

export default channelRouter;
