import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useEco } from '../context/EcoContext';
import { Leaf, LogOut, User } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useEco();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    if (!user) return null;

    return (
        <nav style={{
            backgroundColor: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            padding: '1rem 0',
            marginBottom: '2rem'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--color-primary)' }}>
                    <Leaf /> EcoChain <span style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', fontWeight: 'normal', marginLeft: '0.5rem' }}>| {user.role} Dashboard</span>
                </Link>

                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-main)' }}>
                        <User size={18} />
                        <span style={{ fontWeight: 500 }}>{user.name}</span>
                    </div>
                    <button onClick={handleLogout} className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem', fontSize: '0.875rem' }}>
                        <LogOut size={16} style={{ marginRight: '0.4rem' }} /> Logout
                    </button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
