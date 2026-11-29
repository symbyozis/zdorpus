import {path} from '@/data/site';
import React from 'react';
import { Box, Button, Typography } from "@mui/material";

export interface IDoctor {
    image?: string,
    name: string,
    position: string,
    description?: string,
    link: string,
    video?: string
}

const Doctor: React.FC<IDoctor> = (props) => {
    return (
        <Box sx={{
            display: 'grid',
            height: '100%',
            gap: 3,
            gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' },
            gridTemplateRows: { xs: 'auto 1fr', md: '1fr' },
        }}>
            <Box sx={{ aspectRatio: '1', alignSelf: 'start' }}>
                {props.image && (
                    <Box
                        component="img"
                        sx={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            borderRadius: 'var(--border-radius)'
                        }}
                        alt={props.name}
                        src={props.image}
                    />
                )}
            </Box>
            <Box sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                py: { md: 3 },
                pl: { md: 4 },
            }}>
                <Typography variant="h4" sx={{ mb: 1 }}>
                    {props.name}
                </Typography>
                <Typography variant="h6" sx={{ color: '#8596A7' }}>
                    {props.position}
                </Typography>
                <Typography variant="caption" sx={{ my: 4, flex: 1 }}>
                    {props.description}
                </Typography>
                <Button href={path(props.link + '/')} variant="contained">
                    Узнать больше
                </Button>
            </Box>
        </Box>
    )
}

export default Doctor;
