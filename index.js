import './models/User.js'
import express from 'express';
import mongoose from 'mongoose';
import cookieSession from 'cookie-session';
import passport from 'passport';
import './services/passport.js'
import {authGoogleRoutes }from "./routes/authRoutes.js"
import {protectedKeys} from "./config/keys.js"


const mongoUri = protectedKeys.mongo_uri;
if (!mongoUri) {
  throw new Error(
    `MongoURI was not supplied.  Make sure you watch the video on setting up Mongo DB!`
  );
}

mongoose.set("strictQuery", true);

mongoose.connect(mongoUri);
mongoose.connection.on("connected", () => {
  console.log("Connected to mongo instance");
});
mongoose.connection.on("error", (err) => {
  console.error("Error connecting to mongo", err);
});

const app = express()

app.use(
    cookieSession({
        maxAge:30 * 24 * 60 * 60 * 1000,
        keys: [protectedKeys.cookieKey] 
    })
)
app.use(passport.initialize())
app.use(passport.session())

authGoogleRoutes(app)

const PORT = process.env.PORT || 5000

app.listen(PORT)