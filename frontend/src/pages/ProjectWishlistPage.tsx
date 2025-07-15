import React, { useEffect, useState } from "react";
import NavigationBar from "../components/NavigationBar";
import EditRoundedIcon from '@mui/icons-material/EditRounded';
import { Badge, Box, Collapse, IconButton, List, ListItem, ListItemIcon, ListItemText, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { useNavigate, useParams } from "react-router";
import { Wish } from "../models/Wish";
import ThumbUpAltRoundedIcon from '@mui/icons-material/ThumbUpAltRounded';
import { formatDate } from "../utils/dateformatter";
import { time } from "framer-motion";
import PropsGrid from "../components/PropsGrid";
import { AddRounded, EditLocationAltRounded } from "@mui/icons-material";
import { Global } from "@emotion/react";
import AddWishDialog from "../components/AddWishDialog";
const ProjectWishlistPage: React.FC = () => {
  const { projectid } = useParams();
  let navigate = useNavigate();
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [expandedIdx, setExpandedIdx] = useState(-1);
  const [dialog, setDialog] = useState(false);
  const [currentWish, setCurrentWish] = useState<Wish | null>(null); // For editing existing wishes, if needed        ]



  const handleRowClick = (rowIndex: number) => {
    setExpandedIdx(expandedIdx === rowIndex ? -1 : rowIndex);
  };
  useEffect(() => {
    updateWishes();
  }, [])
  function updateWishes() {
authenticatedFetch(
      backendURL + "/allwishes/" + projectid,
      { method: "POST" }
    ).then(response => {
      if (!response.ok) {
        if (response.status === 401) {
          navigate("/signin");
        }

        throw new Error(`HTTP Error. Status: ${response.status}`);
      }
      console.log(response);
      return response.json();
    }).then(data => {
      if(data != null)
      setWishes(data);

    })  }

  return (
    <div>
      <NavigationBar />
      <Stack
        direction="column"
        alignItems="center"
        justifyContent="center"
        spacing={3}
        sx={{ paddingTop: 15 }}
      >
        <List>
          <TableContainer sx={{ width: "90vw" }}>
            <Table sx={{ width: '100%' }}>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Datum</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Upvotes</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {wishes.map((wish: Wish, idx: number) => (
                  <React.Fragment>
                    <TableRow key={wish.id} onClick={() => handleRowClick(idx)} hover>
                      <TableCell>
                        {wish.name}
                      </TableCell>
                      <TableCell>
                        {formatDate(wish.time)}
                      </TableCell>
                      <TableCell>
                        {wish.status}
                      </TableCell>
                      <TableCell>
                        <Badge
                          badgeContent={formatNumberShort(wish.upvotes)}
                          color="secondary"
                          max={9223372036854775807}
                        >
                          <ThumbUpAltRoundedIcon />
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <IconButton
                          onClick={(e) => {
                            e.stopPropagation();
                            setDialog(true);
                            setCurrentWish(wish); // Set the current wish for editing
                          }}
                          color="primary">

                          <EditRoundedIcon />
                        </IconButton>
                      </TableCell>

                    </TableRow>
                    <Collapse in={expandedIdx === idx} timeout="auto" unmountOnExit>

                      <TableRow>
                        <TableCell>
                            <PropsGrid data={{ description: wish.description }} />
                        </TableCell>
                      </TableRow>
                    </Collapse>
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </List>
      </Stack>

      {dialog && <AddWishDialog currentWish={currentWish} onClose={() => { 
        setDialog(false);
        setCurrentWish(null); // Reset current wish when dialog closes
       }} open={dialog} onSuccess={() => {
        setCurrentWish(null); // Reset current wish after success
        updateWishes(); // Refresh the wish list
      }} />}
      <Box
        sx={{
          p: 3,
          gap: 3,
          position: 'fixed',
          bottom: 32,
          right: 56,
          background: 'primary.main',
          borderRadius: '50%',
          width: 56,
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          bgcolor: 'white',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          transition: 'transform 0.2s ease, background-color 0.2s ease',
          '&:hover': {
            transform: 'scale(1.1)',
            background: 'primary.dark',
          }
        }}
        onClick={() => setDialog(true)}
      >
        <AddRounded style={{ scale: 1.1, fontSize: 28 }} />
      </Box>
    </div>
  );
};

export default ProjectWishlistPage;

function formatNumberShort(num: number): string {
  if (num >= 1_000_000_000) {
    return (num / 1_000_000_000).toFixed(1).replace(/\.0$/, '') + 'B';
  }
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  }
  return num.toString();
};
