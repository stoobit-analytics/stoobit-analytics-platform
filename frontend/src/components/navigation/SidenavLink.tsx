import { DeleteRounded } from "@mui/icons-material";
import { CircularProgress, IconButton, ListItem, ListItemButton, ListItemIcon, ListItemText } from "@mui/material";
import { ReactNode } from 'react';

type SidenavLinkProps = {
    label: string;
    selected?: boolean;
    icon: ReactNode;
    onClick?: () => void;
    deleteLoading?: boolean;
    onDelete?: () => void;
};

export function SidenavLink({ label, selected, icon, onClick, deleteLoading, onDelete }: SidenavLinkProps) {
    return (
        <ListItem disablePadding sx={{ display: 'block' }}>
            <ListItemButton selected={selected} onClick={onClick} sx={listItem}>
                <ListItemIcon>{icon}</ListItemIcon>
                <ListItemText primary={label} />

                {onDelete && (
                    deleteLoading ?
                        <CircularProgress size={20} sx={{ color: 'grey.800' }} />
                        :
                        <IconButton
                            onClick={(e) => {
                                e.preventDefault();
                                onDelete();
                            }}
                            sx={{ padding: 0.5, ml: 1 }}
                        >
                            <DeleteRounded fontSize='small' sx={{ color: 'grey.800' }} />
                        </IconButton>
                )}
            </ListItemButton>
        </ListItem>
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
