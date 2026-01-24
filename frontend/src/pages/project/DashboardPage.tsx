import * as React from 'react';

import { useNavigate, useParams } from "react-router";
import { useEffect, useState } from 'react';
import LoadingOverlay from '../../components/LoadingOverlay';
import NoWidgetsPlaceholder from '../../components/NoWidgetsPlaceholder';
import AddWidgetModal from '../../widgets/AddWidget/AddWidgetModal';
import {Heading} from "../../components/text/Heading";
import {
    DashboardSectionDto,
    getGetDashboardsIdWidgetsQueryKey, useAddDashboardSectionWidget, useGetDashboardsDashboardUrlId,
    WidgetDto
} from "../../api/generated";
import {useQueryClient} from "@tanstack/react-query";
import {DashboardSection} from "../../components/dashboard/DashboardSection";
import {SAButton} from "../../components/buttons/SAButton";
import AddDashboardSectionSheet from "../../components/DialogAddDashboardSection";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";

export const widgetHeight = 370;
export const DashboardPage: React.FC = () => {
    const navigate = useNavigate();
    const { dashboardUrlId } = useParams();

    useEffect(() => {
        if (!dashboardUrlId) {
            navigate("/error");
        }
    }, [dashboardUrlId, navigate]);

    if (!dashboardUrlId) return null;

    const [selectedWidget, setSelectedWidget] = useState<WidgetDto | undefined>(undefined);
    const [selectedSection, setSelectedSection] = useState<DashboardSectionDto | undefined>(undefined);

    const [openAddModal, setOpenAddModal] = useState(false);
    const [addDashboardSectionSheetOpen, setAddDashboardSectionSheetOpen] = useState(false);
    const queryClient = useQueryClient();


    // function deleteWidget(rowIndex: number, columnIndex: number) {
    //     if (!widgets) return;
    //     const newWidgets = [...widgets];
    //     const row = [...newWidgets[rowIndex]];
    //
    //     row.splice(columnIndex, 1);
    //
    //     if (row.length === 0) {
    //         newWidgets.splice(rowIndex, 1);
    //     } else {
    //         newWidgets[rowIndex] = row;
    //     }
    //
    //     newWidget({
    //         id: dashboardUrlId ?? "",
    //         data: newWidgets,
    //     });
    //
    //     return newWidgets;
    // }

    const { data: dashboard, isLoading: loadingDashboard } = useGetDashboardsDashboardUrlId(dashboardUrlId);
    // const { data: widgets, isLoading: loadingWidgets } = useGetDashboardsIdWidgets("dashboardid"); // TODO dashboards haben url-ids
    const { mutate: newWidget } = useAddDashboardSectionWidget({
        mutation: {
            onSuccess: () => {
                queryClient.removeQueries({queryKey: getGetDashboardsIdWidgetsQueryKey("dashboardid")}) // TODO dashboards haben url-ids
            }
        }
    });

    const handleOpen = (section: DashboardSectionDto) => {
        setOpenAddModal(true);
        setSelectedSection(section);
    };

    useEffect(() => {
        const handlePopState = () => {
            setOpenAddModal(false);
        };

        window.addEventListener('popstate', handlePopState);
        return () => {
            window.removeEventListener('popstate', handlePopState);
        };
    }, []);

    return <>
        {loadingDashboard && <LoadingOverlay showSidebar={true} />}

        <Heading title={dashboard?.title ?? ""} subtitle={dashboard?.subtitle}>
            <SAButton
                variant="contained"
                color="success"
                startIcon={<AddRoundedIcon/>}
                onClick={() => {
                    setAddDashboardSectionSheetOpen(true);
                }}
            >
                Add Section
            </SAButton>
            <SAButton
                variant="contained"
                color="warning"
                startIcon={<EditRoundedIcon />}
                onClick={() => {
                    // setAddDashboardSectionSheetOpen(true); todo edit dashboard
                }}
            >
                Edit
            </SAButton>
        </Heading>

        {dashboard?.sections?.length === 0 ? <NoWidgetsPlaceholder onClick={
            () => null
        } /> :

                dashboard?.sections?.map((section, sectionIndex) => {
                    return <DashboardSection
                        section={section}
                        onNewWidget={() => handleOpen(section)}
                    />;
                })

        }

        <AddWidgetModal
            open={openAddModal}
            dashboardSectionId={selectedSection?.sectionId ?? ""}
            widgets={/* dashboard.sections ?? */[]} // todo
            selectedWidget={selectedWidget}
            onClose={() => {
                setSelectedWidget(undefined);
                setOpenAddModal(false);
            }}
        />

        <AddDashboardSectionSheet
            open={addDashboardSectionSheetOpen}
            dashboardUrlId={dashboardUrlId}
            onClose={() => {
                setAddDashboardSectionSheetOpen(false);
            }}
            onSuccess={() => {
                setAddDashboardSectionSheetOpen(false);
            }}
        />
    </>;
}