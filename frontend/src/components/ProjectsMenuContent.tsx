import { FormatListBulletedRounded, SettingsRounded, BarChartRounded, DeleteRounded, AddRounded } from "@mui/icons-material";
import { Stack, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Divider, CircularProgress, IconButton, Box } from "@mui/material";
import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams} from "react-router";
import { useLocation } from 'react-router-dom';
import { Dashboard } from "../models/Dashboard";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import AddDashboardSheet from "./DialogAddDashboard";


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
    const [showDelete, setShowDelete] = useState<number[]>([]);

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
        <Stack sx={{ flexGrow: 1, p: 1, justifyContent: 'space-between' }}>
            <List dense>
                <ListItem key={"events"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton
                        selected={location.pathname === `/projects/${projectid}/events`}
                        onClick={() => {
                            onSelected();
                            navigate(`/projects/${projectid}/events`);
                        }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<FormatListBulletedRounded />}</ListItemIcon>
                        <ListItemText primary={"Events"} />
                    </ListItemButton>
                </ListItem>
               {/*  <ListItem key={"wishlist"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={location.pathname === `/projects/${projectid}/wishlist`}
                        onClick={() => {
                            onSelected();
                            navigate(`/projects/${projectid}/wishlist`);
                        }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<StarBorderRounded />}</ListItemIcon>
                        <ListItemText primary={"Wishlist"} />
                    </ListItemButton>
                </ListItem> */}
                <ListItem key={"settings"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton
                        selected={location.pathname === `/projects/${projectid}/settings`}
                        onClick={() => {
                            onSelected();
                            navigate(`/projects/${projectid}/settings`);
                        }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<SettingsRounded />}</ListItemIcon>
                        <ListItemText primary={"Settings"} />
                    </ListItemButton>
                </ListItem>
            </List>

            <AddDashboardSheet
                open={open}
                onClose={() => setOpen(false)}
                onSuccess={() => fetchDashboards()}
            />

            <div style={{ paddingLeft: 12, paddingRight: 12 }}>
                <Divider />
            </div>

            <List dense>
                {dashboards && dashboards.length > 0 && dashboards.map((item, index) => {
                    return (<ListItem
                        key={index}
                        disablePadding
                        ref={(el) => {
                            if (el) itemRefs.current[item.id] = el;
                        }}
                        sx={{ display: 'block' }}
                    >
                        <ListItemButton
                            selected={item.id === dashboardid}
                            onClick={() => {
                                onSelected();
                                navigate(`/projects/${projectid}/${item.id}?title=${item.name}`)
                            }}
                            sx={listItem}
                            onMouseEnter={() => {
                                setShowDelete(prev => {
                                    if (!prev.includes(index)) {
                                        return [...prev, index];
                                    }
                                    return prev;
                                });
                            }}
                            onMouseLeave={() => {
                                setShowDelete(prev => prev.filter(i => i !== index));
                            }}

                        >
                            <ListItemIcon>
                                <BarChartRounded />
                            </ListItemIcon>
                            <ListItemText primary={item.name} />
                            {showDelete.includes(index) && (
                                deleteLoading ?
                                    <CircularProgress size={20} sx={{ color: 'grey.500' }} />
                                    :
                                    <IconButton
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleDelete(item.id);
                                        }}
                                        sx={{ padding: 0.5 }}>
                                        <DeleteRounded fontSize='small' />
                                    </IconButton>)
                            }
                        </ListItemButton>
                    </ListItem>);
                })}
                <ListItem key={"add dashboard"} disablePadding sx={{ display: 'block' }}>
                    <ListItemButton selected={false}
                        onClick={() => { setOpen(true); }}
                        sx={listItem}
                    >
                        <ListItemIcon>{<AddRounded />}</ListItemIcon>
                        <ListItemText primary={"Add Dashboard"} />
                    </ListItemButton>
                </ListItem>
            </List>
            <Box sx={{ flexGrow: 1, minHeight: 0 }} />
        </Stack>
    );
}

const listItem = {
    my: 0.5,
    paddingY: 0.8,
    borderRadius: 2,
    '&.Mui-selected': {
        borderRadius: 2,
    },
    '& .MuiListItemIcon-root': {
        minWidth: 32,
        mr: 1,
    },
};