import React, { useState } from 'react';
import CertificateCard from '../../../components/certificates/CertificateCard';
import CertificateModal from '../../../components/certificates/CertificateModal';
import { CERTIFICATES_DATA } from '../../../data/certificatesData';
import { useDocumentTitle } from '../../../hooks';
import './CertificatesPage.css';

export default function CertificatesPage() {
  useDocumentTitle(
    "Certifications & Credentials | Nathaniel Faborada",
    "Verified role certifications, software engineering skills assessments, and internship completion credentials earned by Nathaniel Faborada.",
    "/certificates"
  );

  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div className="portfolio-certificates-page">
      <div
        className="app-container certificates-page-container"
        style={{
          paddingTop: 'clamp(24px, 3.5vw, 36px)',
          paddingBottom: 'clamp(48px, 6vw, 64px)',
        }}
      >
        {/* Certificates Grid */}
        <div className="certificates-grid">
          {CERTIFICATES_DATA.map((cert) => (
            <CertificateCard
              key={cert.id}
              certificate={cert}
              onPreview={(c) => setSelectedCert(c)}
            />
          ))}
        </div>

        {/* Full Certificate Lightbox Modal */}
        {selectedCert && (
          <CertificateModal
            certificate={selectedCert}
            onClose={() => setSelectedCert(null)}
          />
        )}
      </div>
    </div>
  );
}
