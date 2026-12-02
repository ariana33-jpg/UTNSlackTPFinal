import express from 'express';
import messagesChannelController from '../controllers/messagesChannel.controller.js';
import validateInput from '../middlewares/validateInput.middleware.js';

const MessagesChannelRouter = express.Router({ mergeParams: true });

MessagesChannelRouter.post(
    '/',
    validateInput({
        content: { required: true, minLength: 1, maxLength: 2000 }
    }),
    messagesChannelController.createMessage
);
MessagesChannelRouter.put(
    '/:message_id',
    validateInput({
        content: { required: true, minLength: 1, maxLength: 2000 }
    }),
    messagesChannelController.updateMessageById
);
MessagesChannelRouter.delete('/:message_id', messagesChannelController.deleteMessageById);

export default MessagesChannelRouter;

