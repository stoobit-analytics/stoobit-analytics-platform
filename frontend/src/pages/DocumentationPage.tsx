import { Box, Button } from "@mui/material";

const DocumentationPage: React.FC = () => {
  return (<>
    <Box
      sx={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        paddingTop: 10,
      }}
    >
      <Box
        sx={{
          display: 'flex',
          flexDirection: {
            xs: 'column',
            sm: 'column',
            md: 'row',
          },
          gap: 2,
        }}
      >
        <DocumentationButton title="Swift" image="swift.svg" link="https://github.com/stoobit-analytics/stoobit-analytics-swift" />
        <DocumentationButton title="Kotlin" image="kotlin.svg" link="https://github.com/stoobit-analytics/stoobit-analytics-android" />
        <DocumentationButton title="React Native" image="react.svg" link="https://github.com/stoobit-analytics/stoobit-analytics-reactnative" />
        <DocumentationButton title="Flutter" image="flutter.svg" link="https://github.com/stoobit-analytics/stoobit-analytics-flutter" />
      </Box>
    </Box>
  </>);
}

const DocumentationButton = ({ title, image, link }: { title: string; image: string; link: string; }) => (
  <Button
    component="a"
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    style={{ width: 200 }}
    variant="outlined"
    disableElevation
    sx={{
      borderRadius: 2.4,
      height: 120,
      px: 3,
      display: 'flex',
      alignItems: 'center',
      gap: 1.5,
      flexDirection: 'column',
      borderColor: 'secondary',
      color: 'text.primary',
      '&:hover': {
        backgroundColor: 'transparent',
      },
    }}
  >
    <img src={image} alt={`${title} logo`} style={{ height: 50 }} />
    {title}
  </Button>
);


export default DocumentationPage;