import React, { useEffect, useState } from "react";
import "../assets/css/styles.css";
import { usePendaftaran, SERI } from "../lib/pendaftaran";

function Navigation() {
  const [isSticky, setIsSticky] = useState(false);
  /* Guidebook + pendaftaran mengikuti dasbor IYSA (2026-11-20). */
  const { identitas, keadaan, guidebook } = usePendaftaran();
  const tahun = identitas?.tahun ?? "2027";

  useEffect(() => {
    const handleScroll = () => {
      const navHeaderHeight =
        document.querySelector(".nav-header").offsetHeight;
      if (window.scrollY > navHeaderHeight) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <section className="navigation">
        <div className="nav-header bg-light">
          <div className="container-fluid">
            <div className="d-flex justify-content-between align-items-center">
              <div className="p-2">
                <a className="navbar-brand" href="#">
                  <img
                    src="./assets/logo/wecc-nobackground.png"
                    height="100"
                    alt=""
                  />
                </a>
              </div>
              <div className="media-icons">
                <a
                  href="https://www.facebook.com/profile.php?id=100063979907207"
                  target="_blank"
                >
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a
                  href="https://www.instagram.com/iysa_official/?hl=id"
                  target="_blank"
                >
                  <i className="fab fa-instagram"></i>
                </a>
                <a href="https://www.youtube.com/@IYSAOfficial" target="_blank">
                  <i className="fab fa-youtube"></i>
                </a>
                <a href="https://www.tiktok.com/@iysa.official" target="_blank">
                  <i className="fab fa-tiktok"></i>
                </a>
                <a
                  href="https://www.linkedin.com/company/indonesian-young-scientist-association-iysa"
                  target="_blank"
                >
                  <i className="fab fa-linkedin"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className={`nav-bottom fontStyle2 ${isSticky ? "sticky" : ""}`}>
          <button
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#bottomNavbar"
            className="btn w-100 d-lg-none d-md-none d-sm-block d-xs-block rounded-0 p-2"
          >
            <i className="fas fa-bars me-2"></i> Menu
          </button>
          <div className="collapse navbar-collapse px-2" id="bottomNavbar">
            <div className="container-fluid">
              <div
                className="d-flex justify-content-between align-items-center"
                id="removeFlex"
              >
                <div className="flex-grow-1">
                  <a href="/" className="d-inline-block customNav">
                    Home
                  </a>
                  {keadaan === "buka" && (
                    <a href="/homeregist" className="d-inline-block customNav">
                      Registration
                    </a>
                  )}
                  <a className="dropdown d-inline-block">
                    <button
                      className="btn btn-secondary dropdown-toggle customNav"
                      type="button"
                      data-bs-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      Guidebook
                    </button>
                    <div className="dropdown-menu">
                      {guidebook ? (
                        <a href={guidebook.url} target="_blank" rel="noreferrer" data-iysa-panduan={SERI} className="dropdown-item">
                          Guidebook WECC {tahun}
                        </a>
                      ) : (
                        <span className="dropdown-item disabled">Guidebook WECC {tahun} (coming soon)</span>
                      )}
                      {identitas && (
                        <a href="#terms" data-iysa-panduan={SERI} data-iysa-panduan-jenis="tnc" className="dropdown-item">
                          Terms &amp; Conditions
                        </a>
                      )}
                    </div>
                  </a>
                  <a href="/lowtahun" className="d-inline-block customNav">
                    List of Winners
                  </a>
                  <a className="dropdown d-inline-block">
                    <button
                      className="btn btn-secondary dropdown-toggle customNav"
                      type="button"
                      id="dropdownMenuButton"
                      data-bs-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      Media
                    </button>
                    <div
                      className="dropdown-menu"
                      aria-labelledby="dropdownMenuButton"
                    >
                      <a href="/listnews" className="dropdown-item">
                        News from Media
                      </a>
                      <a
                        href="https://drive.google.com/file/d/1bsNac2XmMuUgIoC79u0N8cBlOUuz-2r5/view?usp=sharing"
                        target="_blank"
                        className="dropdown-item"
                      >
                        Press Release 2026
                      </a>
                      <a
                        href="https://drive.google.com/file/d/115ioYB9Yi-oLTRBO2GysgJIoxS_mgI5u/view?usp=sharing"
                        target="_blank"
                        className="dropdown-item"
                      >
                        Press Release 2025
                      </a>
                      <a
                        href="https://drive.google.com/file/d/1P4ixNHugzJRlb77IjBGHCGyyA8Bxds9E/view?usp=sharing"
                        target="_blank"
                        className="dropdown-item"
                      >
                        Press Release 2024
                      </a>
                    </div>
                  </a>
                  <a className="dropdown d-inline-block">
                    <button
                      className="btn btn-secondary dropdown-toggle customNav"
                      type="button"
                      id="dropdownMenuButton"
                      data-bs-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      Curation
                    </button>
                    <div
                      className="dropdown-menu"
                      aria-labelledby="dropdownMenuButton"
                    >
                      <a href="https://drive.google.com/drive/folders/1lfUjHXhc3okNws3wkPLPd3Oxw8FNTJc3?usp=sharing" target="_blank" className="dropdown-item">
                        Curation 2026
                      </a>
                      <a href="https://drive.google.com/drive/folders/1aeCaOZxQm9iBrve-AQmVzvY1LJOsPC_X?usp=sharing" target="_blank" className="dropdown-item">
                        Curation 2025
                      </a>
                    </div>
                  </a>
                  <a href="/Poster" className="d-inline-block customNav">
                    Poster Layout
                  </a>
                  <a className="dropdown d-inline-block">
                    <button
                      className="btn btn-secondary dropdown-toggle customNav"
                      type="button"
                      id="dropdownMenuButton"
                      data-bs-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      Gallery
                    </button>
                    <div
                      className="dropdown-menu"
                      aria-labelledby="dropdownMenuButton"
                    >
                      <a
                        className="dropdown-item"
                        href="https://drive.google.com/drive/folders/1JpeJgFg2epuc6RzU9cAVMZw686GCpsfW?usp=sharing"
                        target="_blank"
                      >
                        2026
                      </a>

                      <a
                        className="dropdown-item"
                        href="https://drive.google.com/drive/folders/1hGC7x3E8gU_achrZ-J0u52uSR2G5R5BL?usp=sharing"
                        target="_blank"
                      >
                        2025
                      </a>
                      
                      <a
                        className="dropdown-item"
                        href="https://drive.google.com/drive/folders/1QGL9JxavpwplBKO-NNhHrDg3wjPaGBUG?usp=sharing"
                        target="_blank"
                      >
                        2024
                      </a>
                    </div>
                  </a>
                  <a className="dropdown d-inline-block">
                    <button
                      className="btn btn-secondary dropdown-toggle customNav"
                      type="button"
                      id="dropdownMenuButton"
                      data-bs-toggle="dropdown"
                      aria-haspopup="true"
                      aria-expanded="false"
                    >
                      Certificate
                    </button>
                    <div
                      className="dropdown-menu"
                      aria-labelledby="dropdownMenuButton"
                    >
                      <a
                        href="/cert2026"
                        className="dropdown-item"
                      >
                        Certificate Supervisor 2026
                      </a>
                      <a
                        href="https://drive.google.com/drive/folders/1LfAN1_1U9wAsjxp62HmAUBOM-C9UW-9y?usp=sharing"
                        target="_blank"
                        className="dropdown-item"
                      >
                        Certificate Supervisor 2025
                      </a>
                      <a
                        href="https://drive.google.com/drive/folders/1yB2PVbW9c5Uj_PGh1cxMoA9Y0JqHsbX3"
                        target="_blank"
                        className="dropdown-item"
                      >
                        Certificate Supervisor 2024
                      </a>
                    </div>
                  </a>
                  <a href="/faq" className="d-inline-block customNav">
                    FAQ
                  </a>
                  <a href="/contact" className="d-inline-block customNav">
                    Contact
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Navigation;
