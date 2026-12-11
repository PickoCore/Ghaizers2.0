
const EFFECTIVE_DATE = "21 Maret 2026";
const SITE = "optimizer.ghaa.my.id";

export default function PrivacyPolicy() {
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

        {/* Content */}
        <div className="legal-wrap">

          {/* Header */}
          <div>
            <div className="legal-kicker">Legal Document</div>
            <h1 className="legal-h1">Privacy Policy</h1>
            <p className="legal-sub">
              Kebijakan Privasi · {SITE} · Berlaku sejak {EFFECTIVE_DATE}
            </p>
          </div>

          {/* Lang toggle */}
          <div className="legal-tabs">
            <a href="#english" className="legal-tab">🇬🇧 English</a>
            <a href="#indonesia" className="legal-tab">🇮🇩 Indonesia</a>
          </div>

          {/* ── ENGLISH ── */}
          <section id="english" className="legal-section">
            <SectionBadge>English Version</SectionBadge>

            <H2>1. Overview</H2>
            <P>Ghaizers 2.0 is a free, browser-based Minecraft resource pack optimizer created by ghaa (KhaizenNomazen). We take your privacy seriously. This Privacy Policy explains what information is collected, how it is used, and your rights as a user.</P>

            <H2>2. Data We Do NOT Collect</H2>
            <P>The following data is never collected, stored, or transmitted to any server:</P>
            <ul className="legal-ul">
              <Li>Resource pack files you upload — all processing happens locally in your browser</Li>
              <Li>File contents, filenames, or pack metadata</Li>
              <Li>Personal identity information (name, email, address)</Li>
              <Li>Account credentials (there is no account system)</Li>
              <Li>Payment information (the Tool is completely free)</Li>
            </ul>

            <H2>3. Data We May Collect</H2>
            <H3>3.1 Analytics (Google Analytics)</H3>
            <P>We use Google Analytics to understand how users interact with the website. Google Analytics may collect:</P>
            <ul className="legal-ul">
              <Li>Pages visited and time spent on pages</Li>
              <Li>Browser type, operating system, and device type</Li>
              <Li>Approximate geographic location (country/city level)</Li>
              <Li>Referral sources (how you found the site)</Li>
            </ul>
            <P>This data is anonymous and aggregated. It does not identify you personally. You can opt out via <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="legal-link">Google Analytics Opt-out Browser Add-on</a>.</P>

            <H3>3.2 Cookies</H3>
            <P>Google Analytics uses cookies to distinguish users and sessions. You can disable cookies in your browser settings, though this may affect website functionality.</P>

            <H2>4. Third-Party Services</H2>
            <P>When you use the Badge Generator or Share features, you may be redirected to third-party platforms (Twitter/X, WhatsApp). Once you leave our website, their respective privacy policies apply. We are not responsible for the privacy practices of external platforms.</P>

            <H2>5. Data Storage & Security</H2>
            <P>Since all resource pack processing is done entirely in your browser (client-side), no file data is ever transmitted to or stored on our servers. Your files remain on your device at all times.</P>

            <H2>6. Children's Privacy</H2>
            <P>Ghaizers 2.0 does not knowingly collect personal data from children under 13 years of age. If you believe a child has provided personal information to us, please contact us so we can delete it.</P>

            <H2>7. Changes to This Policy</H2>
            <P>We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. Continued use of the Tool after changes are posted constitutes your acceptance of the revised policy.</P>

            <H2>8. Contact</H2>
            <P>For privacy-related questions or concerns, contact us at: <a href="https://github.com/KhaizenNomazen" target="_blank" rel="noopener noreferrer" className="legal-link">github.com/KhaizenNomazen</a></P>
          </section>

          <Divider />

          {/* ── INDONESIA ── */}
          <section id="indonesia" className="legal-section">
            <SectionBadge>Versi Indonesia</SectionBadge>

            <H2>1. Gambaran Umum</H2>
            <P>Ghaizers 2.0 adalah optimizer resource pack Minecraft berbasis browser yang dibuat oleh ghaa (KhaizenNomazen) dan tersedia secara gratis. Kami menghargai privasi kamu. Kebijakan Privasi ini menjelaskan informasi apa yang dikumpulkan, bagaimana digunakan, dan hak kamu sebagai pengguna.</P>

            <H2>2. Data yang TIDAK Kami Kumpulkan</H2>
            <P>Data berikut tidak pernah dikumpulkan, disimpan, atau dikirimkan ke server manapun:</P>
            <ul className="legal-ul">
              <Li>File resource pack yang kamu upload — semua pemrosesan terjadi di browser kamu</Li>
              <Li>Isi file, nama file, atau metadata pack</Li>
              <Li>Informasi identitas pribadi (nama, email, alamat)</Li>
              <Li>Kredensial akun (tidak ada sistem akun)</Li>
              <Li>Informasi pembayaran (Tool ini sepenuhnya gratis)</Li>
            </ul>

            <H2>3. Data yang Mungkin Kami Kumpulkan</H2>
            <H3>3.1 Analitik (Google Analytics)</H3>
            <P>Kami menggunakan Google Analytics untuk memahami bagaimana pengguna berinteraksi dengan website. Google Analytics dapat mengumpulkan:</P>
            <ul className="legal-ul">
              <Li>Halaman yang dikunjungi dan durasi kunjungan</Li>
              <Li>Jenis browser, sistem operasi, dan jenis perangkat</Li>
              <Li>Lokasi geografis perkiraan (tingkat negara/kota)</Li>
              <Li>Sumber referral (bagaimana kamu menemukan situs ini)</Li>
            </ul>
            <P>Data ini bersifat anonim dan teragregasi. Kamu dapat memilih keluar melalui <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer" className="legal-link">Google Analytics Opt-out Browser Add-on</a>.</P>

            <H3>3.2 Cookie</H3>
            <P>Google Analytics menggunakan cookie untuk membedakan pengguna dan sesi. Kamu dapat menonaktifkan cookie di pengaturan browser, meskipun hal ini dapat memengaruhi fungsionalitas website.</P>

            <H2>4. Layanan Pihak Ketiga</H2>
            <P>Saat kamu menggunakan fitur Badge Generator atau Share, kamu mungkin diarahkan ke platform pihak ketiga (Twitter/X, WhatsApp). Begitu kamu meninggalkan website kami, kebijakan privasi platform masing-masing berlaku.</P>

            <H2>5. Penyimpanan & Keamanan Data</H2>
            <P>Karena semua pemrosesan resource pack dilakukan sepenuhnya di browser kamu (client-side), tidak ada data file yang pernah dikirim ke atau disimpan di server kami. File kamu tetap berada di perangkat kamu setiap saat.</P>

            <H2>6. Privasi Anak-Anak</H2>
            <P>Ghaizers 2.0 tidak secara sengaja mengumpulkan data pribadi dari anak-anak di bawah 13 tahun.</P>

            <H2>7. Perubahan Kebijakan Ini</H2>
            <P>Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan diposting di halaman ini dengan tanggal berlaku yang diperbarui.</P>

            <H2>8. Kontak</H2>
            <P>Untuk pertanyaan atau kekhawatiran terkait privasi, hubungi kami di: <a href="https://github.com/KhaizenNomazen" target="_blank" rel="noopener noreferrer" className="legal-link">github.com/KhaizenNomazen</a></P>
          </section>

        </div>

        {/* Footer */}
        <div className="legal-foot">
          © 2025–2026 ghaa (KhaizenNomazen) · <a href="/terms">Terms of Service</a> · <a href="/">optimizer.ghaa.my.id</a>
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
