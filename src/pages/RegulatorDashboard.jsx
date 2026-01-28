import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useEco } from '../context/EcoContext';
import { Link } from 'react-router-dom';
import { Scale, AlertTriangle, FileText, CheckCircle } from 'lucide-react';

const RegulatorDashboard = () => {
    const { materials } = useEco();
    const [filter, setFilter] = useState('All');

    const filteredMaterials = filter === 'All' ? materials : materials.filter(m => m.status === filter);

    // High Carbon Debt Logic: > 400 score
    const highRiskMaterials = materials.filter(m => m.impactScore > 400);

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1 className="section-title">Regulatory Compliance (Govt)</h1>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Audit supply chain sustainability and compliance.</p>
                    </div>
                    <button className="btn btn-secondary">
                        <FileText size={20} style={{ marginRight: '0.5rem' }} /> Download PDF Report
                    </button>
                </div>

                {/* Stats Row */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div className="card" style={{ borderLeft: '4px solid var(--color-info)' }}>
                        <div className="label">Total Material Lots</div>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{materials.length}</div>
                    </div>
                    <div className="card" style={{ borderLeft: '4px solid var(--color-success)' }}>
                        <div className="label">Recycled Ratio</div>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>
                            {Math.round((materials.filter(m => m.status === 'Recycled').length / materials.length) * 100) || 0}%
                        </div>
                    </div>
                    <div className="card" style={{ borderLeft: '4px solid var(--color-danger)' }}>
                        <div className="label">High Carbon Alerts</div>
                        <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--color-danger)' }}>{highRiskMaterials.length}</div>
                    </div>
                </div>

                {/* Audit Table */}
                <div className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h3>National Material Registry</h3>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {['All', 'Produced', 'In Transit', 'Installed', 'Recycled'].map(f => (
                                <button
                                    key={f}
                                    className={`btn ${filter === f ? '' : 'btn-secondary'}`}
                                    style={{ fontSize: '0.8rem', padding: '0.25rem 0.75rem' }}
                                    onClick={() => setFilter(f)}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>

                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ textAlign: 'left', borderBottom: '2px solid var(--color-border)' }}>
                                <th style={{ padding: '0.75rem' }}>ID</th>
                                <th style={{ padding: '0.75rem' }}>Type</th>
                                <th style={{ padding: '0.75rem' }}>Supplier</th>
                                <th style={{ padding: '0.75rem' }}>Status</th>
                                <th style={{ padding: '0.75rem' }}>Impact Score</th>
                                <th style={{ padding: '0.75rem' }}>Compliance</th>
                                <th style={{ padding: '0.75rem' }}>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMaterials.map(mat => (
                                <tr key={mat.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                                    <td style={{ padding: '0.75rem', fontFamily: 'monospace' }}>{mat.id}</td>
                                    <td style={{ padding: '0.75rem' }}>{mat.type}</td>
                                    <td style={{ padding: '0.75rem' }}>{mat.supplier}</td>
                                    <td style={{ padding: '0.75rem' }}>
                                        <span className={`badge ${mat.status === 'Recycled' ? 'badge-green' : 'badge-blue'}`}>{mat.status}</span>
                                    </td>
                                    <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{mat.impactScore}</td>
                                    <td style={{ padding: '0.75rem' }}>
                                        {mat.impactScore > 400 ? (
                                            <span style={{ color: 'var(--color-danger)', display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}>
                                                <AlertTriangle size={14} style={{ marginRight: 4 }} /> HIGH DEBT
                                            </span>
                                        ) : (
                                            <span style={{ color: 'var(--color-success)', display: 'flex', alignItems: 'center', fontSize: '0.875rem' }}>
                                                <CheckCircle size={14} style={{ marginRight: 4 }} /> OK
                                            </span>
                                        )}
                                    </td>
                                    <td style={{ padding: '0.75rem' }}>
                                        <Link to={`/material/${mat.id}`} style={{ textDecoration: 'underline' }}>Audit</Link>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default RegulatorDashboard;
