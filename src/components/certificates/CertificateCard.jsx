import React from 'react';
import {
  CheckBadgeIcon,
  CalendarIcon,
  ExpandIcon,
  ExternalLinkIcon,
} from '../common/Icons';
import './CertificateCard.css';

export default function CertificateCard({ certificate, onPreview }) {
  const isExternalVerification =
    certificate.credentialUrl && certificate.credentialUrl.startsWith('http');

  return (
    <article className="cert-card" aria-labelledby={`cert-title-${certificate.id}`}>
      {/* Left Column: Live iframe for HackerRank or interactive image thumbnail */}
      <div
        className={`cert-card-media-wrap ${certificate.iframeUrl ? 'has-iframe' : 'has-image'}`}
      >
        {certificate.iframeUrl ? (
          <iframe
            src={certificate.iframeUrl}
            title={`${certificate.title} certificate`}
            className="cert-card-iframe"
            loading="lazy"
          />
        ) : (
          <div
            className="cert-card-image-wrap"
            onClick={() => onPreview(certificate)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onPreview(certificate);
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
            <div className="cert-card-media-overlay" aria-hidden="true">
              <span className="cert-card-expand-badge">
                <ExpandIcon size={16} />
                <span>Click to Preview</span>
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Content Details */}
      <div className="cert-card-content">
        <div className="cert-card-top-row">
          <span className="cert-card-issuer">
            <CheckBadgeIcon size={14} className="cert-card-check-icon" />
            {certificate.issuer}
          </span>
          <span className="cert-card-category">{certificate.category}</span>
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

        {/* Action Controls */}
        <div className="cert-card-actions">
          <button
            type="button"
            className="cert-card-view-btn"
            onClick={() => onPreview(certificate)}
            aria-label={`Preview ${certificate.title} certificate`}
          >
            <ExpandIcon size={15} />
            <span>Preview Certificate</span>
          </button>

          {isExternalVerification && (
            <a
              href={certificate.credentialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cert-card-verify-btn"
              aria-label={`Verify ${certificate.title} on ${certificate.issuer}`}
            >
              <span>Verify</span>
              <ExternalLinkIcon size={13} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
