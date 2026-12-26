import { useEffect } from "react";
import { SITE_CONFIG } from "../config";

/**
 * Custom hook to update document title, meta description, and canonical link
 * Works seamlessly in client-side navigation.
 *
 * @param {string} title - Page title
 * @param {string} [description] - Meta description content
 * @param {string} [canonicalPath] - Relative URL path (e.g. "/collaborators")
 * @param {boolean} [noindex=false] - Whether to disallow indexing (e.g. 404 pages)
 */
function setMetaContent(selector, attrName, attrValue, content) {
  let tag = document.querySelector(selector);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

export function useDocumentTitle(title, description, canonicalPath, noindex = false) {
  useEffect(() => {
    if (typeof document === "undefined") return;

    if (title) {
      document.title = title;
      setMetaContent('meta[property="og:title"]', "property", "og:title", title);
      setMetaContent('meta[name="twitter:title"]', "name", "twitter:title", title);
    }

    if (description) {
      setMetaContent('meta[name="description"]', "name", "description", description);
      setMetaContent('meta[property="og:description"]', "property", "og:description", description);
      setMetaContent('meta[name="twitter:description"]', "name", "twitter:description", description);
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalPath) {
      const normalizedPath = canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`;
      const canonicalUrl = `${SITE_CONFIG.url}${normalizedPath}`;
      if (!canonicalLink) {
        canonicalLink = document.createElement("link");
        canonicalLink.setAttribute("rel", "canonical");
        document.head.appendChild(canonicalLink);
      }
      canonicalLink.setAttribute("href", canonicalUrl);
      setMetaContent('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    } else if (noindex && canonicalLink) {
      canonicalLink.remove();
    }

    let robotsMeta = document.querySelector('meta[name="robots"]');
    if (noindex) {
      if (!robotsMeta) {
        robotsMeta = document.createElement("meta");
        robotsMeta.setAttribute("name", "robots");
        document.head.appendChild(robotsMeta);
      }
      robotsMeta.setAttribute("content", "noindex, nofollow");
    } else if (robotsMeta && robotsMeta.getAttribute("content") === "noindex, nofollow") {
      robotsMeta.setAttribute("content", "index, follow");
    }
  }, [title, description, canonicalPath, noindex]);
}
