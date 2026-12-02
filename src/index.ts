import express, { type Request, type Response } from 'express';


const app = express();
app.use(express.json());

interface Item { id: number; name: string; }
let items: Item[] = [{ id: 1, name: 'Learn Docker' }];


app.get('/', (req: Request, res: Response) => res.json('hellow'));

// READ
app.get('/items', (req: Request, res: Response) => res.json(items));

// CREATE
app.post('/items', (req: Request, res: Response) => {
  const newItem = { id:req.body.id, name: req.body.name };
  items.push(newItem);
  res.status(201).json(newItem);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
