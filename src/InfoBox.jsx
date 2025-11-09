import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import SunnyIcon from '@mui/icons-material/Sunny';
import "./infoBox.css";

export default function InfoBox( {info }) {
    const INIT_URL="https://images.unsplash.com/photo-1511634829096-045a111727eb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHJhaW58ZW58MHx8MHx8fDA%3D"
    
    const HOT_URL="https://images.unsplash.com/photo-1535304902304-466bec5bf8e7?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwZGF5fGVufDB8fDB8fHww";
    const COLD_URL ="https://images.unsplash.com/photo-1737581555979-79fc6500b4ce?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMGRheXxlbnwwfHwwfHx8MA%3D%3D";
    const RAIN_URL="https://images.unsplash.com/photo-1623979804482-5a0605157262?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8cmFpbiUyMGRheXxlbnwwfHwwfHx8MA%3D%3D";
    return (
        <div className="InfoBox">
           
            <div className="cardContainer">
             <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={
          info.humidity > 80
          ? RAIN_URL 
          : info.temp > 15
          ? HOT_URL 
          : COLD_URL
        }
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city} {
          info.humidity > 80
          ? <ThunderstormIcon/>
          : info.temp > 15
          ? <SunnyIcon/> 
          : < AcUnitIcon/>
        }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
        <p>Temprature = {info.temp}&deg;C </p>
        <p>Humidity = {info.humidity} </p>
        <p>Min temp  = {info.temp_Min}&deg;C </p>
        <p>Max temp = {info.temp_Max}&deg;C </p>
        <p>weather feels like = {info.feels_like}&deg;C </p>
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
    </div>
        </div>
    )
}