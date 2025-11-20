
import client from '../../lib/squareClient';
export default async function handler(req, res) {
  try {
    if (!process.env.NEXT_SQUARE_ACCESS_TOKEN) return res.status(200).json({ ok: false, note: 'No access token set' });
    const locations = await client.locationsApi.listLocations();
    res.status(200).json({ ok: true, locations: locations.result.locations || [] });
  } catch (err) {
    console.error(err);
    res.status(500).json({ ok: false, error: err.message });
  }
}
