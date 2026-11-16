import { useState, useContext, useEffect } from "react";
import { MessagesContext } from "./MessagesContext.jsx";
import { WorkspaceContext } from "../WorkspaceContext/WorkspaceContext.jsx";
import { ChannelContext } from "../ChannelContext/ChannelContext.jsx";
import { UserContext } from "../UserContext/UserContext.jsx";
import { useMessageList } from "../../hooks/useMessage.js";
import { createMessage, updateMessage, deleteMessage } from "../../services/messagesChannelService.js";

export const MessagesProvider = ({ children }) => {
    const [currentMessagesList, setCurrentMessagesList] = useState([]);
    const [sending_message, setSendingMessage] = useState(false);
    const { currentWorkspace_id } = useContext(WorkspaceContext);
    const { currentchannel_id } = useContext(ChannelContext);
    const { userToken } = useContext(UserContext);

    const {
        message_response,
        message_error,
        message_loading,
        message_sendRequest
    } = useMessageList(currentWorkspace_id, currentchannel_id, userToken);

    useEffect(() => {
        if (message_response?.data?.messagesChannel) {
            setCurrentMessagesList(message_response.data.messagesChannel);
        }
    }, [message_response]);

    const handleSendMessage = async (content) => {
        if (!content || !content.trim() || !currentWorkspace_id || !currentchannel_id || !userToken) {
            return;
        }
        setSendingMessage(true);
        try {
            const res = await createMessage(currentWorkspace_id, currentchannel_id, content.trim(), userToken);
            if (res?.data?.message) {
                setCurrentMessagesList((prev) => [...(prev || []), res.data.message]);
                return res.data.message;
            }
        } catch (err) {
            console.error("Error sending message:", err);
            throw err;
        } finally {
            setSendingMessage(false);
        }
    };

    const handleUpdateMessage = async (message_id, content) => {
        if (!message_id || !content || !content.trim() || !currentWorkspace_id || !currentchannel_id || !userToken) {
            return;
        }
        const res = await updateMessage(currentWorkspace_id, currentchannel_id, message_id, content.trim(), userToken);
        if (res?.data?.message) {
            const updated = res.data.message;
            setCurrentMessagesList((prev) =>
                (prev || []).map((m) =>
                    m._id === message_id ? { ...m, content: updated.content } : m
                )
            );
            return updated;
        }
    };

    const handleDeleteMessage = async (message_id) => {
        if (!message_id || !currentWorkspace_id || !currentchannel_id || !userToken) {
            return;
        }
        await deleteMessage(currentWorkspace_id, currentchannel_id, message_id, userToken);
        setCurrentMessagesList((prev) =>
            (prev || []).filter((m) => m._id !== message_id)
        );
    };

    const values = {
        currentMessagesList,
        setCurrentMessagesList,
        message_error,
        message_loading,
        message_sendRequest,
        handleSendMessage,
        handleUpdateMessage,
        handleDeleteMessage,
        sending_message
    };

    return (
        <MessagesContext.Provider value={values}>
            {children}
        </MessagesContext.Provider>
    );
};
