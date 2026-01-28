import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { useEco } from '../context/EcoContext';
import { Truck, MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const TransporterDashboard = () => {
    const { materials, addTransportUpdate } = useEco();
    const [selectedMaterial, setSelectedMaterial] = useState('');
    const [transportData, setTransportData] = useState({
        mode: 'Truck',
        distance: '',
        emissions: ''
    });

    // Filter materials that are active (not Installed or Recycled)
    // Or maybe Transporters can see everything but only act on active ones.
    // For simplicity: Show 'Produced' and 'In Transit'
    const activeMaterials = materials.filter(m => ['Produced', 'In Transit'].includes(m.status));

    const handleUpdate = (e) => {
        e.preventDefault();
        if (!selectedMaterial) return;

        // Simple emission calc logic if user leaves it empty? 
        // Let's enforce manual entry for now as per "CO2 added" requirement in prompt.
        // Or auto-calc: Truck ~ 0.1 kg/km, Ship ~ 0.02, Train ~ 0.05
        let emissions = transportData.emissions;
        if (!emissions) {
            const dist = Number(transportData.distance);
            if (transportData.mode === 'Truck') emissions = dist * 0.1;
            if (transportData.mode === 'Train') emissions = dist * 0.05;
            if (transportData.mode === 'Ship') emissions = dist * 0.02;
            emissions = Math.round(emissions);
        }

        addTransportUpdate(selectedMaterial, transportData.mode, transportData.distance, emissions);

        // Reset form
        setSelectedMaterial('');
        setTransportData({ mode: 'Truck', distance: '', emissions: '' });
    };

    return (
        <div>
            <Navbar />
            <div className="container">
                <div className="dashboard-header">
                    <div>
                        <h1 className="section-title">Logistics & Transport</h1>
                        <p style={{ color: 'var(--color-text-secondary)' }}>Update location and carbon footprint of shipments.</p>
                    </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                    {/* Action Card */}
                    <div className="card" style={{ height: 'fit-content' }}>
                        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                            <Truck size={20} style={{ marginRight: '0.5rem', color: 'var(--color-secondary)' }} />
                            Log Shipment
                        </h3>
                        <form onSubmit={handleUpdate}>
                            <div style={{ marginBottom: '1rem' }}>
                                <label className="label">Select Material Batch</label>
                                <select
                                    className="input-field"
                                    value={selectedMaterial}
                                    onChange={e => setSelectedMaterial(e.target.value)}
                                    required
                                >
                                    <option value="">-- Choose Material --</option>
                                    {activeMaterials.map(m => (
                                        <option key={m.id} value={m.id}>
                                            {m.type} ({m.quantity}) - {m.origin}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {selectedMaterial && (
                                <div className="add-animation">
                                    <div style={{ marginBottom: '1rem' }}>
                                        <label className="label">Transport Mode</label>
                                        <select
                                            className="input-field"
                                            value={transportData.mode}
                                            onChange={e => setTransportData({ ...transportData, mode: e.target.value })}
                                        >
                                            <option>Truck</option>
                                            <option>Train</option>
                                            <option>Ship</option>
                                            <option>Air Freight</option>
                                        </select>
                                    </div>

                                    <div style={{ marginBottom: '1rem' }}>
                                        <label className="label">Distance Traveled (km)</label>
                                        <input
                                            type="number"
                                            className="input-field"
                                            value={transportData.distance}
                                            onChange={e => setTransportData({ ...transportData, distance: e.target.value })}
                                            required
                                        />
                                    </div>

                                    <div style={{ marginBottom: '1rem' }}>
                                        <label className="label">Carbon Added (kg CO2e) <span style={{ fontWeight: 'normal', fontSize: '0.8em', color: '#718096' }}>(Leave empty to auto-calc)</span></label>
                                        <input
                                            type="number"
                                            className="input-field"
                                            value={transportData.emissions}
                                            onChange={e => setTransportData({ ...transportData, emissions: e.target.value })}
                                            placeholder="Auto-calculated if empty"
                                        />
                                    </div>

                                    <button type="submit" className="btn" style={{ width: '100%' }}>
                                        Update Location & Score
                                    </button>
                                </div>
                            )}
                        </form>
                    </div>

                    {/* List Card */}
                    <div>
                        <h3 style={{ marginBottom: '1rem' }}>Active Shipments</h3>
                        <div style={{ display: 'grid', gap: '1rem' }}>
                            {activeMaterials.map(mat => (
                                <div key={mat.id} className="card" style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                                        <div>
                                            <div style={{ fontWeight: '600', fontSize: '1.1rem' }}>{mat.type}</div>
                                            <div style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>ID: {mat.id}</div>
                                        </div>
                                        <span className={`badge ${mat.status === 'In Transit' ? 'badge-yellow' : 'badge-green'}`}>
                                            {mat.status}
                                        </span>
                                    </div>

                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                                        <MapPin size={16} /> {mat.origin}
                                    </div>

                                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem', paddingTop: '0.5rem', borderTop: '1px solid var(--color-border)' }}>
                                        <span style={{ fontWeight: 'bold' }}>Impact: {mat.impactScore}</span>
                                        <Link to={`/material/${mat.id}`} style={{ display: 'flex', alignItems: 'center', fontSize: '0.9rem' }}>
                                            View History <ArrowRight size={16} style={{ marginLeft: 4 }} />
                                        </Link>
                                    </div>
                                </div>
                            ))}
                            {activeMaterials.length === 0 && <p style={{ color: 'var(--color-text-secondary)' }}>No active materials found.</p>}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default TransporterDashboard;
