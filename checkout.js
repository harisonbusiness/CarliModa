
import client from '../../lib/squareClient';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { items } = req.body;
  if (!items || !Array.isArray(items) || items.length===0) {
    return res.status(400).json({ error: 'No items' });
  }
  if (!process.env.NEXT_SQUARE_ACCESS_TOKEN) {
    return res.status(400).json({ error: 'Access token missing on server (set NEXT_SQUARE_ACCESS_TOKEN in Vercel)' });
  }
  try {
    const lineItems = items.map(it => ({
      name: it.name || 'Item',
      quantity: String(it.quantity || 1),
      basePriceMoney: { amount: Math.round((it.price||0)*100), currency: 'USD' }
    }));
    const response = await client.checkoutApi.createCheckout(process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID, {
      idempotencyKey: Date.now().toString(),
      order: { locationId: process.env.NEXT_PUBLIC_SQUARE_LOCATION_ID, lineItems }
    });
    const url = response.result.checkout?.checkoutPageUrl || null;
    res.status(200).json({ checkoutUrl: url });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message })
  }
}
