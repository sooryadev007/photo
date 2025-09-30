import express, { Request, Response } from 'express';
import axios from '@repo/http-client';
const app = express()
const port = 3001

app.get('/', (req: Request, res: Response) => {
  res.send('Hello World!')
})

app.post('v1/signin', (req: Request, res: Response) => {
  // Handle sign-in logic here
  res.send('Sign-in endpoint');
})
app.post('v1/signup', (req: Request, res: Response) => {
  // Handle sign-up logic here
  res.send('Sign-up endpoint');
})
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
