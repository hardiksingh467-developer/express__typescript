# Writing REST API from scratch with NodeJS ExpressJS and TS
1. Initialize a Node Project using npm
2. Install express
3. install typescript and @types/express as a dev dependency, because we do not need typescript during runtime, similar to nodemon
4. For convenience we will also install nodemon for it to keep track of our changes and restarting our server automatically
5. Now to initialize our TS project we will write: npx tsc --init; this will result in creation of tsconfig.json
** tsconfig.json contains the default config for a TS project 
6. uncomment the ourDir parameter and add the value "./dist"
7. Now create the src folder, the src folder denotes the code written by us
8. Then inside src folder create file called app.ts, this file will be our entry point
9. To run our project we type: npx nodemon ./dist/app.js
10. If we modify the TS file, we need to recompile the new app.js, for continues compilation we use command: npx tsc -w
11. We can also specify a dev command: "tsc -w & nodemon /dist/app.js", now running npm run dev will start the server watching changes in Typescript files for recompiling and nodemon will watch the changes in dist and restart the server
12. Now you can define your routes 