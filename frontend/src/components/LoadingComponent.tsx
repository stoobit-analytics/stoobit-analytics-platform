import {
  Dialog,
  DialogContent,
  Typography,
  Stack,
  Button,
  Box,
  CircularProgress
} from '@mui/material';
import { ReactNode } from 'react';

export default function LoadingComponent({
  open,
  children
}: {
  open: boolean;
  children: ReactNode;

}) {
  return (<>
    {open ? (
        <CircularProgress sx={{ height: 45 }} />
    ) : (
      children
    )}
  </>
  );
}