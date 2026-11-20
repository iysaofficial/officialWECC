import { useEffect } from "react";
import Navigation from "../../components/navigation";
import Footer from "../../components/footer";
import { usePendaftaran, pasangFormulir, formatTanggal, SERI } from "../../lib/pendaftaran";

/**
 * Halaman pendaftaran WECC — standar situs invensi IYSA (2026-11-20).
 * Saat togel "Pendaftaran Terbuka" di dasbor menyala, formulir dasbor
 * (embed/daftar.js) dipasang di sini; tim, anggota, pembimbing, dan tagihan
 * langsung tercatat di dasbor. Selama tertutup, yang tampil keterangan.
 * Menggantikan formulir Google Apps Script lama (/homeindo, /indoonline, …).
 */
function HomeRegist() {
  const { memuat, identitas, keadaan, guidebook } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";

  useEffect(() => {
    if (keadaan === "buka") pasangFormulir();
  }, [keadaan]);

  const keterangan =
    keadaan === "belum"
      ? `Registration for WECC ${tahun} is not open yet${identitas?.pendaftaran_buka ? ` — it opens on ${formatTanggal(identitas.pendaftaran_buka)}` : ""}. Please check back later.`
      : keadaan === "tutup" && identitas
        ? "Registration for this edition has closed. Follow @iysa_official on Instagram for the next edition."
        : `Registration for WECC ${tahun} will open soon. Follow @iysa_official on Instagram for the announcement.`;

  return (
    <>
      <Navigation />
      <div className="page-header text-center">
        <div className="divider"></div>
        <h1>Registration</h1>
        <a href="/">Home</a>
      </div>
      <section className="homeregist-section">
        <div className="container py-5" style={{ maxWidth: 960 }}>
          <div className="text-center mb-4">
            <h1 className="mx-auto">{keadaan === "buka" ? `REGISTER FOR WECC ${tahun}` : `WECC ${tahun} REGISTRATION`}</h1>
          </div>
          {memuat ? (
            <p className="text-center">Loading registration information…</p>
          ) : keadaan === "buka" ? (
            <div data-iysa-daftar="wecc" data-iysa-bahasa="en" />
          ) : (
            <div className="text-center">
              <p className="lead">{keterangan}</p>
              <div className="d-flex flex-wrap gap-2 justify-content-center mt-3">
                {guidebook && (
                  <a className="btn btn-action" href={guidebook.url} target="_blank" rel="noreferrer" data-iysa-panduan={SERI}>
                    Guidebook
                  </a>
                )}
                <a className="btn btn-action" href="https://instagram.com/iysa_official" target="_blank" rel="noreferrer">
                  @iysa_official
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}

export default HomeRegist;
