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
import { Dashboard } from "../models/Dashboard";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import AddDashboardSheet from "./DialogAddDashboard";
import {SidenavLink} from "./navigation/SidenavLink";
import {SidenavLinkGroup} from "./navigation/SidenavLinkGroup";


export default function MenuContent({
    onSelected
}: {
    onSelected: () => void
}) {
    const navigate = useNavigate();
    const location = useLocation();
    const { projectid, dashboardid } = useParams();

    const [open, setOpen] = useState(false);
    const [deleteLoading, setDeleteLoading] = useState(false);

    const [dashboards, setDashboards] = useState<Dashboard[]>([]);

    const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});

    function fetchDashboards() {
        authenticatedFetch(backendURL + `/getdashboards/${projectid}`)
            .then(response => {
                if (response.status === 401) {
                    throw new Error("unauthorized");
                }
                return response.json();
            })
            .then(data => {
                setDashboards(data);
            })
    }
    function handleDelete(id: string) {
        setDeleteLoading(true);
        authenticatedFetch(backendURL + `/deletedashboard?` + `dashboard_id=${id}`,
            {
                method: "DELETE"
            }
        )
            .then(response => {
                if (response.status === 401) {
                    navigate(`/signin`);
                    throw new Error("unauthorized");
                }

                if (id === dashboardid || dashboardid === undefined) {
                    navigate(`/projects/${projectid}`);
                } else {
                    navigate(`/projects/${projectid}/${dashboardid}`);
                }

                fetchDashboards();
                setDeleteLoading(false);
            });
    }

    useEffect(() => {
        fetchDashboards();
    }, [projectid]);

    useEffect(() => {
        if (dashboardid) {
            const selectedRef = itemRefs.current[dashboardid];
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
                        onSelected();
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
                        onSelected();
                        navigate(`/projects/${projectid}/settings`);
                    }}
                />

            </SidenavLinkGroup>

            <AddDashboardSheet
                open={open}
                onClose={() => setOpen(false)}
                onSuccess={() => fetchDashboards()}
            />

            <Divider sx={{ marginLeft: '12px', marginRight: '12px' }} />

            <SidenavLinkGroup>
                {dashboards && dashboards.length > 0 && dashboards.map((item) => {
                    return (

                        <SidenavLink
                            label={item.name}
                            selected={item.id === dashboardid}
                            icon={<BarChartRounded />}
                            onClick={() => {
                                onSelected();
                                navigate(`/projects/${projectid}/${item.id}?title=${item.name}`)
                            }}
                            deleteLoading={deleteLoading}
                            onDelete={() => handleDelete(item.id)}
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