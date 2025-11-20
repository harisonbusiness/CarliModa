
import { Client, Environment } from 'square';

const client = new Client({
  accessToken: process.env.NEXT_SQUARE_ACCESS_TOKEN || '',
  environment: process.env.NODE_ENV === 'production' ? Environment.Production : Environment.Sandbox,
});

export default client;
