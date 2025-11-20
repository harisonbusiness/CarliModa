
import client from '../../../lib/squareClient';

export default async function handler(req, res) {
  const { id } = req.query;
  try {
    if (!process.env.NEXT_SQUARE_ACCESS_TOKEN) return res.status(404).end();
    const response = await client.catalogApi.retrieveCatalogObject(id);
    const obj = response.result.object;
    if (!obj || !obj.imageData || !obj.imageData.url) return res.status(404).end();
    // Redirect to the image URL (Square-hosted)
    res.writeHead(302, { Location: obj.imageData.url });
    res.end();
  } catch (err) {
    console.error(err);
    res.status(500).end();
  }
}
