import {Box, Typography, Button} from "@mui/material";
import ErrorOutLineIcon from '@mui/icons-material/ErrorOutline';

function ErrorPage({ error }: { error: string }) {
    return (
        <Box sx = {{
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'center', 
            alignItems: 'center', 
            minHeight: '60vh', // minHeight means at least 60% of viewport height
            textAlign: 'center',
            gap: 2,
        }}>
            <ErrorOutLineIcon color="error" sx={{ fontSize: 80 }} />

            <Typography variant="h4">Oops! Something went wrong.</Typography>
            <Typography variant="body1" color="text.secondary">{error}</Typography>
            <Button variant="contained" onClick={() => window.location.reload()}>Retry</Button> 
        </Box>
        );
}

export default ErrorPage; //or setError(null)