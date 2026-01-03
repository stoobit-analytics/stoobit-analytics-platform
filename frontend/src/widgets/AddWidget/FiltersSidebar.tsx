import { styled } from '@mui/material/styles';
import MuiDrawer, { drawerClasses } from '@mui/material/Drawer';
import { Tag } from '../../models/Widget';
import { Box, Button, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { Filters } from '../../pages/project/ProjectEventsPage';
import { SACheckbox } from '../../components/SACheckbox';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AddWidgetCustomTimeRangeSheet from './AddWidgetCustomTimeRangeSheet';
import { Dayjs } from 'dayjs';
import AddRounded from '@mui/icons-material/AddRounded';
import AddFilterSidebar from './AddFilterSidebar';


type FiltersSidebarProps = {
    filters: Filters;
    defaultFilter?: Tag;
    setFilters: React.Dispatch<React.SetStateAction<Filters>>;
    onSubmit: (filters: Filters) => void;
};

export default function FiltersSidebar(
    { filters, setFilters, defaultFilter, onSubmit }: FiltersSidebarProps
) {


    const [showRangeDialog, setShowRangeDialog] = useState(false);
    const [addFilter, setAddFilter] = useState(false);
    const [selectedFilter, setSelectedFilter] = useState<Tag | undefined>();


    return (
        <div>
            <Drawer
                variant="permanent"
                anchor="left"
                sx={{
                    display: { xs: 'none', md: 'block' },
                    [`& .${drawerClasses.paper}`]: {
                        pt: '64px', // Wegen der NewNavigationBar
                        backgroundColor: 'background.paper',
                    },

                }}

            >
                <Stack direction="column" spacing={2} sx={{ px: 2, pb: 3 }}>

                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Typography
                            variant="h5"
                            component="h1"
                            fontWeight={700}
                            sx={{ p: 1.5, pt: 3 }}
                        >
                            Filter
                        </Typography>

                    </Box>
                    <Stack direction="row" alignItems="center" sx={{ pt: 2, pb: 0 }}>
                        <Typography fontWeight="bold" color="text.secondary">
                            Filters
                        </Typography>
                        <Box flexGrow={1} />
                        <Button
                            disableRipple
                            style={{ backgroundColor: 'transparent' }}
                            onClick={() => {
                                setAddFilter(true)
                            }}
                            sx={{
                                minWidth: 0,
                                padding: 0,
                                display: 'inline-flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                            }}
                        >
                            <AddRounded sx={{ color: "text.secondary", ":hover": { color: "text.primary" } }} />
                        </Button>
                    </Stack>
                    {
                        filters.filters.map((filter) => (
                            <Box
                                onClick={() => {
                                    setSelectedFilter(filter);
                                    setAddFilter(true);
                                }}
                                sx={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    border: '1px solid #C4C4C4',
                                    borderRadius: 2.4,
                                    padding: '3.5px 5px',
                                    minHeight: '56px',
                                    cursor: 'pointer',
                                }}
                            >
                                <Typography sx={{
                                    marginLeft: 1,
                                    fontFamily: 'monospace'
                                }}>
                                    {filter.key === "name" ? "Event" : filter.key.replace(/^(custom|default)/, "")}
                                </Typography>
                                <Box flexGrow={1} />
                                <Typography sx={{
                                    marginRight: 1,
                                    color: "text.secondary"
                                }}>
                                    {filter.values.length}
                                </Typography>
                            </Box>
                        ))
                    }
                    <AddFilterSidebar
                        open={addFilter}
                        onClose={() => {
                            setSelectedFilter(undefined);
                            setAddFilter(false);
                        }}
                        filters={filters}
                        setFilters={setFilters}
                        defaultFilter={selectedFilter}
                    />
                    <Box
                        mt={15}
                        sx={{
                            display: 'flex',
                            alignItems: 'center',
                            border: '1px solid #C4C4C4',
                            borderRadius: 2.4,
                            padding: '3.5px 5px',
                            minHeight: '56px',
                        }}
                    >
                        <Typography sx={{ marginLeft: 1 }}>Unique Users</Typography>
                        <Box flexGrow={1} />
                        <SACheckbox
                            checked={filters.unique_users}
                            onChange={(e) => { setFilters({ ...filters, unique_users: e.target.checked }) }}
                        />
                    </Box>

                    <Button
                        variant="outlined"
                        startIcon={<CalendarTodayIcon sx={{
                            color: "primary.main"
                        }} />}
                        sx={{
                            borderRadius: 2.4,
                            textTransform: 'none',
                        }}
                        onClick={() => setShowRangeDialog(true)}
                    >
                        {filters.start_time} - {filters.end_time}
                    </Button>

                    <AddWidgetCustomTimeRangeSheet onClose={() => setShowRangeDialog(false)} open={showRangeDialog} onSubmit={(from: Dayjs, to: Dayjs) => {
                        from = from.startOf('day');
                        to = to.endOf('day');
                        setFilters({ ...filters, start_time: from.toISOString(), end_time: to.toISOString() });
                    }} />
                    <Box flexGrow={1}></Box>
                    <Stack direction="row" alignItems="center" paddingTop="27px" height="45px">
                        <Button
                            variant="outlined"
                            color={defaultFilter ? "error" : "primary"}
                            disableElevation
                            onClick={() => {
                                onSubmit({ unique_users: false, start_time: '', end_time: '', filters: [] });
                            }}
                            sx={{
                                height: 45,
                                borderRadius: 2.4,
                            }}
                        >
                            Reset
                        </Button>

                        <Box flexGrow={1} />

                        <Button
                            variant={defaultFilter ? "outlined" : "contained"}
                            disableElevation
                            type="submit"
                            sx={{
                                height: 45,
                                width: 130,
                                borderRadius: 2.4,
                            }}
                            onClick={() => { onSubmit(filters) }}
                        >
                            OK
                        </Button>
                    </Stack>
                </Stack>
            </Drawer >
        </div>
    );
}

const drawerWidth = 330;
const Drawer = styled(MuiDrawer)({
    width: drawerWidth,
    flexShrink: 0,
    boxSizing: 'border-box',
    mt: 10,
    [`& .${drawerClasses.paper}`]: {
        width: drawerWidth,
        boxSizing: 'border-box',
    },
});