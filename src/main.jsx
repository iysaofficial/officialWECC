import React from "react";
import ReactDOM from "react-dom";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Home from "./pages";
import ContactPage from "./pages/contactpages";
import Faq from "./pages/faq";
import PosterPage from "./pages/posterlayoutpages";
import Lowtahun from "./pages/low/lowtahun";
import Kategori24 from "./pages/low/2024/kategori24";
import Jenjangonl24 from "./pages/low/2024/jenjangonl24";
import Jenjangofl24 from "./pages/low/2024/jenjangofl24";
import Kategori25 from "./pages/low/2025/kategori25";
import Kategori26 from "./pages/low/2026/kategori26";
import Jenjangonl25 from "./pages/low/2025/jenjangonl25";
import Jenjangofl25 from "./pages/low/2025/jenjangofl25";
import Jenjangonl26 from "./pages/low/2026/jenjangonl26";
import Jenjangofl26 from "./pages/low/2026/jenjangofl26";
import ListNews from "./pages/news/listnews";

import HomeRegist from "./pages/registration/homeregist";
import Thankyou from "./pages/registration/thankyou";
import Cert2026 from "./pages/certificate/cert2026";

/*
 * Formulir Google Apps Script lama (/homeindo, /homeinter, /indoonline, …)
 * dialihkan ke /homeregist: pendaftaran kini lewat formulir dasbor IYSA.
 */
const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />
  },
  {
    path: "/contact",
    element: <ContactPage />
  },
  {
    path: "/faq",
    element: <Faq />
  },
  {
    path: "/poster",
    element: <PosterPage />
  },
  {
    path: "/lowtahun",
    element: <Lowtahun />
  },
  {
    path: "/kategori24",
    element: <Kategori24 />
  },
  {
    path: "/jenjangofl24",
    element: <Jenjangofl24 />
  },
  {
    path: "/jenjangonl24",
    element: <Jenjangonl24 />
  },
  {
    path: "/kategori25",
    element: <Kategori25 />
  },
  {
    path: "/kategori26",
    element: <Kategori26 />
  },
  {
    path: "/jenjangofl25",
    element: <Jenjangofl25 />
  },
  {
    path: "/jenjangonl25",
    element: <Jenjangonl25 />
  },
  {
    path: "/jenjangofl26",
    element: <Jenjangofl26 />
  },
  {
    path: "/jenjangonl26",
    element: <Jenjangonl26 />
  },
  {
    path: "/listnews",
    element: <ListNews />
  },
  {
    path: "/homeregist",
    element: <HomeRegist />
  },
  {
    path: "/homeindo",
    element: <Navigate to="/homeregist" replace />
  },
  {
    path: "/homeinter",
    element: <Navigate to="/homeregist" replace />
  },
  {
    path: "/indoonline",
    element: <Navigate to="/homeregist" replace />
  },
  {
    path: "/indooffline",
    element: <Navigate to="/homeregist" replace />
  },
  {
    path: "/interonline",
    element: <Navigate to="/homeregist" replace />
  },
  {
    path: "/interoffline",
    element: <Navigate to="/homeregist" replace />
  },
  {
    path: "/thankyou",
    element: <Thankyou />
  },
  {
    path: "/cert2026",
    element: <Cert2026 />
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);
