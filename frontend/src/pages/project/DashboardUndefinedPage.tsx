import { Box, Stack, Typography } from "@mui/material";
import { useEffect } from "react";
import { useNavigate, useParams } from "react-router";
import {useGetProjectDataId} from "../../api/generated";
import LoadingOverlay from "../../components/LoadingOverlay";

const DashboardUndefinedPage: React.FC = () => {
  const navigate = useNavigate();

  const { projectid } = useParams();

  useEffect(() => {
    if (!projectid) {
      navigate("/error");
    }
  }, [projectid, navigate]);

  if (!projectid) return null

  const { data: project, isLoading } = useGetProjectDataId(projectid);

  return (
    <>
      {isLoading && <LoadingOverlay/>}
      <Stack
        spacing={2}
        sx={{
          alignItems: 'center',
          mx: 3,
          pb: 5,
          mt: { xs: 8, md: 0 },
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            transform: 'translateY(-50%)',
            textAlign: 'center',
          }}
        >
          <Box textAlign="center">
            <Typography variant="h4">Welcome to {project?.name}</Typography>
            <Typography color="textSecondary">
              Pick a dashboard or create a new one.
            </Typography>
          </Box>
        </Box >
      </Stack >
    </>
  );
}

export default DashboardUndefinedPage;