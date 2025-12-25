import {List, Stack } from "@mui/material";
import { ReactNode } from "react";

export function SidenavLinkGroup({children}: {children: ReactNode}) {
    return (
        <Stack sx={{ p: 1, justifyContent: 'space-between' }}>
            <List dense>
                {children}
            </List>
        </Stack>
    );
}