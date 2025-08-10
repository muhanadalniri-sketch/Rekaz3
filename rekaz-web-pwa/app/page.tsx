export default function Page() {
  return (
    <main style={{maxWidth:900, margin:'0 auto', padding:'2rem'}}>
      <h1 style={{marginTop:0}}>Rekaz Web (PWA)</h1>
      <p>تم التجهيز للنشر على Vercel. يدعم العمل بدون نت (Service Worker + offline.html).</p>
      <ul>
        <li>جرب أفصل النت وشغّل الصفحة، ثم أعد التحميل — يعطيك صفحة Offline.</li>
        <li>حرّك ملفاتك هنا لاحقًا (لوحة، جداول، إلخ).</li>
      </ul>
    </main>
  );
}
