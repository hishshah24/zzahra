const produk = [
    {nama:"Jasa Desain Logo", img:"https://source.unsplash.com/400x300/?logo", link:"#"},
    {nama:"Jual Template Website", img:"https://source.unsplash.com/400x300/?website", link:"#"},
    {nama:"Jasa Social Media", img:"https://source.unsplash.com/400x300/?socialmedia", link:"#"},
    {nama:"Jual Ebook", img:"https://source.unsplash.com/400x300/?ebook", link:"#"},
    {nama:"Jasa SEO", img:"https://source.unsplash.com/400x300/?seo", link:"#"},
    {nama:"Dropshipping", img:"https://source.unsplash.com/400x300/?ecommerce", link:"#"},
    {nama:"Affiliate Marketing", img:"https://source.unsplash.com/400x300/?marketing", link:"#"},
    {nama:"Jasa Copywriting", img:"https://source.unsplash.com/400x300/?writing", link:"#"},
    {nama:"Jual Preset Foto", img:"https://source.unsplash.com/400x300/?photo", link:"#"},
    {nama:"Jasa Editing Video", img:"https://source.unsplash.com/400x300/?video", link:"#"},
    {nama:"Kursus Online", img:"https://source.unsplash.com/400x300/?onlinecourse", link:"#"},
    {nama:"Jasa UI/UX Design", img:"https://source.unsplash.com/400x300/?uiux", link:"#"},
    {nama:"Jual Script Coding", img:"https://source.unsplash.com/400x300/?coding", link:"#"},
    {nama:"Jasa Website", img:"https://source.unsplash.com/400x300/?webdeveloper", link:"#"},
    {nama:"Jual Plugin", img:"https://source.unsplash.com/400x300/?plugin", link:"#"},
    {nama:"Jasa Branding", img:"https://source.unsplash.com/400x300/?branding", link:"#"},
    {nama:"Jual Musik Digital", img:"https://source.unsplash.com/400x300/?music", link:"#"},
    {nama:"Jasa Voice Over", img:"https://source.unsplash.com/400x300/?voice", link:"#"},
    {nama:"Jual NFT Art", img:"https://source.unsplash.com/400x300/?nft", link:"#"},
    {nama:"Jasa Data Entry", img:"https://source.unsplash.com/400x300/?data", link:"#"},
    {nama:"Jual Domain", img:"https://source.unsplash.com/400x300/?domain", link:"#"},
    {nama:"Jasa Google Ads", img:"https://source.unsplash.com/400x300/?ads", link:"#"},
    {nama:"Jasa TikTok Marketing", img:"https://source.unsplash.com/400x300/?tiktok", link:"#"},
    {nama:"Jasa Instagram Growth", img:"https://source.unsplash.com/400x300/?instagram", link:"#"},
    {nama:"Jual Template CV", img:"https://source.unsplash.com/400x300/?resume", link:"#"},
    {nama:"Jasa Konsultan Bisnis", img:"https://source.unsplash.com/400x300/?business", link:"#"},
    {nama:"Jual Game Asset", img:"https://source.unsplash.com/400x300/?game", link:"#"},
    {nama:"Jasa Pembuatan App", img:"https://source.unsplash.com/400x300/?app", link:"#"},
    {nama:"Jual Stock Foto", img:"https://source.unsplash.com/400x300/?stockphoto", link:"#"},
    {nama:"Jasa AI Automation", img:"https://source.unsplash.com/400x300/?ai", link:"#"}
];

const container = document.getElementById("produkContainer");

produk.forEach(p => {
    container.innerHTML += `
    <div class="card">
        <img src="${p.img}">
        <div class="card-content">
            <h3>${p.nama}</h3>
            <p>Usaha digital profesional & terpercaya.</p>
            <a href="${p.link}" class="btn">Lihat Detail</a>
        </div>
    </div>
    `;
});
