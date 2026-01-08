import { Box, Paper, Skeleton, Stack, Typography } from "@mui/material";
import { Android as AndroidIcon, Apple as AppleIcon, Web as WebIcon } from "@mui/icons-material";
import { Grid, styled } from "@mui/system";
import { useNavigate } from "react-router";
import { useEffect, useState } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { backendURL } from "../utils/defaults";
import {ProjectDto} from "../api/generated";

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
    const navigate = useNavigate();
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    useEffect(() => {
        authenticatedFetch(backendURL + `/projects/${project.id}/getimage`)
            .then(res => {
                if (!res.ok) throw new Error("Image fetch failed");
                return res.blob();
            })
            .then(blob => {
                setImageUrl(URL.createObjectURL(blob));
            })
            .catch(console.error);
    }, []);

    return (
        <Grid
            key={index}
            sx={{
                transition: 'opacity 0.3s ease',
                animation: `fadeIn 0.5s ease ${index * 0.1}s forwards`,
                opacity: 0, xs: 4, sm: 4, md: 4,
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
                    {!imageUrl ? (
                        <Skeleton variant="rectangular" width={200} height={200} />
                    ) : (
                        <ProjectImage
                            src={imageUrl}
                            alt={`Project ${index + 1}`}
                            sx={{
                                width: '200px',
                                height: '200px',
                                objectFit: 'cover'
                            }}
                        />
                    )}
                </Box>
                <Typography
                    variant="subtitle1"
                    sx={{
                        fontWeight: 600,
                        mt: 2,
                        color: "text.primary",
                    }}
                >
                    {project.name}
                </Typography>
                <Typography
                    variant="subtitle2"
                    sx={{
                        fontWeight: 400,
                        color: "text.secondary",
                    }}
                >
                    {new Date(project.created_at).toLocaleDateString()}
                </Typography>
                <Stack direction={"row"} sx={{
                    justifyContent: "center",
                    mt: 0.2,
                    color: "text.secondary",
                }}>
                    {project.platforms != null && project.platforms.includes("iOS") && <AppleIcon fontSize="small" sx={{ paddingRight: "5px" }} />}
                    {project.platforms != null && project.platforms.includes("Android") && <AndroidIcon fontSize="small" sx={{ paddingRight: "5px" }} />}
                    {project.platforms != null && project.platforms.includes("Web") && <WebIcon fontSize="small" sx={{ paddingRight: "5px" }} />}
                </Stack>
            </Item>
        </Grid>
    );
};

export default ProjectCard;


const ProjectImage = styled('img')({
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    borderRadius: '12px',
    transition: 'transform 0.5s ease',
});

const Item = styled(Paper)(({ theme }) => ({
    padding: theme.spacing(3),
    textAlign: 'center',
    color: theme.palette.text.primary,
    borderRadius: '16px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.05), 0 1px 8px rgba(0, 0, 0, 0.06)',
    height: '100%',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease',
    overflow: 'hidden',
}));

interface Project {
    id: string;
    name: string;
    created_at: string;
    platforms: string[];
}

interface ProjectCardProps {
    project: ProjectDto;
    index: number;
}