import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle2, ShieldCheck, Building, Award, Phone, Mail, MapPin, Check } from 'lucide-react';
import { SITE_CONFIG, CERTIFICATIONS, NAICS_CODES, SERVICES_INCLUDE } from '../data/siteData';

interface CapabilitiesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CapabilitiesModal: React.FC<CapabilitiesModalProps> = ({ isOpen, onClose }) => {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const handleDownload = () => {
    const content = `=====================================================
REBEKON CONSULTING LLC — CAPABILITIES STATEMENT
"Educate. Engage. Empower."
"Organizations to be truly inclusive — from the Bathroom to the Boardroom."
=====================================================

FOUNDER & PRINCIPAL:
Celia Sandhya Daniels (she/they)
Location: Thousand Oaks, California
Phone: 805 222 0502
Email: info@rebekon.com
Website: https://rebekon.com

COMPANY PROFILE:
Founded in 2018 in Thousand Oaks, CA, Rebekon Consulting LLC is a boutique DEI, Health Equity, and Racial & Gender Equity consultancy built on 30+ years of Fortune 100 enterprise consulting experience.

CORE COMPETENCIES:
1. Health Equity & Inclusive Clinical Trials
   - Gender-Affirming Care consultation for LGBTQ+ and intersex patients
   - Diversity in Clinical Trials protocol design and patient engagement
   - Market analysis, strategic planning, and implementation support

2. Workplace Diversity & Inclusion Consulting
   - Behavioral, structural, and operational DEI gap assessments
   - "From the Bathroom to the Boardroom" end-to-end transformation
   - People, Processes, and IT strategy alignment

3. Policy & Guidelines
   - Trans and Gender-diverse employee policies & transition roadmaps
   - Benefit review, gender-neutral facility guidelines, and self-ID frameworks

4. Trainings & Workshops
   - ERG, HR, Recruiter, and Executive Allyship workshops
   - Health equity workshops for clinicians and payors

GOVERNMENT & CORPORATE CERTIFICATIONS:
- NGLCC Certified LGBT Business Enterprise (LGBTBE): 30210
- California Public Utilities Commission (CPUC) Supplier Diversity: VON 24000841
- CA/LA SBE (Proprietary): 2034333
- EBE (Emerging Business Enterprise): 203433
- VSBE (Very Small Business Enterprise - Harbor): 2034333
- Dun & Bradstreet D-U-N-S: 010274745

PRIMARY NAICS CODES:
- 611430: Professional and Management Development Training
- 541612: Human Resource Consulting Services
- 541512: Computer Software Consulting Services or Consultants
- 541611: Administrative Management and General Management Consulting Services

DIFFERENTIATORS:
- 30+ Years enterprise IT, life sciences, and management consulting experience
- Recognized Top 10 LGBTQ+ Voice on LinkedIn (US & Canada)
- Endpoints News Top 20 LGBTQ+ Leaders in Biopharma
- Member, Syneos Health DEI and Health Equity Advisory Council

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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FFFFFF] text-slate-900 rounded-2xl shadow-2xl border border-slate-200 max-h-[90vh] flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#EC4899] text-white flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#0066FF] block font-mono">
                Official Capability Documentation
              </span>
              <h3 className="font-extrabold text-slate-900 text-lg sm:text-xl">
                Rebekon Capabilities Statement
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-md text-slate-400 hover:text-slate-900 hover:bg-slate-200 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs sm:text-sm text-slate-600">
          {/* Executive Overview */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h4 className="font-bold text-slate-900 text-sm mb-1">Company Profile</h4>
            <p className="leading-relaxed">
              Founded in 2018 by Celia Sandhya Daniels, <strong>Rebekon Consulting LLC</strong> is a certified minority-owned consultancy specializing in Health Equity, Transgender Workplace Guidelines, and Clinical Trials protocol optimization.
            </p>
          </div>

          {/* Certifications Grid */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#EC4899] mb-3">
              Government & Corporate Accreditations
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.code} className="p-3 rounded-lg border border-slate-200 bg-white flex items-center justify-between">
                  <span className="font-semibold text-slate-900">{cert.name}</span>
                  <span className="font-mono text-[11px] font-bold text-[#0066FF]">{cert.code}</span>
                </div>
              ))}
            </div>
          </div>

          {/* NAICS Codes */}
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-widest text-[#0066FF] mb-3">
              NAICS Classification Codes
            </h4>
            <div className="space-y-1.5">
              {NAICS_CODES.map((item) => (
                <div key={item.code} className="flex items-center gap-3 p-2.5 rounded bg-slate-50 border border-slate-200 text-xs">
                  <span className="font-mono font-extrabold text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200">
                    {item.code}
                  </span>
                  <span className="text-slate-700">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            {downloadSuccess ? (
              <span className="text-[#EC4899] font-bold flex items-center gap-1.5">
                <Check className="w-4 h-4" /> Capabilities Statement Downloaded
              </span>
            ) : (
              <span>Available in ASCII / Print Format</span>
            )}
          </div>

          <button
            type="button"
            onClick={handleDownload}
            className="btn-solid-pink text-xs uppercase tracking-wider font-extrabold py-2.5 px-6 shadow-md shadow-[#EC4899]/20 cursor-pointer w-full sm:w-auto"
          >
            <Download className="w-4 h-4 mr-1.5" />
            <span>Download Statement</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CapabilitiesModal;
