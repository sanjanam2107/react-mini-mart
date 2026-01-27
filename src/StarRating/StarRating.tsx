//import './StarRating.css';
import Rating from '@mui/material/Rating';
import { Box, Typography } from '@mui/material';
function StarRating({rate,count}: {rate: number; count: number}) {
    return (
        <Box sx={{display: 'flex', alignItems: 'center'}}> {/* Align items center vertically */}
            <Rating value={rate} precision={0.1} readOnly />
            <Typography variant='subtitle1' sx={{ml: 1}}>{rate} ({count} reviews)</Typography>
        </Box>
    )
}
export default StarRating;