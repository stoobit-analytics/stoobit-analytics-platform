import {
    Accordion,
    AccordionSummary,
    AccordionDetails,
    Button,
    Stack,
    Typography,
    Box
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import {DashboardSectionDto} from "../../api/generated";
import {WidgetContainer} from "../../widgets/WidgetContainer";
import * as React from "react";
import {Grid} from "@mui/system";
import {SAButton} from "../buttons/SAButton";

type DashboardSectionProps = {
    section: DashboardSectionDto,
    onNewWidget?: () => void
};

export function DashboardSection({section, onNewWidget}: DashboardSectionProps) {

    const hasWidgets = (section.widgets?.length ?? 0) > 0;

    return (
        <Accordion
            defaultExpanded
            elevation={0}
        >
            <AccordionSummary expandIcon={<ExpandMoreIcon/>}>
                <Stack
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                    width="100%"
                >
                    <Typography fontWeight={600}>
                        {section.sectionTitle}
                    </Typography>

                    <SAButton
                        component="div"
                        size="small"
                        variant="contained"
                        startIcon={<AddRoundedIcon/>}
                        onClick={(e) => {
                            e.stopPropagation();
                            if (onNewWidget) {
                                onNewWidget();
                            }
                            // handleOpen(section.sectionId, 0); // bewusst offen gelassen
                        }}
                        sx={{
                            mr: 2,
                        }}
                    >
                        Add Widget
                    </SAButton>
                </Stack>
            </AccordionSummary>

            <AccordionDetails>
                {hasWidgets ? (
                    <Grid container spacing={1.7}>
                        {section.widgets!.map((widget, columnIndex) => (
                            <WidgetContainer
                                key={columnIndex}
                                widget={widget}
                                onDelete={() => {
                                    // todo
                                }}
                                onEdit={() => {
                                    // todo
                                }}
                            />
                        ))}
                    </Grid>
                ) : (
                    <Box
                        height={370}
                        display="flex"
                        alignItems="center"
                        justifyContent="center"
                        border="1px dashed rgba(0,0,0,0.2)"
                        borderRadius={2}
                        sx={{
                            backgroundColor: 'background.paper',
                        }}
                    >
                        <Stack spacing={1} alignItems="center">
                            <Typography color="text.secondary">
                                This section does not contain any widgets.
                            </Typography>
                            <SAButton
                                component="div"
                                variant="outlined"
                                startIcon={<AddRoundedIcon/>}
                                onClick={() => {
                                    if (onNewWidget) {
                                        onNewWidget();
                                    }
                                }}
                            >
                                Add Widget
                            </SAButton>
                        </Stack>
                    </Box>
                )}
            </AccordionDetails>
        </Accordion>
    );
}
