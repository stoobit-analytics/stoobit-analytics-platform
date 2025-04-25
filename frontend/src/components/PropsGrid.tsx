import React from 'react';
import { Grid, Typography, Paper } from '@mui/material';

interface PropsGridProps {
    data: Record<string, any>;
    excludeKeys?: string[];
}

const PropsGrid: React.FC<PropsGridProps> = ({ data, excludeKeys = ['user_id'] }) => {
    return (
        <Grid container spacing={2}>
            {Object.keys(data)
                .filter((key) => !excludeKeys.includes(key))
                .sort()
                .map((key) => (
                    <Grid size={2}>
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