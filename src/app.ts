import express from "express";
import type { Request, Response, NextFunction } from "express";
const app = express();
const PORT = 3000;


app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.send("Hello, Express with TypeScript!");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

// NodeJS cannot run TS files, if you try to run it , you will get an error like this:
// SyntaxError: Cannot use import statement outside a module

/*

To run a TS file, we first need to compile a TS file to JS file using the TypeScript compiler (tsc)

for that we can run: npx tsc, this will create a folder called 'dist' in the root directory This folder will contain the compiled JS files

To run the compiled JS file, we can use the command: nodemon dist/app.js/*

*/