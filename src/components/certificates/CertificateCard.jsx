import React, { useState, useRef, useEffect } from 'react';
import {
  ExpandIcon,
  ExternalLinkIcon,
  ThreeDotsIcon,
  CopyIcon,
} from '../common/Icons';
import './CertificateCard.css';

export default function CertificateCard({ certificate, onPreview }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const menuRef = useRef(null);

  const isExternalVerification =
    certificate.credentialUrl && certificate.credentialUrl.startsWith('http');

  // Close dropdown menu on outside click or Escape key
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const handleCopyId = () => {
    if (certificate.credentialId) {
      navigator.clipboard.writeText(certificate.credentialId);
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
        setMenuOpen(false);
      }, 1400);
    }
  };

  return (
    <article className="cert-card" aria-labelledby={`cert-title-${certificate.id}`}>
      {/* Top Header: Title on Left, 3 Dots Menu on Right */}
      <div className="cert-card-header">
        <h3 id={`cert-title-${certificate.id}`} className="cert-card-title">
          {certificate.title}
        </h3>

        {/* 3-Dots Action Menu */}
        <div className="cert-card-menu-wrap" ref={menuRef}>
          <button
            type="button"
            className="cert-card-dots-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={`Options for ${certificate.title}`}
            aria-expanded={menuOpen}
            aria-haspopup="true"
          >
            <ThreeDotsIcon size={18} />
          </button>

          {menuOpen && (
            <div className="cert-card-dropdown" role="menu">
              {onPreview && (
                <button
                  type="button"
                  className="cert-dropdown-item"
                  onClick={() => {
                    setMenuOpen(false);
                    onPreview(certificate);
                  }}
                  role="menuitem"
                >
                  <ExpandIcon size={14} />
                  <span>Preview Certificate</span>
                </button>
              )}

              {certificate.credentialId && (
                <button
                  type="button"
                  className="cert-dropdown-item"
                  onClick={handleCopyId}
                  role="menuitem"
                >
                  <CopyIcon size={14} />
                  <span>{copied ? 'Copied ID!' : 'Copy Credential ID'}</span>
                </button>
              )}

              {certificate.credentialUrl && (
                <a
                  href={certificate.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cert-dropdown-item"
                  role="menuitem"
                  onClick={() => setMenuOpen(false)}
                >
                  <ExternalLinkIcon size={14} />
                  <span>
                    {isExternalVerification
                      ? `Verify on ${certificate.issuer}`
                      : 'View Credential Document'}
                  </span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Date */}
      <div className="cert-card-date-row">
        <span className="cert-card-date">{certificate.issueDate}</span>
      </div>

      {/* Description */}
      <p className="cert-card-desc">{certificate.description}</p>

      {/* Skills */}
      {certificate.skills && certificate.skills.length > 0 && (
        <div className="cert-card-skills" aria-label="Skills assessed">
          {certificate.skills.map((skill) => (
            <span key={skill} className="cert-card-skill-tag">
              {skill}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
