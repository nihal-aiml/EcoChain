import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Layers, ShieldCheck, RefreshCw, ArrowRight } from 'lucide-react';

const Landing = () => {
    return (
        <div>
            {/* Hero Section */}
            <header style={{
                backgroundColor: 'var(--color-primary-dark)',
                color: 'white',
                padding: '4rem 0',
                textAlign: 'center'
            }}>
                <div className="container">
                    <div style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                        <Leaf size={64} color="var(--color-success)" />
                    </div>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem', color: 'white' }}>EcoChain Materials Tracker</h1>
                    <p style={{ fontSize: '1.25rem', maxWidth: '600px', margin: '0 auto 2rem auto', opacity: 0.9 }}>
                        The sustainable supply chain platform tracking construction materials from origin to recycling.
                    </p>
                    <Link to="/login" className="btn" style={{
                        backgroundColor: 'var(--color-success)',
                        fontSize: '1.125rem',
                        padding: '0.75rem 2rem'
                    }}>
                        Get Started <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
                    </Link>
                </div>
            </header>

            {/* Features Grid */}
            <section className="container" style={{ padding: '4rem 1rem' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '2rem'
                }}>
                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--color-primary)', marginBottom: '1rem' }}><Layers size={48} /></div>
                        <h3>Digital Twins (NFTs)</h3>
                        <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                            Every material batch gets a unique Digital NFT that updates in real-time.
                        </p>
                    </div>

                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--color-secondary)', marginBottom: '1rem' }}><RefreshCw size={48} /></div>
                        <h3>Circular Economy</h3>
                        <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                            Track lifecycle from production to installation and final recycling.
                        </p>
                    </div>

                    <div className="card" style={{ textAlign: 'center' }}>
                        <div style={{ color: 'var(--color-info)', marginBottom: '1rem' }}><ShieldCheck size={48} /></div>
                        <h3>Verified Impact</h3>
                        <p style={{ color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                            Immutable environmental impact scores for government compliance.
                        </p>
                    </div>
                </div>
            </section>

            <footer style={{
                textAlign: 'center',
                padding: '2rem',
                borderTop: '1px solid var(--color-border)',
                color: 'var(--color-text-secondary)'
            }}>
                <p>© 2026 EcoChain Materials Tracker. Built for a Greener Future.</p>
            </footer>
        </div>
    );
};

export default Landing;
