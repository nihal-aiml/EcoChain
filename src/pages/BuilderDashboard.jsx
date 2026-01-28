import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useEco } from '../context/EcoContext';
import { Hammer, Building, Plus, ArrowDownCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const BuilderDashboard = () => {
    const { projects, materials, createProject, assignMaterialToProject } = useEco();
    const [showCreateProj, setShowCreateProj] = useState(false);
    const [newProj, setNewProj] = useState({ name: '', location: '', builder: 'Skyline Constructors' });

    // Assign Material State
    const [assignData, setAssignData] = useState({ projectId: '', materialId: '' });

    // Materials available for installation (not already installed/recycled)
    const availableMaterials = materials.filter(m => ['Produced', 'In Transit'].includes(m.status));

    const handleCreateProject = (e) => {
        e.preventDefault();
        createProject(newProj);
        setShowCreateProj(false);
        setNewProj({ name: '', location: '', builder: 'Skyline Constructors' });
    };

    const handleAssign = (e) => {
        e.preventDefault();
        if (assignData.projectId && assignData.materialId) {
            assignMaterialToProject(assignData.materialId, assignData.projectId);
            setAssignData({ projectId: '', materialId: '' });
        }
    }

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1 className="section-title">Construction Projects</h1>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Manage sites and assign sustainable materials.</p>
                    </div>
                    <button className="btn" onClick={() => setShowCreateProj(!showCreateProj)}>
                        <Building size={20} style={{ marginRight: '0.5rem' }} /> New Project
                    </button>
                </div>

                {/* Create Project Form */}
                {showCreateProj && (
                    <div className="card add-animation" style={{ marginBottom: '2rem' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Create New Site</h3>
                        <form onSubmit={handleCreateProject} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
                            <div>
                                <label className="label">Project Name</label>
                                <input className="input-field" style={{ marginBottom: 0 }} value={newProj.name} onChange={e => setNewProj({ ...newProj, name: e.target.value })} required />
                            </div>
                            <div>
                                <label className="label">Location</label>
                                <input className="input-field" style={{ marginBottom: 0 }} value={newProj.location} onChange={e => setNewProj({ ...newProj, location: e.target.value })} required />
                            </div>
                            <button type="submit" className="btn">Create</button>
                        </form>
                    </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>

                    {/* Projects List */}
                    <div>
                        {projects.map(proj => (
                            <div key={proj.id} className="card" style={{ marginBottom: '1.5rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                                    <div>
                                        <h2 style={{ fontSize: '1.25rem' }}>{proj.name}</h2>
                                        <p style={{ color: 'var(--color-text-secondary)' }}><MapPinIcon size={14} style={{ display: 'inline' }} /> {proj.location}</p>
                                    </div>
                                    <div className="badge badge-blue">Active Site</div>
                                </div>

                                <h4 style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>Assigned Materials</h4>
                                {proj.assignedMaterials.length === 0 ? (
                                    <div style={{ fontStyle: 'italic', color: '#A0AEC0', fontSize: '0.9rem' }}>No materials assigned yet.</div>
                                ) : (
                                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                        {proj.assignedMaterials.map(mid => {
                                            const m = materials.find(mat => mat.id === mid);
                                            return m ? (
                                                <Link key={mid} to={`/material/${mid}`} className="badge badge-green" style={{ textDecoration: 'none' }}>
                                                    {m.type} ({m.impactScore} CO2e)
                                                </Link>
                                            ) : null;
                                        })}
                                    </div>
                                )}
                                <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--color-border)', textAlign: 'right' }}>
                                    <strong>Total Footprint: </strong>
                                    {proj.assignedMaterials.reduce((acc, mid) => {
                                        const m = materials.find(mat => mat.id === mid);
                                        return acc + (m?.impactScore || 0);
                                    }, 0)} kg CO2e
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Assign Material Sidebar */}
                    <div className="card" style={{ height: 'fit-content', borderTop: '4px solid var(--color-secondary)' }}>
                        <h3 style={{ marginBottom: '1rem' }}>Install Material</h3>
                        <form onSubmit={handleAssign}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label">Select Project</label>
                                <select className="input-field" value={assignData.projectId} onChange={e => setAssignData({ ...assignData, projectId: e.target.value })} required>
                                    <option value="">-- Choose Project --</option>
                                    {projects.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                </select>
                            </div>

                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label">Select Material</label>
                                <select className="input-field" value={assignData.materialId} onChange={e => setAssignData({ ...assignData, materialId: e.target.value })} required>
                                    <option value="">-- Available Inventory --</option>
                                    {availableMaterials.map(m => (
                                        <option key={m.id} value={m.id}>{m.type} - {m.supplier}</option>
                                    ))}
                                </select>
                            </div>

                            <button type="submit" className="btn" style={{ width: '100%', backgroundColor: 'var(--color-text-main)' }}>
                                <Hammer size={16} style={{ marginRight: 8 }} /> Lock NFT to Site
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

const MapPinIcon = ({ size, style }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={style}><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
)

export default BuilderDashboard;
