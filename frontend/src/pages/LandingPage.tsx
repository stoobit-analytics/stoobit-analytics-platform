// @ts-ignore if needed
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

import { Box, Button, Stack, Typography } from "@mui/material";
import NavigationBar from "../components/NavigationBar";

import { ReactNode, useEffect } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { useNavigate } from "react-router";
import { backendURL } from "../utils/defaults";
import BlurText from "../components/BlurText";
import { LineChart } from '@mui/x-charts/LineChart';
import { BarChartRounded, MoreHorizRounded, PieChartRounded, PublicRounded, TimelineRounded } from '@mui/icons-material';
import theme from '../theme';

const LandingPage: React.FC = () => {
  let navigate = useNavigate();

  useEffect(() => {
    authenticatedFetch(backendURL + '/verify-token')
      .then((res) => {
        if (res.ok) {
          navigate("/projects");
        }
      })
  }, []);

  const swiftCode = `import SwiftUI
import Analytics

struct ContentView: View {
    @State var analytics: Analytics = Analytics(
       key: "d72c54481s07151c0b4d666fcc76cdd8"
    )

    var body: some View {
        Button("Create Note") {
           analytics.track(
             "Note Created", 
             properties: ["plan": "premium"]
           )
        }
    }
}`;

  const data = [
    {
      key: 'Mon',
      values: [
        { key: 'App Opened', value: 5000 },
        { key: 'Purchase Initiated', value: 1200 },
        { key: 'Purchase Completed', value: 900 },
      ],
    },
    {
      key: 'Tue',
      values: [
        { key: 'App Opened', value: 5200 },
        { key: 'Purchase Initiated', value: 1300 },
        { key: 'Purchase Completed', value: 950 },
      ],
    },
    {
      key: 'Wed',
      values: [
        { key: 'App Opened', value: 4800 },
        { key: 'Purchase Initiated', value: 1100 },
        { key: 'Purchase Completed', value: 850 },
      ],
    },
    {
      key: 'Thu',
      values: [
        { key: 'App Opened', value: 5300 },
        { key: 'Purchase Initiated', value: 1400 },
        { key: 'Purchase Completed', value: 1000 },
      ],
    },
    {
      key: 'Fri',
      values: [
        { key: 'App Opened', value: 5500 },
        { key: 'Purchase Initiated', value: 1500 },
        { key: 'Purchase Completed', value: 1100 },
      ],
    },
    {
      key: 'Sat',
      values: [
        { key: 'App Opened', value: 4800 },
        { key: 'Purchase Initiated', value: 900 },
        { key: 'Purchase Completed', value: 700 },
      ],
    },
    {
      key: 'Sun',
      values: [
        { key: 'App Opened', value: 4500 },
        { key: 'Purchase Initiated', value: 800 },
        { key: 'Purchase Completed', value: 650 },
      ],
    },
  ];

  const eventTypes = Array.from(
    new Set(data.flatMap((day) => day.values.map((v) => v.key)))
  );

  const series = eventTypes.map((eventType) => ({
    label: eventType,
    data: data.map((day) => {
      const match = day.values.find((v) => v.key === eventType);
      return match ? match.value : 0;
    }),
    curve: 'linear' as const,
  }));

  return (
    <div>
      <NavigationBar />

      <Stack direction="column" alignItems="center" paddingTop={7} paddingBottom={6}>
        <BlurText
          text="stoobit analytics"
          delay={20}
          animateBy="words"
          direction="top"
          style={{
            fontSize: '65px',
            fontWeight: 800,
            fontFamily: `'Plus Jakarta Sans', sans-serif`,
            lineHeight: 1.2,
            marginBottom: 5
          }}
        />
        <Typography
          variant="subtitle1"
          color="grey"
          fontSize={18}
        >
          See what matters. Ship what works.
        </Typography>

        <Stack width="100%" padding={6} paddingTop={9} spacing={10}>
          <Stack
            direction={"row"}
            spacing={5}
            height={440}
            width={"100%"}
          >
            <Stack
              direction="column"
              height={440}
              spacing={3.7}
              style={{
                overflow: 'hidden',
                width: "100%",
                padding: 0
              }}
            >
              <Typography
                style={{
                  fontSize: '35px',
                  fontWeight: 700,
                  fontFamily: `'Plus Jakarta Sans', sans-serif`,
                  lineHeight: 1.2,
                  marginBottom: 5
                }}>
                Real-Time Insights
              </Typography>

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
                <ChartBox title={
                  <>
                    Line<br />
                    Charts
                  </>
                } image={
                  <TimelineRounded style={{
                    fontSize: 30,
                    color: theme.palette.primary.main
                  }} />
                } />
                <ChartBox title={
                  <>
                    Bar<br />
                    Charts
                  </>
                } image={
                  <BarChartRounded style={{
                    fontSize: 30,
                    color: theme.palette.primary.main
                  }} />
                } />
                <ChartBox title={
                  <>
                    Pie<br />
                    Charts
                  </>
                } image={
                  <PieChartRounded style={{
                    fontSize: 30,
                    color: theme.palette.primary.main
                  }} />
                } />
                <ChartBox title={
                  <>
                    Interactive<br />
                    Maps
                  </>
                } image={
                  <PublicRounded style={{
                    fontSize: 30,
                    color: theme.palette.primary.main
                  }} />
                } />
                <ChartBox title={
                  <>
                    ...and<br />
                    more.
                  </>
                } image={
                  <MoreHorizRounded style={{
                    fontSize: 30,
                    color: theme.palette.primary.main
                  }} />
                } />
              </Box>

              <Typography
                style={{
                  fontSize: '18px',
                  lineHeight: 2,
                  whiteSpace: 'pre-line'
                }}
              >
                {
                  `Track usage, behavior, and conversion events the moment they happen — with charts that are fast, flexible, and built to scale.
                  From line and bar charts to interactive maps, stoobit analytics gives you the full toolkit to visualize what matters — instantly.

                  No setup delay. No analytics lag. Just live data, beautifully visualized.`
                }
              </Typography>
            </Stack>

            <Box
              justifyContent="center"
              alignItems="center"
              height={440}
              style={{
                display: 'flex',
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: 'hidden',
                width: "100%",
                padding: 0
              }}
            >
              <LineChart
                height={400}
                xAxis={[{ scaleType: 'band', data: data.map((d) => d.key) }]}
                series={series}
                margin={{ top: 40, right: 30, bottom: 10, left: 30 }}
              />
            </Box>
          </Stack>

          <Stack
            direction={"row"}
            spacing={5}
            height={440}
            width={"100%"}
          >
            <Stack
              direction="column"
              height={440}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                overflow: 'hidden',
                width: "100%",
                padding: 0
              }}
            >
              <SyntaxHighlighter
                language="swift"
                height="100%"
                showLineNumbers
                customStyle={{
                  backgroundColor: '#f2f2f739',
                  overflow: 'hidden',
                  margin: 0,
                }}
              >
                {swiftCode}
              </SyntaxHighlighter>
            </Stack>

            <Stack
              direction="column"
              height={440}
              spacing={3.7}
              style={{
                overflow: 'hidden',
                width: "100%",
                padding: 0
              }}
            >
              <Typography
                style={{
                  fontSize: '35px',
                  fontWeight: 700,
                  fontFamily: `'Plus Jakarta Sans', sans-serif`,
                  lineHeight: 1.2,
                  marginBottom: 5
                }}>
                Easy Integration
              </Typography>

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
                <LanguageBox title="Swift" image="swift.svg" />
                <LanguageBox title="Kotlin" image="kotlin.svg" />
                <LanguageBox title="React Native" image="react.svg" />
              </Box>

              <Typography
                style={{
                  fontSize: '18px',
                  lineHeight: 2,
                  whiteSpace: 'pre-line'
                }}
              >
                {
                  `Integrate in seconds with just a few lines of code.
                Whether you're building in Swift, Kotlin, or React Native — stoobit analytics gets out of your way and lets you focus on building features, not setting up infrastructure.
                No boilerplate, no config hell — just clean APIs, real-time tracking, and insights that work out of the box.`
                }
              </Typography>
            </Stack>
          </Stack>
        </Stack>

        <Button
          variant="outlined"
          style={{ fontSize: "15px" }}
          onClick={() => {
            navigate('/register');
          }}
          sx={{
            height: 55,
            borderRadius: 2.4,
            paddingX: 5
          }}
        >
          Get Started
        </Button>
      </Stack>
    </div>
  );
};

const LanguageBox = ({ title, image }: { title: string; image: string }) => (
  <Box
    style={{ width: 200 }}
    sx={{
      borderRadius: 2.4,
      height: 120,
      px: 3,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 1.5,
      borderColor: 'secondary',
      backgroundColor: '#f2f2f7a1',
      color: 'black',
    }}
  >
    <img src={image} alt={`${title} logo`} style={{ height: 50 }} />
    {title}
  </Box>
);

const ChartBox = ({ title, image }: { title: ReactNode; image: ReactNode }) => (
  <Box
    sx={{
      width: 200,
      borderRadius: 2.4,
      height: 120,
      px: 3,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 0,
      borderColor: 'secondary',
      backgroundColor: '#f2f2f7a1',
      color: 'black',
    }}
  >
    <Box sx={{ height: 50, display: 'flex', alignItems: 'center' }}>
      {image}
    </Box>
    <Typography variant="body2" fontWeight={500} textAlign={'center'}>
      {title}
    </Typography>
  </Box>
);

export default LandingPage;