import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useEco } from '../context/EcoContext';
import { Leaf, Truck, Hammer, Scale } from 'lucide-react';

const Login = () => {
    const { user, googleLogin, assignRole, loading } = useEco();
    const navigate = useNavigate();
    const [roleSelection, setRoleSelection] = useState(null);

    useEffect(() => {
        if (user && !user.isNew && user.role) {
            // User is fully authenticated and has a role
            if (user.role === 'Supplier') navigate('/supplier');
            else if (user.role === 'Transporter') navigate('/transporter');
            else if (user.role === 'Builder') navigate('/builder');
            else if (user.role === 'Regulator') navigate('/regulator');
            else navigate('/');
        }
    }, [user, navigate]);

    const handleGoogleLogin = async () => {
        try {
            await googleLogin();
        } catch (error) {
            console.error(error);
            alert("Login Failed: " + error.message);
        }
    };

    const handleRoleSelect = async (role) => {
        if (user && user.isNew) {
            await assignRole(user.uid, role, user.displayName);
        }
    };

    if (loading) return <div className="container" style={{ textAlign: 'center', marginTop: '4rem' }}>Loading...</div>;

    if (user && user.error) {
        return (
            <div className="container" style={{ textAlign: 'center', marginTop: '4rem', color: 'red' }}>
                <h3>Authentication Error</h3>
                <p>{user.error}</p>
                <p>Please check your Firestore Database creation and Rules in the Firebase Console.</p>
                <button className="btn" onClick={() => window.location.reload()}>Retry</button>
            </div>
        );
    }

    // Step 2: Role Selection for New Users
    if (user && user.isNew) {
        return (
            <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
                <div className="card" style={{ width: '100%', maxWidth: '500px', textAlign: 'center' }}>
                    <h2>Welcome, {user.displayName}!</h2>
                    <p style={{ marginBottom: '2rem', color: 'var(--color-text-secondary)' }}>Select your role to continue.</p>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <button className="btn btn-secondary" style={{ flexDirection: 'column', padding: '2rem' }} onClick={() => handleRoleSelect('Supplier')}>
                            <Leaf size={32} style={{ marginBottom: '0.5rem', color: 'var(--color-primary)' }} />
                            Supplier
                        </button>
                        <button className="btn btn-secondary" style={{ flexDirection: 'column', padding: '2rem' }} onClick={() => handleRoleSelect('Transporter')}>
                            <Truck size={32} style={{ marginBottom: '0.5rem', color: 'var(--color-warning)' }} />
                            Transporter
                        </button>
                        <button className="btn btn-secondary" style={{ flexDirection: 'column', padding: '2rem' }} onClick={() => handleRoleSelect('Builder')}>
                            <Hammer size={32} style={{ marginBottom: '0.5rem', color: 'var(--color-info)' }} />
                            Builder
                        </button>
                        <button className="btn btn-secondary" style={{ flexDirection: 'column', padding: '2rem' }} onClick={() => handleRoleSelect('Regulator')}>
                            <Scale size={32} style={{ marginBottom: '0.5rem', color: 'var(--color-danger)' }} />
                            Regulator
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Step 1: Login
    return (
        <div className="container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
            <div className="card" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
                <div style={{ marginBottom: '2rem' }}>
                    <h1 style={{ color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
                        <Leaf size={32} /> EcoChain
                    </h1>
                    <p style={{ color: 'var(--color-text-secondary)' }}>Sign in to access the platform</p>
                </div>

                <button
                    onClick={handleGoogleLogin}
                    className="btn"
                    style={{ width: '100%', backgroundColor: '#4285F4', display: 'flex', justifyContent: 'center', gap: '10px' }}
                >
                    <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="G" style={{ width: '18px', height: '18px', background: 'white', borderRadius: '50%', padding: '2px' }} />
                    Sign in with Google
                </button>

                <p style={{ marginTop: '2rem', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
                    Environment: {import.meta.env.VITE_FIREBASE_PROJECT_ID ? 'Connected' : 'Missing Config'}
                </p>
            </div>
        </div>
    );
};

export default Login;
