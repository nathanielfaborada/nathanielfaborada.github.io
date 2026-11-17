import React, { useEffect } from 'react';
import { TimesIcon, ExternalLinkIcon, CheckBadgeIcon } from '../common/Icons';
import './CertificateModal.css';

export default function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null;

  // Handle Escape key and body scroll lock
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.documentElement.classList.add('certificate-modal-open');
    document.body.classList.add('certificate-modal-open');
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.documentElement.classList.remove('certificate-modal-open');
      document.body.classList.remove('certificate-modal-open');
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div
      className="cert-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cert-modal-title"
    >
      <div
        className="cert-modal-container"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="cert-modal-header">
          <div className="cert-modal-title-wrap">
            <span className="cert-modal-badge">
              <CheckBadgeIcon size={14} className="cert-badge-icon" />
              {certificate.issuer}
            </span>
            <h2 id="cert-modal-title" className="cert-modal-title">
              {certificate.title}
            </h2>
          </div>
          <button
            type="button"
            className="cert-modal-close-btn"
            onClick={onClose}
            aria-label="Close certificate preview"
          >
            <TimesIcon size={20} />
          </button>
        </div>

        <div className="cert-modal-body">
          {certificate.iframeUrl ? (
            <iframe
              src={certificate.iframeUrl}
              title={`${certificate.title} - ${certificate.issuer}`}
              className="cert-modal-iframe"
              loading="lazy"
            />
          ) : (
            <img
              src={certificate.imageUrl}
              alt={`${certificate.title} - ${certificate.issuer}`}
              className="cert-modal-image"
            />
          )}
        </div>

        <div className="cert-modal-footer">
          <div className="cert-modal-meta">
            <span className="cert-modal-date">Issued: {certificate.issueDate}</span>
            {certificate.credentialId && (
              <span className="cert-modal-id">ID: {certificate.credentialId}</span>
            )}
          </div>
          {certificate.credentialUrl && certificate.credentialUrl.startsWith('http') && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-modal-verify-btn"
            >
              <span>Verify on {certificate.issuer}</span>
              <ExternalLinkIcon size={14} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
