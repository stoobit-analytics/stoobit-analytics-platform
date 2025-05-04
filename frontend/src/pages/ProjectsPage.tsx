import { Grid, Typography, Container, Box, CircularProgress, } from "@mui/material";
import { Global } from '@emotion/react';
import { useParams, useNavigate } from "react-router";
import React, { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import DialogCreateProject from "../components/DialogCreateProject";
import NavigationBar from "../components/NavigationBar";
import ProjectCard from "../components/ProjectCard";
import { Project } from "../models/Project";
import NoProjectsPlaceholder from "../components/NoProjectsPlaceholder";

const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [dialog, setDialog] = useState(false);
  const [creating, setCreating] = useState(false);
  const [err, setErr] = useState(false);
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    setLoading(true);

    authenticatedFetch(backendURL + "/projects", {
      method: "GET"
    })
      .then(response => {
        if (!response.ok) {
          if (response.status === 401) {
            navigate("/signin");
          }

          throw new Error(`HTTP Error. Status: ${response.status}`);
        }
        console.log(response);
        return response.json();
      })
      .then(data => {
        setLoading(false);

        if (data != null) {
          setProjects(data);
        }
      })
  }, []);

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

        navigate(`/projects/${data.id}`);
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
    <div>
      {loading ? <Box
        sx={{
          height: '100vh',
          width: '100vw',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress />
      </Box> : <Box sx={{ height: "80vh", display: "flex", flexDirection: "column", p: 3 }}>
        <NavigationBar />

        <Container maxWidth="lg" sx={{ pt: 4, paddingTop: 13, paddingBottom: 3 }} >

          {(!projects || projects.length === 0) && (
            <NoProjectsPlaceholder />
          )}

          <Box sx={{ py: 2 }}>
            <Grid
              container
              spacing={{ xs: 3, md: 4 }}
              columns={{ xs: 4, sm: 8, md: 12 }}
              justifyContent={"center"}
              sx={{ animationDuration: '1s' }}
            >
              {projects && projects.map((project, index) => (
                <ProjectCard project={project} index={index} key={index} />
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
      </Box>}
    </div>
  );
};

export default ProjectsPage;