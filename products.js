
import client from '../../lib/squareClient';

export default async function handler(req, res) {
  try {
    if (!process.env.NEXT_SQUARE_ACCESS_TOKEN) {
      const demo = [
        { id: 'demo-1', name: 'CMF Red Sneaker', description: 'Edición limitada', price: '129.99', image: '/logo.png' },
        { id: 'demo-2', name: 'CMF Black Low', description: 'Drop exclusivo', price: '99.99', image: '/logo.png' }
      ];
      return res.status(200).json({ products: demo });
    }

    const response = await client.catalogApi.listCatalog(undefined, { types: 'ITEM,ITEM_VARIATION,IMAGE' });
    const objects = response.result.objects || [];
    const items = objects.filter(o => o.type === 'ITEM').map(item => ({
      id: item.id,
      name: item.itemData?.name || 'Sin nombre',
      description: item.itemData?.description || '',
      variations: item.itemData?.variations || [],
      image: (item.itemData?.imageIds && item.itemData.imageIds.length>0) ? `/api/catalog-image/${item.itemData.imageIds[0]}` : '/logo.png',
      price: (item.itemData?.variations && item.itemData.variations[0] && item.itemData.variations[0].itemVariationData?.priceMoney?.amount) ? (item.itemData.variations[0].itemVariationData.priceMoney.amount/100).toFixed(2) : '0.00'
    }));
    res.status(200).json({ products: items });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message || 'error' });
  }
}
