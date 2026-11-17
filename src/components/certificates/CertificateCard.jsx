import React, { useState, useRef, useEffect } from 'react';
import {
  CheckBadgeIcon,
  CalendarIcon,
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
      {/* Left Column: Enlarged Certificate Image */}
      <div
        className="cert-card-media-wrap"
        onClick={() => onPreview && onPreview(certificate)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            if (onPreview) onPreview(certificate);
          }
        }}
        aria-label={`View full certificate for ${certificate.title}`}
      >
        <img
          src={certificate.imageUrl}
          alt={`Certificate preview for ${certificate.title}`}
          className="cert-card-image"
          loading="lazy"
        />
      </div>

      {/* Right Column: Content Details */}
      <div className="cert-card-content">
        <div className="cert-card-top-row">
          <div className="cert-card-issuer-group">
            <span className="cert-card-issuer">
              <CheckBadgeIcon size={14} className="cert-card-check-icon" />
              {certificate.issuer}
            </span>
            <span className="cert-card-category">{certificate.category}</span>
          </div>

          {/* 3-Dots Action Menu at Top Right */}
          <div className="cert-card-menu-container" ref={menuRef}>
            <button
              type="button"
              className="cert-card-dots-btn"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={`More options for ${certificate.title}`}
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
                    <span>View Fullscreen</span>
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

                {isExternalVerification && (
                  <a
                    href={certificate.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cert-dropdown-item"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                  >
                    <ExternalLinkIcon size={14} />
                    <span>Verify on {certificate.issuer}</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        <h3 id={`cert-title-${certificate.id}`} className="cert-card-title">
          {certificate.title}
        </h3>

        <div className="cert-card-meta-row">
          <span className="cert-card-meta-item">
            <CalendarIcon size={13} />
            <span>{certificate.issueDate}</span>
          </span>
          {certificate.credentialId && (
            <span className="cert-card-meta-id">
              ID: {certificate.credentialId}
            </span>
          )}
        </div>

        <p className="cert-card-desc">{certificate.description}</p>

        {certificate.skills && certificate.skills.length > 0 && (
          <div className="cert-card-skills" aria-label="Skills assessed">
            {certificate.skills.map((skill) => (
              <span key={skill} className="cert-card-skill-tag">
                {skill}
              </span>
            ))}
          </div>
        )}

        {/* Action Controls: Verify Credential Button (No View Certificate button) */}
        <div className="cert-card-actions">
          {isExternalVerification ? (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card-verify-btn"
              aria-label={`Verify ${certificate.title} on ${certificate.issuer}`}
            >
              <span>Verify Credential</span>
              <ExternalLinkIcon size={14} />
            </a>
          ) : (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card-verify-btn"
              aria-label={`View ${certificate.title} credential`}
            >
              <span>View Credential Document</span>
              <ExternalLinkIcon size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
