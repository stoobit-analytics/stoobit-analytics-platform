import React from 'react';
import { Grid, Typography, Paper } from '@mui/material';

interface PropsGridProps {
    data: Record<string, any>;
    excludeKeys?: string[];
}

const PropsGrid: React.FC<PropsGridProps> = ({ data, excludeKeys = ['user_id'] }) => {
    return (
        <Grid container spacing={1}>
            {Object.keys(data)
                .filter((key) => !excludeKeys.includes(key))
                .sort()
                .map((key) => (
                    <Grid size={{ xs: 4, sm: 3, md: 2, lg: 1.5, xl: 1}} key={key}>
                        <Typography variant="subtitle2" color="textSecondary">
                            {key}
                        </Typography>
                        <Typography variant="body1">
                            {data[key as keyof typeof data]?.toString()}
                        </Typography>
                    </Grid>
                ))}
        </Grid>
    );
};

export default PropsGrid;