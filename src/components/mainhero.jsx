import { usePendaftaran, formatTanggal, SERI } from "../lib/pendaftaran";

/**
 * Hero WECC — mengikuti dasbor IYSA (standar situs invensi, 2026-11-20):
 * tombol daftar aktif hanya saat togel "Pendaftaran Terbuka" dinyalakan,
 * tombol Guidebook muncul begitu guidebook DITERBITKAN dari dasbor.
 */
function MainHero() {
  const { memuat, identitas, keadaan, guidebook } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";
  const tutup = identitas?.pendaftaran_tutup;
  const buka = identitas?.pendaftaran_buka;

  return (
    <>
      <section className="mainhero-section">
        <div className="container px-5 py-6 py-xxl-10 ">
          <div className="row justify-content-md-center">
            <div className="content col-12 col-lg-9 col-xl-7 col-xxl-6 text-center">
              <h1 className="display-3 fw-bold mb-3" style={{ textShadow: "0 2px 10px rgba(0,0,0,.9), 0 0 2px #000" }}>
                {/* Judul tetap pendek di semua keadaan — "COMING SOON WECC 2027" terlipat
                    tiga baris di ponsel dan menimpa gambar latar. Status di baris sendiri. */}
                WECC {tahun}
              </h1>
              <p className="lead">
                World Economics Challenge and Competition (WECC) organized by the Indonesian Young Scientist Association (IYSA)
              </p>
              {keadaan === "buka" && tutup && (
                <p className="lead mb-4">Registration is open until {formatTanggal(tutup)}.</p>
              )}
              {!memuat && keadaan === "belum" && (
                <p className="lead mb-4">{buka ? `Registration opens on ${formatTanggal(buka)}.` : "Registration opens soon."}</p>
              )}
              {!memuat && keadaan === "tutup" && <p className="lead mb-4">Registration is closed.</p>}
              <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
                {keadaan === "buka" ? (
                  <a href="/homeregist" className="btn btn-action btn-lg px-4 gap-3">
                    Register Now
                  </a>
                ) : (
                  <span className="btn btn-action btn-lg px-4 gap-3 disabled" aria-disabled="true" style={{ pointerEvents: "none", opacity: 1 }}>
                    {memuat ? "Registration" : keadaan === "tutup" ? "Registration Closed" : "Coming Soon"}
                  </span>
                )}
                {guidebook && (
                  <a
                    href={guidebook.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-iysa-panduan={SERI}
                    className="btn btn-outline-light btn-lg px-4"
                  >
                    Guidebook
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default MainHero;
