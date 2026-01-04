import { Grid, Container, Box, } from "@mui/material";
import { Global } from '@emotion/react';
import { useNavigate } from "react-router";
import React, {useRef, useState} from "react";
import DialogCreateProject from "../components/DialogCreateProject";
import NavigationBar from "../components/NavigationBar";
import ProjectCard from "../components/ProjectCard";
import NoProjectsPlaceholder from "../components/NoProjectsPlaceholder";
import LoadingOverlay from "../components/LoadingOverlay";
import { AddRounded, } from "@mui/icons-material";
import {
  useGetProjects,
  usePostNewproject, useSetProjectImage
} from "../api/generated";

const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();

  const fileRef = useRef<File | null>(null);

  const [dialog, setDialog] = useState(false);

  const { data: projects, isLoading } = useGetProjects();
  const { mutate: createProject, isPending: creating, isError: err } = usePostNewproject({
    mutation: {
      onSuccess: (data) => {
        if (fileRef.current) {
          uploadImage(data.id, fileRef.current);
        }
        navigate(`/projects/${data.id}`);
      },
    }
  });
  const { mutate: setProjectImage } = useSetProjectImage();

  function handleCreateProjectSubmit(enteredname: string, platforms: string[], file: File): void {

    fileRef.current = file;
    createProject(
      { data: { name: enteredname, platforms, image: "" } },
    );
  }

  function uploadImage(id: string, file: File) {

    setProjectImage({id: id, data: { image: file } });
  }

  return (
    <div>
      {isLoading ? <LoadingOverlay /> : <Box sx={{ height: "80vh", display: "flex", flexDirection: "column", p: 3 }}>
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