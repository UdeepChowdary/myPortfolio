import React, { useCallback, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Download, Sparkles, ExternalLink, CheckCircle2, AlertCircle } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { useModalBehavior } from '../hooks/useModalBehavior';
import './HireMeModal.css';

const HireMeModal = ({ isOpen, onClose }) => {
    const [status, setStatus] = useState('idle'); // idle | submitting | success | error
    const [errorMessage, setErrorMessage] = useState('');
    const dialogRef = useRef(null);
    const closeButtonRef = useRef(null);

    const handleClose = useCallback(() => {
        setStatus('idle');
        setErrorMessage('');
        onClose();
    }, [onClose]);

    useModalBehavior({
        isOpen,
        onClose: handleClose,
        containerRef: dialogRef,
        initialFocusRef: closeButtonRef,
    });

    const handleSubmit = async (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);

        // Honeypot: real visitors never see or fill this field.
        if (data.get('_gotcha')) return;

        setStatus('submitting');
        setErrorMessage('');

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: data,
                headers: { Accept: 'application/json' },
            });

            if (!response.ok) {
                throw new Error(`Request failed with status ${response.status}`);
            }

            form.reset();
            setStatus('success');
        } catch {
            setStatus('error');
            setErrorMessage(
                `Could not send the message. Email me directly at ${PROFILE.email} and I'll reply from there.`
            );
        }
    };

    if (typeof document === 'undefined') return null;

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <div className="hire-modal-overlay">
                    <motion.div
                        className="hire-modal-backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                    />

                    <motion.div
                        ref={dialogRef}
                        className="hire-modal-content"
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="hire-modal-title"
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                    >
                        <button
                            ref={closeButtonRef}
                            type="button"
                            className="hire-modal-close"
                            onClick={handleClose}
                            aria-label="Close dialog"
                        >
                            <X size={20} />
                        </button>

                        <div className="hire-modal-grid">
                            {/* Left Side: Form */}
                            <div className="hire-form-section">
                                <div className="hire-availability">
                                    <Sparkles size={14} className="sparkle-icon" aria-hidden="true" />
                                    AVAILABILITY • OPEN FOR WORK
                                </div>

                                <h2 className="hire-title" id="hire-modal-title">Let's Build Together.</h2>
                                <p className="hire-subtitle">Have an ambitious vision or project in mind? Tell me about it.</p>

                                {status === 'success' ? (
                                    <div className="hire-success" role="status" aria-live="polite">
                                        <CheckCircle2 size={32} aria-hidden="true" />
                                        <h3>Message received</h3>
                                        <p>Thanks for reaching out — I'll reply to you by email shortly.</p>
                                        <button type="button" className="btn btn-outline" onClick={() => setStatus('idle')}>
                                            Send another
                                        </button>
                                    </div>
                                ) : (
                                    <form
                                        className="hire-form"
                                        action={PROFILE.formEndpoint}
                                        method="POST"
                                        onSubmit={handleSubmit}
                                    >
                                        <div className="input-group">
                                            <label htmlFor="hire-name">NAME <span className="required">*</span></label>
                                            <input type="text" id="hire-name" name="name" placeholder="Alex Rivera" autoComplete="name" required />
                                        </div>

                                        <div className="input-group">
                                            <label htmlFor="hire-email">EMAIL <span className="required">*</span></label>
                                            <input type="email" id="hire-email" name="email" placeholder="alex@company.com" autoComplete="email" required />
                                        </div>

                                        <div className="input-group">
                                            <label htmlFor="hire-message">WHAT ARE YOU LOOKING TO BUILD? <span className="required">*</span></label>
                                            <textarea id="hire-message" name="message" rows="4" placeholder="Tell me about your product, timeline, vision, or role..." required></textarea>
                                        </div>

                                        <div className="hire-honeypot" aria-hidden="true">
                                            <label htmlFor="hire-gotcha">Leave this field empty</label>
                                            <input type="text" id="hire-gotcha" name="_gotcha" tabIndex={-1} autoComplete="off" />
                                        </div>

                                        {status === 'error' && (
                                            <div className="hire-form-status error" role="alert">
                                                <AlertCircle size={16} aria-hidden="true" />
                                                <span>{errorMessage}</span>
                                            </div>
                                        )}

                                        <button type="submit" className="hire-submit-btn" disabled={status === 'submitting'}>
                                            {status === 'submitting' ? 'SENDING…' : 'SEND INQUIRY'} <Send size={16} aria-hidden="true" />
                                        </button>
                                    </form>
                                )}

                                <p className="hire-direct-contact">
                                    Prefer direct contact? <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
                                </p>
                            </div>

                            {/* Right Side: Resume Preview */}
                            <div className="hire-resume-section">
                                <div className="resume-preview-container">
                                    <iframe
                                        src={`${PROFILE.resume}#toolbar=0&navpanes=0&scrollbar=0`}
                                        className="resume-iframe"
                                        title="Resume preview"
                                        loading="lazy"
                                    />
                                    <a
                                        className="resume-open-link"
                                        href={PROFILE.resume}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        OPEN FULL RESUME <ExternalLink size={12} aria-hidden="true" />
                                    </a>
                                </div>
                                <a
                                    href={PROFILE.resume}
                                    download={PROFILE.resumeDownloadName}
                                    className="resume-download-btn"
                                >
                                    <Download size={18} aria-hidden="true" /> DOWNLOAD MY RESUME
                                </a>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default HireMeModal;
