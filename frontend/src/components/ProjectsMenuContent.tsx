import {
    FormatListBulletedRounded,
    SettingsRounded,
    BarChartRounded,
    AddRounded,
} from "@mui/icons-material";
import { Divider } from "@mui/material";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams} from "react-router";
import { useLocation } from 'react-router-dom';
import AddDashboardSheet from "./DialogAddDashboard";
import {SidenavLink} from "./navigation/SidenavLink";
import {SidenavLinkGroup} from "./navigation/SidenavLinkGroup";
import {
    useDeleteDashboard, useGetGetdashboardsProjectid
} from "../api/generated";


export default function MenuContent() {

    const navigate = useNavigate();
    const location = useLocation();
    const { projectid, dashboardUrlId } = useParams();

    useEffect(() => {
        if (!projectid) {
            navigate("/error");
        }
    }, [projectid, navigate]);

    if (!projectid) return null;

    const [open, setOpen] = useState(false);

    const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});

    const { data: dashboards, refetch: refetchDashboards } = useGetGetdashboardsProjectid(projectid);
    const { mutate: deleteDashboard, isPending: deleteLoading } = useDeleteDashboard({
        mutation: {
            onSuccess: async (_data, variables) => {
                const id = variables.dashboardUrlId;
                if (id === dashboardUrlId || dashboardUrlId === undefined) {
                    navigate(`/projects/${projectid}`);
                }
                refetchDashboards();
            }
        }
    });

    function handleDelete(dashboardUrlId: string | undefined) {
        if (!dashboardUrlId) return;
        deleteDashboard({
            dashboardUrlId: dashboardUrlId,
        });
    }

    useEffect(() => {
        if (dashboardUrlId) {
            const selectedRef = itemRefs.current[dashboardUrlId];
            if (selectedRef) {
                selectedRef.scrollIntoView(
                    { behavior: 'smooth', block: 'center' }
                );
            }
        }
    }, [dashboards]);

    return (
        <>
            <SidenavLinkGroup>

                <SidenavLink
                    label="Events"
                    selected={location.pathname === `/projects/${projectid}/events`}
                    icon={<FormatListBulletedRounded />}
                    onClick={() => {
                        navigate(`/projects/${projectid}/events`);
                    }}
                />

                {/*<SidenavLink*/}
                {/*    label="Wishlist"*/}
                {/*    selected={location.pathname === `/projects/${projectid}/wishlist`}*/}
                {/*    icon={<StarBorderRounded />}*/}
                {/*    onClick={() => {*/}
                {/*        onSelected();*/}
                {/*        navigate(`/projects/${projectid}/wishlist`);*/}
                {/*    }}*/}
                {/*/>*/}

                <SidenavLink
                    label="Settings"
                    selected={location.pathname === `/projects/${projectid}/settings`}
                    icon={<SettingsRounded />}
                    onClick={() => {
                        navigate(`/projects/${projectid}/settings`);
                    }}
                />

            </SidenavLinkGroup>

            <AddDashboardSheet
                open={open}
                onClose={() => setOpen(false)}
                onSuccess={() => refetchDashboards() }
            />

            <Divider sx={{ marginLeft: '12px', marginRight: '12px' }} />

            <SidenavLinkGroup>
                {dashboards && dashboards.length > 0 && dashboards.map((item) => {
                    return (

                        <SidenavLink
                            label={item.title ?? "Loading..."}
                            selected={item.id === dashboardUrlId}
                            icon={<BarChartRounded />}
                            onClick={() => {
                                navigate(`/projects/${projectid}/${item.urlId}`)
                            }}
                            deleteLoading={deleteLoading}
                            onDelete={() => handleDelete(item.urlId)}
                        />
                );
                })}

                <SidenavLink
                    label="Add Dashboard"
                    icon={<AddRounded />}
                    onClick={() => { setOpen(true); }}
                />
            </SidenavLinkGroup>
        </>
    );
}