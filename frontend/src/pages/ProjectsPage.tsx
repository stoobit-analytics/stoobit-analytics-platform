import { Grid, Typography, Paper, styled, Container, Box, Stack, Icon } from "@mui/material";
import { Global } from '@emotion/react';
import { NavLink, useParams, useNavigate } from "react-router";
import React, { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import DialogCreateProject from "../components/DialogCreateProject";
import AppleIcon from "@mui/icons-material/Apple";
import AndroidIcon from "@mui/icons-material/Android";
import WebIcon from "@mui/icons-material/Web";
import NavigationBar from "../components/NavigationBar";

const Item = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  textAlign: 'center',
  color: theme.palette.text.primary,
  borderRadius: '16px',
  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05), 0 1px 8px rgba(0, 0, 0, 0.06)',
  height: '100%',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.08), 0 2px 12px rgba(0, 0, 0, 0.08)',
  }
}));

const LogoWrapper = styled(Box)(({ theme }) => ({
  position: "absolute",
  top: 16,
  left: 16,
  display: "flex",
  alignItems: "center",
  padding: theme.spacing(3),
  zIndex: 10,
  '& img': {
    transition: 'transform 0.2s ease',
    cursor: 'pointer',
    '&:hover': {
      transform: 'scale(1.1)',
    }
  }
}));



const ProjectImage = styled('img')({
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  borderRadius: '12px',
  transition: 'transform 0.5s ease',
  '&:hover': {
    transform: 'scale(1.05)',
  }
});

interface Project {
  id: string;
  user: string;
  image: string;
  platforms: string[];
  created_at: string;
  name: string;
  apikey: string;
};

const ProjectsPage: React.FC = () => {
  const { projectid } = useParams();
  const navigate = useNavigate();
  const [dialog, setDialog] = useState(false);
  const [creating, setCreating] = useState(false);
  const [err, setErr] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    authenticatedFetch(backendURL + "/projects", {
      method: "GET"
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP Error. Status: ${response.status}`);
        }
        console.log(response);
        return response.json();
      })
      .then(data => {
        console.log(data);
        if (data != null) {
          setProjects(data);
        }
      })
  }, [creating]);

  function handleCreateProjectSubmit(enteredname: string, platforms: string[], file: File): void {
    setCreating(true);
    authenticatedFetch(backendURL + "/newproject", {
      method: "POST",
      body: JSON.stringify({
        name: enteredname,
        platforms: platforms,
        image: ""
      })
    })
      .then(async (response) => {
        setCreating(false);

        if (response.status === 401) {
          navigate("/signin");
          throw new Error("Unauthorized");
        }

        if (!response.ok) {
          setErr(true);
          throw new Error("Failed to create project");
        }

        const data = await response.json();
        setDialog(false);
        uploadImage(data.id, file);
      })
  }

  function uploadImage(id: String, file: File) {
    const formData = new FormData();
    formData.append("image", file);

    authenticatedFetch(backendURL + `/projects/${id}/setimage`, {
      method: "POST",
      body: formData,
    })
      .then((response) => {
        console.log(response);
      })
  }

  return (
    <Box sx={{ height: "80vh", display: "flex", flexDirection: "column", p: 3 }}>
      <NavigationBar />

      <Container maxWidth="lg" sx={{ pt: 4, paddingTop: 13, paddingBottom: 3 }} >
        {projectid && (
          <Typography
            variant="h5"
            sx={{
              mb: 4,
              fontWeight: 600,
              textAlign: 'center'
            }}
          >
            ID: {projectid}
          </Typography>
        )}

        <Box sx={{ py: 2 }}>
          <Grid
            container
            spacing={{ xs: 3, md: 4 }}
            columns={{ xs: 4, sm: 8, md: 12 }}
            justifyContent={"center"}
            sx={{ animationDuration: '1s' }}
          >
            {projects.map((project, index) => (
              <Grid
                key={index}
                sx={{
                  transition: 'opacity 0.3s ease',
                  animation: `fadeIn 0.5s ease ${index * 0.1}s forwards`,
                  opacity: 0,
                  xs: 4,
                  sm: 4,
                  md: 4,
                }}
              >
                <Item onClick={() => navigate(`/projects/${project.id}`)} sx={{ cursor: 'pointer' }}>
                  <Box
                    sx={{
                      width: '100%',
                      height: '200px',
                      overflow: 'hidden',
                      borderRadius: '12px',
                      mb: 2
                    }}
                  >
                    <ProjectImage
                      src="/Mock_App.PNG"
                      alt={`Project ${index + 1}`}
                      sx={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover'
                      }}
                    />
                  </Box>
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 600,
                      mt: 2,
                      color: '#333'
                    }}
                  >
                    {project.name}
                  </Typography>
                  <Typography
                    variant="subtitle2"
                    sx={{
                      fontWeight: 400,
                      color: '#333'
                    }}
                  >
                    {new Date(project.created_at).toLocaleDateString()}
                  </Typography>
                  <Stack direction={"row"} sx={{
                    justifyContent: "center", mt: 0.2
                  }}>
                    {project.platforms != null && project.platforms.includes("iOS") && <AppleIcon fontSize="small" sx={{ paddingRight: "5px" }} />}
                    {project.platforms != null && project.platforms.includes("Android") && <AndroidIcon fontSize="small" sx={{ paddingRight: "5px" }} />}
                    {project.platforms != null && project.platforms.includes("Web") && <WebIcon fontSize="small" sx={{ paddingRight: "5px" }} />}
                  </Stack>
                </Item>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>

      {dialog && <DialogCreateProject error={err} creating={creating} open={dialog} onClose={() => {
        setDialog(false);
      }} handleSubmit={handleCreateProjectSubmit} />}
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
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          transition: 'transform 0.2s ease, background-color 0.2s ease',
          '&:hover': {
            transform: 'scale(1.1)',
            background: 'primary.dark',
          }
        }}
        onClick={() => setDialog(true)}


      >
        <Typography variant="h4" fontWeight='600' sx={{ color: 'black', mb: 0.5 }}>+</Typography>
      </Box>
      <Global
        styles={`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      />
    </Box>
  );
};

export default ProjectsPage;