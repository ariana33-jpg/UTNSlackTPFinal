import React, { useEffect, useContext } from "react";
import { Outlet, useParams } from "react-router";
import { ChannelScreen } from "../screens/ChannelScreen/ChannelScreen.jsx";
import WorkspaceNavbar from "../Components/WorkspaceNavBar/WorkspaceNavBar.jsx";
import { WorkspaceHeader } from "../Components/WorkspaceHeader/WorkspaceHeader.jsx";
import { WorkspaceContext } from "../Context/WorkspaceContext/WorkspaceContext.jsx";
import "./ChannelLayout.css";

export const ChannelLayout = () => {
    const { workspace_id } = useParams();
    const { setCurrentWorkspace_id } = useContext(WorkspaceContext);

    useEffect(() => {
        if (workspace_id) {
            setCurrentWorkspace_id(workspace_id);
        }
    }, [workspace_id, setCurrentWorkspace_id]);

    return (
        <div className="slack-app-layout">
            <WorkspaceHeader />
            <div className="slack-app-body">
                <WorkspaceNavbar />
                <div className="slack-channel-sidebar-wrapper">
                    <ChannelScreen />
                </div>
                <div className="slack-main-content-wrapper">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default ChannelLayout;
