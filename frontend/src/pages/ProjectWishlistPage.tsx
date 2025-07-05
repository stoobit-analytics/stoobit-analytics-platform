import React, { useEffect, useState } from "react";
import NavigationBar from "../components/NavigationBar";

import { Badge, Collapse, List, ListItem, ListItemIcon, ListItemText, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from "@mui/material";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import { useNavigate, useParams } from "react-router";
import { Wish } from "../models/Wish";
import ThumbUpAltRoundedIcon from '@mui/icons-material/ThumbUpAltRounded';
import { formatDate } from "../utils/dateformatter";
import { time } from "framer-motion";
import PropsGrid from "../components/PropsGrid";
const ProjectWishlistPage: React.FC = () => {
  const { projectid } = useParams();
  let navigate = useNavigate();
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [expandedIdx, setExpandedIdx] = useState(-1);

  const handleRowClick = (rowIndex: number) => {
    setExpandedIdx(expandedIdx === rowIndex ? -1 : rowIndex);
  };
  useEffect(() => {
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
      setWishes(data);

    })
  }, [])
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
                  <TableCell align="center">Upvotes</TableCell>
                  <TableCell>Status</TableCell>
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
                      <TableCell align="center">
                        <Badge
                          badgeContent={formatNumberShort(wish.upvotes)}
                          color="secondary"
                          max={9223372036854775807}
                        >
                          <ThumbUpAltRoundedIcon />
                        </Badge>
                      </TableCell>
                      
                    </TableRow>
                    <TableRow>
                      <TableCell colSpan={6} sx={{ padding: 0, }}>
                        <Collapse in={expandedIdx === idx} timeout="auto" unmountOnExit>
                          <TableCell>
                            <PropsGrid data={{description: wish.description}}/>
                          </TableCell>
                        </Collapse>
                      </TableCell>
                    </TableRow>
                    </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </List>
      </Stack>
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
