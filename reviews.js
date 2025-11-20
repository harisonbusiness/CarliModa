
import client from '../../lib/squareClient';

export default async function handler(req, res) {
  try {
    if (!process.env.NEXT_SQUARE_ACCESS_TOKEN) {
      return res.status(200).json({ reviews: [] });
    }
    const resp = await client.customersApi.listCustomers();
    const customers = resp.result.customers || [];
    const reviews = customers
      .filter(c => c.note && c.note.trim().length>0)
      .map(c => ({ name: (c.givenName || c.companyName || 'Cliente'), review: c.note }));
    res.status(200).json({ reviews });
  } catch (err) {
    console.error('reviews error', err);
    res.status(500).json({ error: err.message || 'error' });
  }
}
