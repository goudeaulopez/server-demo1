import passport from 'passport';
import { Strategy as GoogleStrategy } from "passport-google-oauth2"
import { protectedKeys } from '../config/keys.js';
import mongoose from 'mongoose';

const User = mongoose.model('users')

passport.serializeUser((user,done)=>{
    done(null,user.id)   // se refiere a _id del record en mongo
})
passport.deserializeUser((id,done)=>{
    User.findById(id)
    .then(user=>{
        done(null,user)
    })
})

passport.use( 
 new GoogleStrategy({
    clientID: protectedKeys.clientGoogleIDweb,
    clientSecret: protectedKeys.clientGoogleSecretweb,
    callbackURL:'/auth/google/callback'
    },
    (accessToken, refreshToken, profile, done)=>{
      
        User.findOne({userId:profile.id}).then((existingUser)=>{
             if(existingUser){
               done(null,existingUser)
             }else{
                new User({userId:profile.id}).save()
                .then(user => done(null,user))
             }
        })

   })
)

/*
console.log('Access Token',accessToken);
       console.log('Refresh token',refreshToken);
       console.log('profile',profile);
*/