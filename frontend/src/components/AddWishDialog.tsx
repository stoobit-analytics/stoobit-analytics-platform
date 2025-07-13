import { Box, Button, CircularProgress, Dialog, dividerClasses, FormControl, InputLabel, listClasses, MenuItem, paperClasses, Select, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import SATextField from "./TextField";
import { DateField, DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import dayjs, { Dayjs } from 'dayjs';
import { CalendarTodayRounded } from "@mui/icons-material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { Wish } from "../models/Wish";

export default function AddWishDialog({ width = 500, open, onClose, onSuccess }: {
    width?: number | string;
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}) {

    const navigate = useNavigate();

    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [loadingCreate, setLoadingCreate] = useState(false);
    const [title, setTitle] = useState("");
    const { projectid } = useParams();

        const [dateValue, setDateValue] = useState<Dayjs | null>(dayjs());
        const [name, setName] = useState("");
        const [description, setDescription] = useState("");
        const [status, setStatus] = useState("");

        const handleCreate = () => {
            setLoadingCreate(true);
            var wish: Wish = {
                name: name,
                status: status,
                time: dateValue!!.toISOString(),
                project_id: projectid,
                upvotes: 0,
                description: description,
                id: "",
            };
authenticatedFetch(
    backendURL + "/newwish",
    {
        method: "POST",
        body: JSON.stringify(wish)
    }
).then((res) => {
    if(!res.ok) {
setError(true);
    } else {
        onSuccess()
        onClose()
    }
    setLoadingCreate(false);

})
        };
    


    return (
        <>
            <Dialog
                open={open}
                onClose={onClose}
                sx={{
                    '& .MuiPaper-root': {
                        borderRadius: 3,
                        padding: 1,
                        paddingTop: 0,
                        width,
                        maxWidth: '90vw',
                        textAlign: 'center',
                        boxShadow: 0,
                    },
                }}
            >

                <form onSubmit={handleCreate}>
                    <Stack padding={3} gap={1}>
                    <Typography typography={'h5'}>New Wish</Typography>
                    <hr color="black"></hr>
                    <SATextField id="nametext" label={"Name"} value={name} onChange={(n) => setName(n.target.value)}/>
                    <SATextField id="descriptiontext" label={"Description"} value={description} onChange={(n) => setDescription(n.target.value)}/>
                
                
                <FormControl fullWidth>
                    <InputLabel id="status-select-label">Status</InputLabel>
                <Select label="Status" labelId="status-select-label" onChange={(v) => setStatus(v.target.value as string)} value={status} displayEmpty>
                    <MenuItem value="open">Open</MenuItem>
                    <MenuItem value="finished">Finished</MenuItem>
                    <MenuItem value="inprogress">In progress</MenuItem>
                    <MenuItem value="refused">Refused</MenuItem>
                </Select>
                </FormControl>


                    <LocalizationProvider dateAdapter={AdapterDayjs}>
<DatePicker label="Date"
                                value={dateValue}
                                onChange={(v) => setDateValue(v)}
                                slots={{
                                    openPickerIcon: CalendarTodayRounded,
                                }}
                                slotProps={{
                                    textField: {
                                        InputProps: {
                                            sx: { borderRadius: 2.4 },
                                        },
                                    },
                                      popper: {
                                        sx: {
                                            [`& .${listClasses.root}`]: {
                                                padding: '4px',
                                            },
                                            [`& .${paperClasses.root}`]: {
                                                padding: 0,
                                            },
                                            [`& .${dividerClasses.root}`]: {
                                                margin: '4px -4px',
                                            },
                                            '& .MuiPaper-root': {
                                                boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)',
                                                borderRadius: 2,
                                                mt: 0.5,
                                            },
                                        },
                                    },
                                }}
                            />
                            </LocalizationProvider>
                </Stack>
                                            <Stack padding={3} direction="row" alignItems="center" paddingTop="15px" height="45px">
                                        <Button
                                            disabled={loading}
                                            variant="outlined"
                                            disableElevation
                                            onClick={() => {
                                                onClose();
                                                setLoading(false);
                                                setError(false);
                                                setTitle("");
                                            }}
                                            sx={{
                                                height: 45,
                                                borderRadius: 2.4,
                                            }}
                                        >
                                            Cancel
                                            
                                        </Button>
                
                                        <Box flexGrow={1} />
                
                                        {loading ? (
                                            <div style={{ width: 130 }}>
                                                <CircularProgress sx={{ height: 45 }} />
                                            </div>
                                        ) : (
                                            <Button
                                                variant={loading ? 'contained' : 'outlined'}
                                                disableElevation
                                                disabled={!(name.length > 0 && dateValue != null && status.length > 0)}
                                                type="submit"
                                                color={error ? 'error' : 'primary'}
                                                onClick={handleCreate}
                                                sx={{
                                                    height: 45,
                                                    width: 130,
                                                    borderRadius: 2.4,
                                                }}
                                            >
                                                {loadingCreate && <CircularProgress />}
                                            {!loadingCreate && "Create"}
                                            </Button>
                                        )}
                                    </Stack>
                </form>
            </Dialog>
        </>
    )
}