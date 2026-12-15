import React from "react";
import { Helmet } from "@dr.pogodin/react-helmet";
import { useLocation } from "react-router-dom";
import { canonicalPath, SITE_URL } from "../seo/site.js";

export default function PageMeta({ title, description }) {
  const { pathname } = useLocation();
  const path = canonicalPath(pathname);
  const crumbs = [["Inicio", "/"]];
  if (path.startsWith("/blog/") && path !== "/blog/") crumbs.push(["Textos clínicos", "/blog/"]);
  crumbs.push([title.split(" | ")[0].replace(/ — Nicolás Quiroga.*$/, ""), path]);
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, route], i) => ({
      "@type": "ListItem", position: i + 1, name, item: SITE_URL + route,
    })),
  };

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {path !== "/" && <script type="application/ld+json">{JSON.stringify(breadcrumbs)}</script>}
    </Helmet>
  );
}
