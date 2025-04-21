import { Grid, Typography, Paper, styled, Container, Box } from "@mui/material";
import { Global } from '@emotion/react';
import { NavLink, useParams, useNavigate } from "react-router";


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

const NavWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  padding: theme.spacing(3),
  gap: theme.spacing(3),
  alignItems: "center",
  '& a': {
    position: 'relative',
    '&:after': {
      content: '""',
      position: 'absolute',
      bottom: -4,
      left: 0,
      width: '0%',
      height: '2px',
      backgroundColor: theme.palette.primary.main,
      transition: 'width 0.3s ease',
    },
    '&:hover:after': {
      width: '100%',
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

const ProjectsPage: React.FC = () => {
  const { projectid } = useParams();
  const navigate = useNavigate();
  
  return (
    <Box sx={{ height: "80vh", display: "flex", flexDirection: "column", p: 3  }}>
      {/* Logo section */}
      <LogoWrapper sx={{
        position: "absolute",
          top: 16,
          left: 16,
          display: "flex",
          alignItems: "center",
          width: "40px", height: "auto",
          p: 3}}>
        <img
          src="Logo_V1.svg"
          alt="Logo"
          style={{ width: "40px", height: "auto" }}
          onClick={() => {
            navigate("/projects")
          }}
        />
      </LogoWrapper>
      
        {/* Navigation links */}
      <NavWrapper>
        <NavLink to="/signin" style={{ textDecoration: "none" }}>
          <Typography 
            sx={{ 
              color: "text.primary", 
              fontWeight: 600, 
              fontSize: "16px", 
              pr: 3,
              transition: 'color 0.2s ease',
              '&:hover': {
                color: 'primary.main'
              }
            }}
          >
            Profile
          </Typography>
        </NavLink>
      </NavWrapper>
      
      <Container maxWidth="lg" sx={{ pt: 8 }}>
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
        
        <Box sx={{ py: 6 }}>
          <Grid 
            container 
            spacing={{ xs: 3, md: 4 }} 
            columns={{ xs: 4, sm: 8, md: 12 }}
            sx={{ animationDuration: '1s' }}
          >
            {Array.from(Array(6)).map((_, index) => (
              <Grid 
                item 
                key={index} 
                xs={4} 
                sm={4} 
                md={4}
                sx={{ 
                  transition: 'opacity 0.3s ease', 
                  animation: `fadeIn 0.5s ease ${index * 0.1}s forwards`,
                  opacity: 0
                }}
              >
                <Item>
                  <Box 
                    sx={{ 
                      width: '100%',
                      height: '200px', // Fixed height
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
                        height: '200px', // Match container height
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
                    Project {index + 1}
                  </Typography>
                </Item>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    <Box
        sx={{
            position: 'fixed',
            bottom: 32,
            right: 32,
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
       
    >
        <Typography variant="h4" sx={{ color: 'black', mb: 0.5 }}>+</Typography>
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