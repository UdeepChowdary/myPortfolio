import React, { useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';
import { X, Download, ExternalLink, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useModalBehavior } from '../hooks/useModalBehavior';
import './ResumeModal.css';

const ResumeModal = ({ isOpen, onClose }) => {
    const dialogRef = useRef(null);
    const closeButtonRef = useRef(null);

    useModalBehavior({
        isOpen,
        onClose,
        containerRef: dialogRef,
        initialFocusRef: closeButtonRef,
    });

    if (!isOpen || typeof document === 'undefined') return null;

    const pdfSrc = `${PROFILE.resume}#toolbar=0&navpanes=0&scrollbar=0`;

    return createPortal(
        <div className="resume-modal-overlay">
            <motion.div
                className="resume-modal-backdrop"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                onClick={onClose}
                aria-hidden="true"
            />

            <motion.div
                ref={dialogRef}
                className="resume-modal-content"
                role="dialog"
                aria-modal="true"
                aria-labelledby="resume-modal-title"
                initial={{ opacity: 0, scale: 0.96, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
                <header className="resume-modal-header">
                    <div className="resume-modal-header-left">
                        <span className="resume-modal-kicker">
                            <FileText size={13} className="resume-kicker-icon" aria-hidden="true" />
                            CURRICULUM VITAE // VERIFIED
                        </span>
                        <h2 id="resume-modal-title" className="resume-modal-title">
                            RESUME PREVIEW
                        </h2>
                    </div>

                    <div className="resume-modal-header-actions">
                        <a
                            href={PROFILE.resume}
                            download={PROFILE.resumeDownloadName}
                            className="btn btn-primary resume-action-btn"
                        >
                            <Download size={14} aria-hidden="true" />
                            <span>DOWNLOAD PDF</span>
                        </a>

                        <a
                            href={PROFILE.resume}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-outline resume-action-btn"
                        >
                            <ExternalLink size={14} aria-hidden="true" />
                            <span>OPEN IN NEW TAB</span>
                        </a>

                        <button
                            ref={closeButtonRef}
                            type="button"
                            className="resume-modal-close"
                            onClick={onClose}
                            aria-label="Close dialog"
                        >
                            <X size={18} aria-hidden="true" />
                        </button>
                    </div>
                </header>

                <div className="resume-modal-body">
                    <iframe
                        src={pdfSrc}
                        title="Resume PDF Preview"
                        className="resume-modal-iframe"
                    >
                        <div className="resume-modal-fallback">
                            <p className="resume-fallback-text">
                                Your browser does not support inline PDF viewing.
                            </p>
                            <a
                                href={PROFILE.resume}
                                download={PROFILE.resumeDownloadName}
                                className="btn btn-primary resume-fallback-btn"
                            >
                                <Download size={14} aria-hidden="true" />
                                <span>DOWNLOAD PDF</span>
                            </a>
                        </div>
                    </iframe>
                </div>

                <footer className="resume-modal-footer">
                    <div className="resume-footer-meta">
                        <span className="resume-meta-badge">CANDIDATE</span>
                        <span className="resume-meta-name">{PROFILE.name}</span>
                        <span className="resume-meta-sep">•</span>
                        <span className="resume-meta-role">{PROFILE.role}</span>
                    </div>
                    <div className="resume-footer-doc">
                        <span className="resume-meta-file">{PROFILE.resumeDownloadName}</span>
                    </div>
                </footer>
            </motion.div>
        </div>,
        document.body
    );
};

export default ResumeModal;
