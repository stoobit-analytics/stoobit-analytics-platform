import React from 'react';
import { Grid, Typography } from '@mui/material';
import {EventDtoCustomProps, EventDtoDefaultProps} from "../api/generated";

interface PropsGridProps {
    data: EventDtoDefaultProps | EventDtoCustomProps | undefined,//Record<string, any>;
    excludeKeys?: string[];
}

const PropsGrid: React.FC<PropsGridProps> = ({ data, excludeKeys = ['user_id'] }) => {
    if (!data) {
        return null;
    }

    return (
        <Grid container spacing={2}>
            {Object.keys(data)
                .filter((key) => !excludeKeys.includes(key))
                .sort()
                .map((key) => (
                    <Grid
                        key={key}
                        sx={{
                            wordBreak: 'break-word',
                            overflowWrap: 'break-word',
                        }}
                    >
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