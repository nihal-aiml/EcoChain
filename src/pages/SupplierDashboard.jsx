import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useEco } from '../context/EcoContext';
import { Plus, Package, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SupplierDashboard = () => {
    const { user, materials, addMaterial } = useEco();
    const [isMinting, setIsMinting] = useState(false);
    const [formData, setFormData] = useState({
        type: 'Cement',
        origin: '',
        quantity: '',
        impactScore: 100
    });

    const myMaterials = materials.filter(m => m.supplier === user.name);

    const handleSubmit = (e) => {
        e.preventDefault();
        addMaterial({
            ...formData,
            supplier: user.name,
            impactScore: Number(formData.impactScore)
        });
        setIsMinting(false);
        setFormData({ type: 'Cement', origin: '', quantity: '', impactScore: 100 });
    };

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1 className="section-title">Material Inventory</h1>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Manage your digitally twinned materials.</p>
                    </div>
                    <button className="btn" onClick={() => setIsMinting(!isMinting)}>
                        <Plus size={20} style={{ marginRight: '0.5rem' }} /> Mint New Material NFT
                    </button>
                </div>

                {isMinting && (
                    <div className="card add-animation" style={{ marginBottom: '2rem', borderLeft: '4px solid var(--color-primary)' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Mint New Material</h3>
                        <form onSubmit={handleSubmit}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label className="label">Material Type</label>
                                    <select
                                        className="input-field"
                                        value={formData.type}
                                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                                    >
                                        <option>Cement</option>
                                        <option>Steel</option>
                                        <option>Timber</option>
                                        <option>Glass</option>
                                        <option>Bricks</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="label">Origin Location</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        placeholder="e.g. Chennai Factory 1"
                                        value={formData.origin}
                                        onChange={e => setFormData({ ...formData, origin: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="label">Quantity</label>
                                    <input
                                        type="text"
                                        className="input-field"
                                        placeholder="e.g. 500 Tons"
                                        value={formData.quantity}
                                        onChange={e => setFormData({ ...formData, quantity: e.target.value })}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="label">Base Carbon Impact (kg CO2e)</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        value={formData.impactScore}
                                        onChange={e => setFormData({ ...formData, impactScore: e.target.value })}
                                        required
                                    />
                                </div>
                            </div>
                            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                                <button type="submit" className="btn">Confirm & Mint NFT</button>
                                <button type="button" className="btn btn-secondary" onClick={() => setIsMinting(false)}>Cancel</button>
                            </div>
                        </form>
                    </div>
                )}

                <div style={{ display: 'grid', gap: '1rem' }}>
                    {myMaterials.map(mat => (
                        <div key={mat.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                <div style={{
                                    background: 'var(--color-primary-light)',
                                    padding: '1rem',
                                    borderRadius: '50%',
                                    color: 'var(--color-primary-dark)'
                                }}>
                                    <Package />
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.1rem' }}>{mat.type} - {mat.quantity}</h3>
                                    <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginTop: '0.25rem' }}>
                                        ID: {mat.id} • Origin: {mat.origin}
                                    </div>
                                </div>
                            </div>

                            <div style={{ textAlign: 'right' }}>
                                <div style={{ marginBottom: '0.5rem' }}>
                                    <span className={`badge ${mat.status === 'Recycled' ? 'badge-green' : 'badge-blue'}`}>
                                        {mat.status}
                                    </span>
                                </div>
                                <div style={{ fontSize: '0.9rem', fontWeight: 'bold', color: 'var(--color-text-secondary)' }}>
                                    {mat.impactScore} CO2e
                                </div>
                            </div>

                            <Link to={`/material/${mat.id}`} className="btn btn-secondary" style={{ height: '40px', width: '40px', padding: 0 }}>
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                    ))}

                    {myMaterials.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-text-secondary)' }}>
                            You haven't minted any materials yet.
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SupplierDashboard;
