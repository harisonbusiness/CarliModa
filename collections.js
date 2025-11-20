
import useSWR from 'swr';
import Link from 'next/link';
const fetcher = (url) => fetch(url).then(r=>r.json());

export default function Collections(){
  const {data} = useSWR('/api/products', fetcher);
  const collections = ['Exclusive','Mujer','Hombre','Niños'];
  return (
    <div className="container">
      <header className="header">
        <Link href="/"><a className="small">← Volver</a></Link>
      </header>
      <h1>Colecciones</h1>
      <div className="grid">
        {collections.map(c=> (
          <div key={c} className="card">
            <h3>{c}</h3>
            <p className="small">Ver productos en la colección {c}.</p>
            <button className="button">Explorar</button>
          </div>
        ))}
      </div>
    </div>
  )
}
