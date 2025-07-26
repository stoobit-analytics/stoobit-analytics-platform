// @ts-ignore if needed
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

import { Box, Stack, Typography } from "@mui/material";
import NavigationBar from "../components/NavigationBar";

import { useEffect } from "react";
import { authenticatedFetch } from "../utils/authentication";
import { useNavigate } from "react-router";
import { backendURL } from "../utils/defaults";
import BlurText from "../components/BlurText";
import { BarChart } from '@mui/x-charts/BarChart';
import { LineChart } from '@mui/x-charts/LineChart';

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

      <Stack direction="column" alignItems="center" paddingTop={7}>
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

        <Stack width="100%" padding={6} spacing={5}>
          <Stack
            direction={"row"}
            spacing={1.7}
            height={440}
            width={"100%"}
          >
            <Stack
              direction="column"
              height={440}
              style={{
                overflow: 'hidden',
                width: "100%",
                padding: 0
              }}
            >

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
            spacing={1.7}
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
                  backgroundColor: '#fafafa',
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
              style={{
                overflow: 'hidden',
                width: "100%",
                padding: 0
              }}
            >

            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </div>
  );
};

export default LandingPage;