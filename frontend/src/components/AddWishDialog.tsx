import { Box, Button, CircularProgress, Dialog, MenuItem, Select, Stack } from "@mui/material";
import { useState } from "react";
import { useNavigate, useParams } from "react-router";
import SATextField from "./TextField";
import { DateField, DatePicker } from "@mui/x-date-pickers";
import dayjs from "dayjs";


export default function AddWishDialog({ width = 500, open, onClose, onSuccess }: {
    width?: number | string;
    open: boolean;
    onClose: () => void;
    onSuccess: () => void;
}) {

    const navigate = useNavigate();

    const [error, setError] = useState(false);
    const [loading, setLoading] = useState(false);
    const [title, setTitle] = useState("");
    const { projectid } = useParams();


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

                <SATextField />
                <Select>
                    <MenuItem id="open">Open</MenuItem>
                    <MenuItem id="finished">Finished</MenuItem>
                    <MenuItem id="inprogress">In progress</MenuItem>
                    <MenuItem id="refused">Refused</MenuItem>
                </Select>
                <Stack direction="row" alignItems="center" paddingTop="15px" height="45px">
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
                                                variant="contained"
                                                disableElevation
                                                disabled={!title}
                                                type="submit"
                                                sx={{
                                                    height: 45,
                                                    width: 130,
                                                    borderRadius: 2.4,
                                                }}
                                            >
                                                Create
                                            </Button>
                                        )}
                                    </Stack>
            </Dialog>
        </>
    )
}