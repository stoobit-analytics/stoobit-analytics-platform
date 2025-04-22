import { Box, Grid } from "@mui/material"

interface CenterHorizontallyProps {
    children: React.ReactNode;
}

export function CenterHorizontally({children} : CenterHorizontallyProps) {
    return (
        <>
        <Box 
        display="flex" 
        width={"100%"}
      >
        <Box m={"auto"} >{children}</Box>
        
        </Box>
      </>
    )
}
export default CenterHorizontally;