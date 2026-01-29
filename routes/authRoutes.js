import passport from "passport"

export const authGoogleRoutes = (app) =>{
  app.get('/auth/google', passport.authenticate('google',{
    scope:['profile','email']
}))
app.get('/auth/google/callback',passport.authenticate('google'))
}


