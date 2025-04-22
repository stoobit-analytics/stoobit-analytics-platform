import { Stack, Typography } from "@mui/material";
import NavigationBar from "../components/NavigationBar"

const DocumentationPage: React.FC = () => {
  return (<div>
    <NavigationBar />
    <Stack
      direction="column"
      alignItems="center"
      justifyContent="center"
      spacing={2}
      sx={{ paddingTop: 15 }}
    >
      <Typography>Documentation</Typography>
    </Stack>
  </div>);
}

export default DocumentationPage;