import MuiAvatar from '@mui/material/Avatar';
import MuiListItemAvatar from '@mui/material/ListItemAvatar';
import MenuItem from '@mui/material/MenuItem';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Select, { SelectChangeEvent, selectClasses } from '@mui/material/Select';
import { styled } from '@mui/material/styles';
import { BarChartRounded, PieChartRounded, TimelineRounded } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router';
import { useState } from 'react';

const Avatar = styled(MuiAvatar)(({ theme }) => ({
    width: 28,
    height: 28,
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.secondary,
    border: `1px solid ${theme.palette.divider}`,
}));

const ListItemAvatar = styled(MuiListItemAvatar)({
    minWidth: 0,
    marginRight: 12,
});

type AddWidgetTypePickerProps = {
  onChange: (value: string) => void;
  selection: string;
};

export default function AddWidgetTypePicker({ onChange, selection }: AddWidgetTypePickerProps) {
    return (
        <Select
            labelId="project-select"
            id="project-select"
            value={selection}
            onChange={ (event) => { onChange(event.target.value) }}
            displayEmpty
            inputProps={{ 'aria-label': 'Select Project' }}
            fullWidth
            MenuProps={{
                PaperProps: {
                    sx: {
                        borderRadius: 2,
                        mt: 0.5,
                        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                    },
                },
            }}
            sx={{
                maxHeight: 56,
                width: 260,
                borderRadius: 2.4,
                '&.MuiList-root': {
                    p: '8px',
                },
                [`& .${selectClasses.select}`]: {
                    display: 'flex',
                    alignItems: 'center',
                    gap: '2px',
                    pl: 1,
                },
            }}
        >
            <ListSubheader sx={{ pt: 0 }}>Types</ListSubheader>

            <MenuItem key="line" value="line">
                <ListItemAvatar>
                    <Avatar alt={"Line Chart"}>
                        <TimelineRounded sx={{ fontSize: '1rem' }} />
                    </Avatar>
                </ListItemAvatar>
                <ListItemText primary={"Line Chart"} />
            </MenuItem>

            <MenuItem key="bar" value="bar">
                <ListItemAvatar>
                    <Avatar alt={"Bar Chart"}>
                        <BarChartRounded sx={{ fontSize: '1rem' }} />
                    </Avatar>
                </ListItemAvatar>
                <ListItemText primary={"Bar Chart"} />
            </MenuItem>

            <MenuItem key="pie" value="pie">
                <ListItemAvatar>
                    <Avatar alt={"Pie Chart"}>
                        <PieChartRounded sx={{ fontSize: '1rem' }} />
                    </Avatar>
                </ListItemAvatar>
                <ListItemText primary={"Pie Chart"} />
            </MenuItem>

        </Select>
    );
}
