import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useEco } from '../context/EcoContext';
import QRCode from "react-qr-code";
import { RefreshCw, Activity, ArrowLeft } from 'lucide-react';

const MaterialDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { materials, recycleMaterial } = useEco();
    const material = materials.find(m => m.id === id);

    if (!material) {
        return (
            <div>
                <Navbar />
                <div className="container">
                    <h2>Material Not Found</h2>
                    <button className="btn btn-secondary" onClick={() => navigate(-1)}>Go Back</button>
                </div>
            </div>
        )
    }

    const { type, supplier, origin, status, impactScore, history, nftMetadata } = material;

    const handleRecycle = () => {
        if (window.confirm('Are you sure you want to mark this material as Recycled? This will generate carbon credits and lower the impact score.')) {
            recycleMaterial(id);
        }
    }

    // Score Color Logic
    const getScoreColor = (score) => {
        // Lower is better? No, usually carbon footprint: Lower is better.
        // Prompt says: Green (low), Yellow (medium), Red (high).
        if (score < 200) return 'var(--color-success)';
        if (score < 400) return 'var(--color-warning)';
        return 'var(--color-danger)';
    }

    const scoreColor = getScoreColor(impactScore);
    const percentage = Math.min(100, (impactScore / 600) * 100); // assume 600 is max for bar

    return (
        <div>
            <Navbar />
            <div className="container" style={{ paddingBottom: '4rem' }}>
                <button
                    onClick={() => navigate(-1)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', marginBottom: '1rem', color: 'var(--color-text-secondary)' }}
                >
                    <ArrowLeft size={16} style={{ marginRight: 4 }} /> Back to Dashboard
                </button>

                {/* Header / NFT Card */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '2rem' }}>

                    {/* Main Info */}
                    <div>
                        <div className="card" style={{ marginBottom: '2rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1rem' }}>
                                <div>
                                    <h1 style={{ marginBottom: '0.5rem' }}>{type} Batch #{id.slice(-4)}</h1>
                                    <div className={`badge ${status === 'Recycled' ? 'badge-green' : 'badge-blue'}`}>{status}</div>
                                </div>
                                <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                    <div>Minted by {supplier}</div>
                                    <div>{origin}</div>
                                </div>
                            </div>

                            {/* Impact Meter */}
                            <div style={{ padding: '1.5rem', background: '#F7FAFC', borderRadius: '8px', marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                                    <strong>Environmental Impact Score</strong>
                                    <strong style={{ color: scoreColor }}>{impactScore} kg CO2e</strong>
                                </div>
                                <div style={{ height: '12px', width: '100%', background: '#E2E8F0', borderRadius: '6px', overflow: 'hidden' }}>
                                    <div style={{
                                        height: '100%',
                                        width: `${percentage}%`,
                                        background: scoreColor,
                                        transition: 'width 0.5s ease'
                                    }}></div>
                                </div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginTop: '0.25rem', color: '#718096' }}>
                                    <span>Low Impact (Green)</span>
                                    <span>High Debt (Red)</span>
                                </div>
                            </div>

                            {/* Actions */}
                            {status !== 'Recycled' && (
                                <button className="btn" onClick={handleRecycle} style={{ width: '100%', backgroundColor: 'var(--color-primary)' }}>
                                    <RefreshCw size={18} style={{ marginRight: 8 }} /> Mark as Recycled & Mint Credits
                                </button>
                            )}
                            {status === 'Recycled' && (
                                <div style={{ textAlign: 'center', padding: '1rem', background: 'var(--color-success)', color: 'white', borderRadius: '8px' }}>
                                    <RefreshCw size={18} style={{ marginRight: 8, display: 'inline' }} />
                                    Material Recycled - Carbon Credits Generated
                                </div>
                            )}
                        </div>

                        {/* Lifecycle Timeline */}
                        <div className="card">
                            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
                                <Activity size={20} style={{ marginRight: '0.5rem' }} /> Value Chain Timeline
                            </h3>
                            <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                                {/* Vertical Line */}
                                <div style={{ position: 'absolute', left: '16px', top: '10px', bottom: '10px', width: '2px', background: '#E2E8F0' }}></div>

                                {history.map((event, idx) => (
                                    <div key={idx} style={{ position: 'relative', marginBottom: '2rem' }}>
                                        <div style={{
                                            position: 'absolute',
                                            left: '-39px', // Adjust based on padding
                                            width: '12px',
                                            height: '12px',
                                            borderRadius: '50%',
                                            background: 'var(--color-primary)',
                                            border: '4px solid white',
                                            boxShadow: '0 0 0 1px var(--color-border)'
                                        }}></div>

                                        <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '0.25rem' }}>
                                            {event.date}
                                        </div>
                                        <div style={{ fontWeight: 'bold', fontSize: '1.05rem' }}>{event.action}</div>
                                        <div style={{ color: 'var(--color-text-secondary)' }}>{event.details}</div>
                                        <div style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>
                                            Impact: <span style={{ color: event.scoreChange > 0 ? 'var(--color-danger)' : 'var(--color-success)' }}>
                                                {event.scoreChange > 0 ? '+' : ''}{event.scoreChange}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / QR / NFT Data */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div className="card" style={{ textAlign: 'center' }}>
                            <div style={{ background: 'white', padding: '1rem', display: 'inline-block', border: '1px solid #E2E8F0', borderRadius: '8px' }}>
                                <QRCode value={window.location.href} size={120} />
                            </div>
                            <div style={{ marginTop: '1rem', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                                Scan to verify supply chain history
                            </div>
                        </div>

                        <div className="card">
                            <h4 style={{ marginBottom: '1rem' }}>NFT Metadata</h4>
                            <div style={{ fontSize: '0.85rem', fontFamily: 'monospace', wordBreak: 'break-all' }}>
                                <div style={{ marginBottom: '0.5rem' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Contract Address:</span><br />
                                    0xFe4...92A1
                                </div>
                                <div style={{ marginBottom: '0.5rem' }}>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Token ID:</span><br />
                                    {nftMetadata.tokenId}
                                </div>
                                <div>
                                    <span style={{ color: 'var(--color-text-secondary)' }}>Block Hash:</span><br />
                                    {nftMetadata.hash}
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default MaterialDetail;
