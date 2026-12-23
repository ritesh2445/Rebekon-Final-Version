import React, { useState, useEffect } from 'react';
import { X, Download, FileText, Check } from 'lucide-react';
import { CERTIFICATIONS, NAICS_CODES, SITE_CONFIG } from '../data/siteData';

interface CapabilitiesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CapabilitiesModal: React.FC<CapabilitiesModalProps> = ({ isOpen, onClose }) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownload = () => {
    const content = `=====================================================
REBEKON CONSULTING LLC — CAPABILITIES STATEMENT
"${SITE_CONFIG.tagline}"
"${SITE_CONFIG.positioningLine}"
=====================================================

FOUNDER & PRINCIPAL:
${SITE_CONFIG.founder} ${SITE_CONFIG.pronouns}
Address: ${SITE_CONFIG.address}
Phone: ${SITE_CONFIG.phoneFormatted}
Email: ${SITE_CONFIG.email}
Website: ${SITE_CONFIG.website}

COMPANY PROFILE:
Founded in ${SITE_CONFIG.foundedYear}, Rebekon Consulting LLC is a certified boutique consultancy specializing in Strategic AI Planning and Execution, Health Equity & Clinical Trials Consultation, and Workplace DEIB from the Bathroom to the Boardroom — built on 30+ years of Fortune 100 enterprise consulting experience.

CORE COMPETENCIES:
1. Strategic AI Planning & Execution (Humanizing Business)
   - Ethical AI/ML integration, bias mitigation & hallucination minimization
   - Regaining business value by focusing on human value with diverse teams

2. Health Equity & Inclusive Clinical Trials (Humanizing Healthcare)
   - Gender-Affirming Care consultation for LGBTQ+ and intersex patients
   - Diversity in Clinical Trials protocol design, decentralized trials & RWD
   - SOGI & disability data collection across Providers, Payors, Pharma & Policymakers

3. Workplace Diversity & Inclusion Consulting (Humanizing Workplace)
   - Behavioral, structural, and operational DEI gap assessments
   - "From the Bathroom to the Boardroom" People, Processes & IT transformation
   - Transgender & Gender-Diverse (TGI) policy & transition guidelines

GOVERNMENT & CORPORATE CERTIFICATIONS:
${CERTIFICATIONS.map((c) => `- ${c.name}: ${c.code}`).join('\n')}

PRIMARY NAICS CODES:
${NAICS_CODES.map((n) => `- ${n.code}: ${n.name}`).join('\n')}

© Rebekon Consulting LLC. All rights reserved.
`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Rebekon_Consulting_Capabilities_Statement.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1221]/80 backdrop-blur-sm overscroll-contain"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-white text-[#0B1221] rounded-lg shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-[#EB008B] text-white flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#007BB5] block">
                Official Procurement Documentation
              </span>
              <h3 className="font-bold text-[#0B1221] text-lg sm:text-xl">
                Rebekon Capabilities Statement
              </h3>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-md text-[#162238] hover:text-[#0B1221] hover:bg-slate-200/70 flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div
          data-lenis-prevent
          onWheel={(e) => e.stopPropagation()}
          className="p-6 sm:p-8 overflow-y-auto overscroll-contain space-y-6 text-xs sm:text-sm text-[#162238]"
        >
          <div className="p-4 rounded-2xl bg-[#F6F9FC] border border-[#DCE6F2]">
            <h4 className="font-bold text-[#050C1D] text-sm mb-1">Company Profile</h4>
            <p className="leading-relaxed">
              Founded in 2018 by <strong>Celia Sandhya Daniels</strong>, <strong>Rebekon Consulting LLC</strong> is a certified enterprise consultancy specializing in Strategic AI Planning, Health Equity, Clinical Trials Inclusion, and TGI Workplace Policy.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#F00090] mb-3">
              Government &amp; Corporate Accreditations
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.name}
                  className="p-3 rounded-xl border border-[#DCE6F2] bg-white flex items-center justify-between gap-2"
                >
                  <span className="font-semibold text-[#050C1D]">{cert.name}</span>
                  <span className="font-mono text-[11px] font-bold text-[#0086C4] shrink-0">{cert.code}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-[#0086C4] mb-3">
              NAICS Classification Codes
            </h4>
            <div className="space-y-1.5">
              {NAICS_CODES.map((item) => (
                <div
                  key={item.code}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-[#F6F9FC] border border-[#DCE6F2] text-xs"
                >
                  <span className="font-mono font-bold text-[#F00090] bg-white px-2.5 py-0.5 rounded-lg border border-[#DCE6F2]">
                    {item.code}
                  </span>
                  <span className="text-[#050C1D]">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-[#162238]">
            {downloadSuccess ? (
              <span className="text-[#EB008B] font-bold flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Capabilities Statement Downloaded
              </span>
            ) : (
              <span>Includes Federal NAICS &amp; Supplier Diversity Credentials</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="btn-pink text-xs cursor-pointer"
          >
            <span>Download Statement</span>
            <Download className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CapabilitiesModal;
