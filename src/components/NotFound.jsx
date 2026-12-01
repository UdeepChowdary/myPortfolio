import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
    return (
        <section className="not-found-section">
            <div className="container">
                <motion.div
                    className="not-found-card"
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                >
                    <div className="not-found-topbar">
                        <span className="not-found-tag">[ERR.404] // ROUTE NOT FOUND</span>
                        <span className="not-found-status">
                            <span className="not-found-dot" aria-hidden="true" />
                            UNMAPPED PATH
                        </span>
                    </div>

                    <div className="not-found-body">
                        <h1 className="error-code">404</h1>
                        <h2 className="not-found-title">PAGE NOT FOUND.</h2>
                        <p className="not-found-desc">
                            The requested route does not exist or has been relocated. Return to the main portfolio index.
                        </p>

                        <Link to="/" className="btn btn-primary not-found-cta">
                            <ArrowLeft size={16} aria-hidden="true" />
                            RETURN TO INDEX
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default NotFound;
