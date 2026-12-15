//  SPORTSKLUB MANAGEMENT SYSTEM 
// -------------------------------------

// Routes Import
import express from "express";
import coachesRouter from "./routes/coach.routes.js";
import facilitiesRouter from "./routes/facility.routes.js"
import membersRouter from "./routes/member.routes.js";
import sportsRouter from "./routes/sport.routes.js";
import teamsRouter from "./routes/team.routes.js";
import trainingsRouter from "./routes/training.routes.js"
import errorhandler from "./errorhandling/errorhandler.js";

// Server Setup
const app = express();

// Hvilken port vores localhost kører på
const port = 3000;

// Gør at vi kan læse JSON i req.body (POST og PUT)
app.use(express.json()); 


//  COACHES:
app.use(coachesRouter);

// FACILITIES
app.use(facilitiesRouter);

//  MEMBERS:
app.use(membersRouter);


//  SPORTS:
app.use(sportsRouter);


//  TEAMS:
app.use(teamsRouter);

// TRAININGS:
app.use(trainingsRouter);

// Error Handling Middleware
app.use(errorhandler);

//  Server Start
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});