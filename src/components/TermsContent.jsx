
const EFFECTIVE_DATE = "21 Maret 2026";
const SITE = "optimizer.ghaa.my.id";

export default function TermsOfService() {
  return (
    <>

      <div className="legal-page">

        {/* Navbar minimal */}
        <nav className="legal-nav">
          <a className="legal-brand" href="/">
            <span className="legal-mark">G</span>
            GHAIZERS
          </a>
          <a className="legal-back" href="/">← Kembali</a>
        </nav>

        <div className="legal-wrap">

          {/* Header */}
          <div>
            <div className="legal-kicker">Legal Document</div>
            <h1 className="legal-h1">Terms of Service</h1>
            <p className="legal-sub">
              Syarat & Ketentuan Layanan · {SITE} · Berlaku sejak {EFFECTIVE_DATE}
            </p>
          </div>

          {/* Warning box */}
          <div className="legal-warn">
            ⚠️ <strong>PERINGATAN:</strong> Menjual, mendistribusikan, atau mengklaim kepemilikan Ghaizers 2.0 tanpa izin tertulis dari ghaa (KhaizenNomazen) adalah pelanggaran hukum yang dapat dikenakan sanksi pidana berdasarkan UU Hak Cipta No. 28 Tahun 2014.
          </div>

          {/* Lang toggle */}
          <div className="legal-tabs">
            <a href="#english" className="legal-tab">🇬🇧 English</a>
            <a href="#indonesia" className="legal-tab">🇮🇩 Indonesia</a>
          </div>

          {/* ── ENGLISH ── */}
          <section id="english" className="legal-section">
            <SectionBadge>English Version</SectionBadge>

            <H2>1. Acceptance of Terms</H2>
            <P>By accessing or using Ghaizers 2.0 ("the Tool") available at optimizer.ghaa.my.id, you agree to be bound by these Terms of Service. If you do not agree, please do not use the Tool.</P>

            <H2>2. Description of Service</H2>
            <P>Ghaizers 2.0 is a free, browser-based Minecraft resource pack optimizer. It processes resource pack files locally in your browser to reduce file size through PNG compression, JSON minification, OGG metadata removal, and other optimization techniques. No files are uploaded to any server.</P>

            <H2>3. Free Use</H2>
            <P>Ghaizers 2.0 is provided completely free of charge for:</P>
            <ul className="legal-ul">
              <Li>Personal use</Li>
              <Li>Non-commercial community use (including Minecraft servers)</Li>
              <Li>Modification with proper credit attribution</Li>
            </ul>
            <P>There is no premium tier, no subscription, and no payment required. If anyone charges you for access to this Tool, that is a scam — please report it to us.</P>

            <H2>4. Prohibited Activities</H2>
            <P>You agree NOT to:</P>
            <ul className="legal-ul">
              <Li>Sell, resell, or commercially distribute the Tool or its output without written permission from ghaa (KhaizenNomazen)</Li>
              <Li>Remove, alter, or obscure any copyright notices or credits embedded in the Tool</Li>
              <Li>Claim ownership of the Tool or present it as your own creation</Li>
              <Li>Use the Tool for any illegal purpose</Li>
              <Li>Use automated scripts to overload or abuse the service</Li>
            </ul>

            <H2>5. Intellectual Property</H2>
            <P>Ghaizers 2.0 and all its components are protected under:</P>
            <ul className="legal-ul">
              <Li>Indonesian Copyright Law No. 28 of 2014 (Undang-Undang Hak Cipta No. 28 Tahun 2014)</Li>
              <Li>The Berne Convention for the Protection of Literary and Artistic Works</Li>
              <Li>The WIPO Copyright Treaty</Li>
            </ul>
            <P>Unauthorized commercial use may result in criminal penalties of up to 10 years imprisonment and fines up to Rp 4,000,000,000 under Indonesian law.</P>

            <H2>6. Disclaimer of Warranties</H2>
            <P>The Tool is provided "as is" without warranty of any kind. We strongly recommend keeping backups of your original resource pack files before optimization.</P>

            <H2>7. Limitation of Liability</H2>
            <P>To the fullest extent permitted by applicable law, ghaa (KhaizenNomazen) shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Tool, including but not limited to loss of data or corruption of resource packs.</P>

            <H2>8. Third-Party Content</H2>
            <P>Minecraft is a trademark of Mojang AB / Microsoft Corporation. Ghaizers 2.0 is an independent tool and is not affiliated with, endorsed by, or sponsored by Mojang or Microsoft.</P>

            <H2>9. Changes to Terms</H2>
            <P>We reserve the right to modify these Terms of Service at any time. Continued use after changes are posted constitutes acceptance of the revised terms.</P>

            <H2>10. Governing Law</H2>
            <P>These Terms shall be governed by and construed in accordance with the laws of the Republic of Indonesia.</P>

            <H2>11. Contact</H2>
            <P>For questions about these Terms: <a href="https://github.com/KhaizenNomazen" target="_blank" rel="noopener noreferrer" className="legal-link">github.com/KhaizenNomazen</a></P>
          </section>

          <Divider />

          {/* ── INDONESIA ── */}
          <section id="indonesia" className="legal-section">
            <SectionBadge>Versi Indonesia</SectionBadge>

            <H2>1. Penerimaan Syarat</H2>
            <P>Dengan mengakses atau menggunakan Ghaizers 2.0 ("Tool") yang tersedia di optimizer.ghaa.my.id, kamu setuju untuk terikat oleh Syarat & Ketentuan ini. Jika tidak setuju, harap jangan gunakan Tool ini.</P>

            <H2>2. Deskripsi Layanan</H2>
            <P>Ghaizers 2.0 adalah optimizer resource pack Minecraft berbasis browser yang gratis. Tool memproses file secara lokal di browser kamu — tidak ada file yang diunggah ke server manapun.</P>

            <H2>3. Penggunaan Gratis</H2>
            <P>Ghaizers 2.0 disediakan sepenuhnya gratis untuk:</P>
            <ul className="legal-ul">
              <Li>Penggunaan pribadi</Li>
              <Li>Penggunaan komunitas non-komersial (termasuk server Minecraft)</Li>
              <Li>Modifikasi dengan tetap mencantumkan kredit yang tepat</Li>
            </ul>
            <P>Tidak ada tier premium, tidak ada langganan, dan tidak diperlukan pembayaran. Jika ada yang memungut biaya untuk akses ke Tool ini, itu adalah penipuan — harap laporkan kepada kami.</P>

            <H2>4. Aktivitas yang Dilarang</H2>
            <P>Kamu setuju untuk TIDAK:</P>
            <ul className="legal-ul">
              <Li>Menjual, menjual kembali, atau mendistribusikan Tool secara komersial tanpa izin tertulis dari ghaa (KhaizenNomazen)</Li>
              <Li>Menghapus, mengubah, atau menyembunyikan pemberitahuan hak cipta atau kredit yang tertanam dalam Tool</Li>
              <Li>Mengklaim kepemilikan Tool atau mempresentasikannya sebagai karya sendiri</Li>
              <Li>Menggunakan Tool untuk tujuan ilegal apapun</Li>
              <Li>Menggunakan skrip otomatis untuk membebani atau menyalahgunakan layanan</Li>
            </ul>

            <H2>5. Kekayaan Intelektual</H2>
            <P>Ghaizers 2.0 dilindungi oleh:</P>
            <ul className="legal-ul">
              <Li>Undang-Undang Hak Cipta No. 28 Tahun 2014 (Indonesia)</Li>
              <Li>Konvensi Berne untuk Perlindungan Karya Sastra dan Seni</Li>
              <Li>WIPO Copyright Treaty</Li>
            </ul>
            <P>Pelanggaran dapat mengakibatkan hukuman pidana hingga 10 tahun penjara dan denda hingga Rp 4.000.000.000 berdasarkan hukum Indonesia.</P>

            <H2>6. Penyangkalan Garansi</H2>
            <P>Tool disediakan "sebagaimana adanya" tanpa jaminan apapun. Kami sangat menyarankan untuk menyimpan backup file resource pack asli sebelum optimasi.</P>

            <H2>7. Batasan Tanggung Jawab</H2>
            <P>Sejauh diizinkan oleh hukum yang berlaku, ghaa (KhaizenNomazen) tidak bertanggung jawab atas kerusakan tidak langsung, insidental, atau konsekuensial yang timbul dari penggunaan Tool.</P>

            <H2>8. Konten Pihak Ketiga</H2>
            <P>Minecraft adalah merek dagang dari Mojang AB / Microsoft Corporation. Ghaizers 2.0 adalah tool independen dan tidak berafiliasi dengan Mojang atau Microsoft.</P>

            <H2>9. Perubahan Syarat</H2>
            <P>Kami berhak mengubah Syarat & Ketentuan ini kapan saja. Penggunaan yang berlanjut setelah perubahan diposting merupakan penerimaan syarat yang direvisi.</P>

            <H2>10. Hukum yang Berlaku</H2>
            <P>Syarat ini diatur oleh hukum Republik Indonesia.</P>

            <H2>11. Kontak</H2>
            <P>Untuk pertanyaan: <a href="https://github.com/KhaizenNomazen" target="_blank" rel="noopener noreferrer" className="legal-link">github.com/KhaizenNomazen</a></P>
          </section>

        </div>

        {/* Footer */}
        <div className="legal-foot">
          © 2025–2026 ghaa (KhaizenNomazen) · <a href="/privacy">Privacy Policy</a> · <a href="/">optimizer.ghaa.my.id</a>
        </div>
      </div>
    </>
  );
}

/* ── Sub-components ── */
function SectionBadge({ children }) {
  return <div className="legal-badge">{children}</div>;
}

function H2({ children }) {
  return <h2 className="legal-h2">{children}</h2>;
}

function H3({ children }) {
  return <h3 className="legal-h3">{children}</h3>;
}

function P({ children }) {
  return <p className="legal-p">{children}</p>;
}

function Li({ children }) {
  return <li className="legal-li">{children}</li>;
}

function Divider() {
  return <div className="legal-divider" />;
}
