import * as React from 'react';
import { Typography, Container, Paper, Box } from '@mui/material';
import errorIMG from '../assets/error-page.png';
import Navbar from '../components/Navbar';

export default function Error() {
    return (
    <>
        <Navbar />
        <Container
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                height: '80vh',
            }}
        >
            <img style={{ marginTop: 0, width: '50rem' }} src={errorIMG} alt="404 Error" />
            <Typography sx={{ marginTop: '-6rem', fontSize: '4rem', fontWeight: '600', color: '#53B3E2', textShadow: '0 1px 0 #17202A', letterSpacing: '0.7rem' }}>Ooops!!</Typography>
            <Typography sx={{ marginTop: '-1rem', fontSize: '2rem', fontWeight: '600', color: '#7FC5EC', textShadow: '0 1px 0 #17202A', letterSpacing: '0.3rem' }}>Page not Found</Typography>
        </Container >
    </>
    );
}