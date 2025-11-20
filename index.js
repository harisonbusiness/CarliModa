
import Link from 'next/link';
import useSWR from 'swr';
const fetcher = (url) => fetch(url).then(r=>r.json());

export default function Home(){
  const {data} = useSWR('/api/products', fetcher);
  const {data:reviewsData} = useSWR('/api/reviews', fetcher);
  return (
    <div className="container">
      <header className="header">
        <div style={{display:'flex',alignItems:'center',gap:12}}>
          <img src="/logo.png" className="logo" alt="logo" />
          <div>
            <div style={{fontWeight:700}}>CMF Exclusive</div>
            <div className="small">Sneakers Premium & Exclusivos</div>
          </div>
        </div>
        <nav className="nav">
          <Link href="/collections"><a className="small">Colecciones</a></Link>
          <Link href="/reviews"><a className="small">Reseñas</a></Link>
          <Link href="/cart"><a className="small">Carrito</a></Link>
          <a className="small" href="#instagram">Instagram</a>
        </nav>
      </header>

      <section style={{marginTop:24}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div>
            <h1 style={{margin:0}}>Streetwear Premium</h1>
            <p className="small">Drops exclusivos y stock en tiempo real</p>
          </div>
        </div>

        <h2 style={{marginTop:28}}>Lo más reciente</h2>
        {!data && <p className="small">Cargando...</p>}
        {data && data.products && (
          <div className="grid" role="list">
            {data.products.map(p=> (
              <div key={p.id} className="card" role="listitem">
                <img src={p.image || '/logo.png'} alt={p.name} />
                <h3>{p.name}</h3>
                <p className="small">{p.description}</p>
                <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:8}}>
                  <div style={{fontWeight:700}}>US${p.price}</div>
                  <button className="button" onClick={()=>alert('Agregar demo')}>Agregar</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section style={{marginTop:32}} id="instagram">
        <h2>Instagram</h2>
        <p className="small">Feed integrado (usa variable NEXT_PUBLIC_INSTAGRAM_ACCESS_TOKEN)</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(120px,1fr))',gap:12}}>
          <img src="/logo.png" alt="ig" style={{width:'100%',height:120,objectFit:'cover'}}/>
          <img src="/logo.png" alt="ig" style={{width:'100%',height:120,objectFit:'cover'}}/>
          <img src="/logo.png" alt="ig" style={{width:'100%',height:120,objectFit:'cover'}}/>
        </div>
      </section>

      <section style={{marginTop:32}}>
        <h2>Reseñas</h2>
        <div className="reviews">
          {reviewsData && reviewsData.reviews && reviewsData.reviews.length>0 ? (
            reviewsData.reviews.map((r,i)=>(
              <div key={i} className="review"><strong>{r.name}</strong><div className="small">{r.review}</div></div>
            ))
          ) : (
            <>
              <div className="review"><strong>Maria</strong><div className="small">Excelente calidad y envío rápido.</div></div>
              <div className="review"><strong>Juan</strong><div className="small">Zapas únicas, muy contento.</div></div>
            </>
          )}
        </div>
      </section>

      <footer className="footer">
        © CMF Exclusive — Listo para Vender. Pega tus 3 tokens en Vercel.
      </footer>
    </div>
  )
}
