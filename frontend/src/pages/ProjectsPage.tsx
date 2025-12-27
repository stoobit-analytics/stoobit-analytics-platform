import {Grid, Box} from "@mui/material";
import { Global } from '@emotion/react';
import { useNavigate } from "react-router";
import React, { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import DialogCreateProject from "../components/DialogCreateProject";
import ProjectCard from "../components/ProjectCard";
import { Project } from "../models/Project";
import NoProjectsPlaceholder from "../components/NoProjectsPlaceholder";
import LoadingOverlay from "../components/LoadingOverlay";
import { AddRounded, } from "@mui/icons-material";
import {FloatingActionButton} from "../components/buttons/FloatingActionButton";
import {Heading} from "../components/text/Heading";
import {useAuth} from "../context/AuthContext";

const ProjectsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [loading, setLoading] = useState(true);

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
        { loading && <LoadingOverlay /> }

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