import { useState, useContext, useEffect } from "react";
import { ChannelContext } from "./ChannelContext.jsx";
import { WorkspaceContext } from "../WorkspaceContext/WorkspaceContext.jsx";
import { UserContext } from "../UserContext/UserContext.jsx";
import { useChannelList, useCreateChannel } from "../../hooks/useChannel.js";
import { updateChannel, deleteChannel } from "../../services/ChannelService.js";

export const ChannelProvider = ({ children }) => {
    const [currentchannelList, setCurrentChannelList] = useState(null);
    const [currentchannel_id, setCurrentChannel_id] = useState(null);
    const { currentWorkspace_id } = useContext(WorkspaceContext);
    const { userToken } = useContext(UserContext);

    const { channel_response, channel_error, channel_loading } = useChannelList(
        currentWorkspace_id,
        userToken
    );

    const {
        create_channel_response,
        create_channel_error,
        create_channel_loading,
        createChannel
    } = useCreateChannel();

    useEffect(() => {
        if (channel_response) {
            setCurrentChannelList(channel_response.data.channels);
        }
    }, [channel_response]);

    useEffect(() => {
        if (create_channel_response?.data?.channel) {
            const newChannel = create_channel_response.data.channel;
            setCurrentChannelList((prev) => [
                ...(prev || []),
                {
                    channel_id: newChannel._id,
                    channel_name: newChannel.name,
                    channel_description: newChannel.description,
                    workspace_id: newChannel.id_workspace
                }
            ]);
        }
    }, [create_channel_response]);

    const handleCreateChannel = (name, description) => {
        createChannel(currentWorkspace_id, name, description, userToken);
    };

    const handleUpdateChannel = async (channel_id, name, description) => {
        if (!userToken || !currentWorkspace_id || !channel_id) return;
        const res = await updateChannel(currentWorkspace_id, channel_id, name, description, userToken);
        if (res?.data?.channel) {
            const updated = res.data.channel;
            setCurrentChannelList((prev) =>
                (prev || []).map((ch) =>
                    ch.channel_id === channel_id
                        ? {
                              ...ch,
                              channel_name: updated.name,
                              channel_description: updated.description
                          }
                        : ch
                )
            );
            return updated;
        }
    };

    const handleDeleteChannel = async (channel_id) => {
        if (!userToken || !currentWorkspace_id || !channel_id) return;
        await deleteChannel(currentWorkspace_id, channel_id, userToken);
        setCurrentChannelList((prev) =>
            (prev || []).filter((ch) => ch.channel_id !== channel_id)
        );
        if (currentchannel_id === channel_id) {
            setCurrentChannel_id(null);
        }
    };

    const values = {
        currentchannelList,
        setCurrentChannelList,
        channel_error,
        channel_loading,
        currentchannel_id,
        setCurrentChannel_id,
        create_channel_loading,
        create_channel_error,
        create_channel_response,
        handleCreateChannel,
        handleUpdateChannel,
        handleDeleteChannel,
    };

    return (
        <ChannelContext.Provider value={values}>
            {children}
        </ChannelContext.Provider>
    );
};
