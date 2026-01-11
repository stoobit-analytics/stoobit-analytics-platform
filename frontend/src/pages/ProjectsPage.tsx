import {Grid, Box} from "@mui/material";
import { Global } from '@emotion/react';
import { useNavigate } from "react-router";
import React, {useRef, useState} from "react";
import DialogCreateProject from "../components/DialogCreateProject";
import ProjectCard from "../components/ProjectCard";
import NoProjectsPlaceholder from "../components/NoProjectsPlaceholder";
import LoadingOverlay from "../components/LoadingOverlay";
import { AddRounded, } from "@mui/icons-material";
import {FloatingActionButton} from "../components/buttons/FloatingActionButton";
import {Heading} from "../components/text/Heading";
import {useAuth} from "../context/AuthContext";
import {
  useGetProjects,
  usePostNewproject, useSetProjectImage
} from "../api/generated";

const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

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

    function getGreeting() {
        const now = new Date();
        const hour = now.getHours();

        if (hour >= 5 && hour < 12) return "Good morning";
        if (hour >= 12 && hour < 14) return "Good noon";
        if (hour >= 14 && hour < 17) return "Good afternoon";
        if (hour >= 17 && hour < 20) return "Good evening";
        return "Good night";
    }

  return (
    <>
        { isLoading && <LoadingOverlay /> }

        <Heading title={getGreeting() + ", " + user?.name + "!"}></Heading>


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

        {dialog &&
            <DialogCreateProject
                creating={creating}
                open={dialog}
                onClose={() => {
                    setDialog(false);
                }}
                handleSubmit={handleCreateProjectSubmit} />
        }

        <FloatingActionButton onClick={() => setDialog(true)}>
            <AddRounded style={{ scale: 1.1, fontSize: 28 }} />
        </FloatingActionButton>

        <Global
            styles={`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
        />
    </>
  );
};

export default ProjectsPage;