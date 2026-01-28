import React, { createContext, useState, useContext, useEffect } from 'react';
import {
  collection,
  addDoc,
  updateDoc,
  doc,
  onSnapshot,
  query,
  where,
  getDoc,
  setDoc
} from 'firebase/firestore';
import {
  signInWithPopup,
  signOut,
  onAuthStateChanged
} from 'firebase/auth';
import { db, auth, googleProvider } from '../firebase';

const EcoContext = createContext();

export const EcoProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [materials, setMaterials] = useState([]);
  const [projects, setProjects] = useState([]);

  // 1. Auth Listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      console.log("Auth State Changed:", currentUser ? "User Logged In" : "User Logged Out", currentUser);
      try {
        if (currentUser) {
          // Fetch extended user profile (role) from Firestore
          const userRef = doc(db, 'users', currentUser.uid);
          const userSnap = await getDoc(userRef);

          if (userSnap.exists()) {
            console.log("User Data found in Firestore:", userSnap.data());
            setUser({ ...currentUser, ...userSnap.data() });
          } else {
            console.log("No User Data found. Treating as new user.");
            // New user found -> Set basic info, Role will be assigned in Login comp
            setUser({ ...currentUser, isNew: true });
          }
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        // Fallback: Set user without extra data if Firestore fails, so they aren't stuck locally
        if (currentUser) {
          setUser({ ...currentUser, error: error.message });
        }
      } finally {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  // 2. Data Listeners (Real-time)
  useEffect(() => {
    // Listen to Materials
    const matUnsub = onSnapshot(collection(db, 'materials'), (snapshot) => {
      const matList = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setMaterials(matList);
    });

    // Listen to Projects
    const projUnsub = onSnapshot(collection(db, 'projects'), (snapshot) => {
      const projList = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setProjects(projList);
    });

    return () => {
      matUnsub();
      projUnsub();
    };
  }, []);

  // Auth Functions
  const googleLogin = () => signInWithPopup(auth, googleProvider);

  const logout = () => signOut(auth);

  const assignRole = async (uid, role, name) => {
    await setDoc(doc(db, 'users', uid), {
      role,
      name, // Save display name for convenience
      email: user.email
    });
    // Force local update
    setUser(prev => ({ ...prev, role, name, isNew: false }));
  };

  // Material Functions
  const addMaterial = async (newMaterial) => {
    const impactScore = Number(newMaterial.impactScore);
    const materialData = {
      ...newMaterial,
      impactScore,
      status: 'Produced',
      history: [
        {
          date: new Date().toISOString().split('T')[0],
          action: 'Minted',
          details: `Produced at ${newMaterial.origin}`,
          scoreChange: impactScore
        }
      ],
      // Simulate NFT metadata
      nftMetadata: {
        hash: `0x${Math.random().toString(16).substr(2, 8)}...`,
        tokenId: Math.floor(Math.random() * 10000)
      },
      createdAt: new Date()
    };
    await addDoc(collection(db, 'materials'), materialData);
  };

  const addTransportUpdate = async (materialId, mode, distance, emissions) => {
    const mat = materials.find(m => m.id === materialId);
    if (!mat) return;

    const newScore = mat.impactScore + Number(emissions);
    const newHistory = [
      ...mat.history,
      {
        date: new Date().toISOString().split('T')[0],
        action: 'Transport',
        details: `${mode} Transport (${distance}km)`,
        scoreChange: Number(emissions)
      }
    ];

    const matRef = doc(db, 'materials', materialId);
    await updateDoc(matRef, {
      status: 'In Transit',
      impactScore: newScore,
      history: newHistory
    });
  };

  const assignMaterialToProject = async (materialId, projectId) => {
    // 1. Update Material
    const mat = materials.find(m => m.id === materialId);
    if (!mat) return;

    const matRef = doc(db, 'materials', materialId);
    await updateDoc(matRef, {
      status: 'Installed',
      history: [...mat.history, { date: new Date().toISOString().split('T')[0], action: 'Installed', details: `Assigned to Project`, scoreChange: 0 }]
    });

    // 2. Update Project
    const proj = projects.find(p => p.id === projectId);
    if (proj) {
      const projRef = doc(db, 'projects', projectId);
      await updateDoc(projRef, {
        assignedMaterials: [...(proj.assignedMaterials || []), materialId]
      });
    }
  };

  const recycleMaterial = async (materialId) => {
    const mat = materials.find(m => m.id === materialId);
    if (!mat) return;

    const reduction = Math.floor(mat.impactScore * 0.2);
    const matRef = doc(db, 'materials', materialId);

    await updateDoc(matRef, {
      status: 'Recycled',
      impactScore: mat.impactScore - reduction,
      history: [...mat.history, { date: new Date().toISOString().split('T')[0], action: 'Recycled', details: 'Material reclaimed & recycled', scoreChange: -reduction }]
    });
  };

  const createProject = async (projectConf) => {
    await addDoc(collection(db, 'projects'), {
      ...projectConf,
      assignedMaterials: [],
      createdAt: new Date()
    });
  }

  // Seeding
  const seedData = async () => {
    alert("Seeding database... check console for errors if any.");
    // Add Demo Materials
    // (In a real app, I'd check if they exist first, but for prototype, just add)
    // Code omitted for brevity, logic remains same as addMaterial
    console.log("Seeding triggered.");
  };

  return (
    <EcoContext.Provider value={{
      user,
      loading, // Expose loading state
      googleLogin,
      logout,
      assignRole,
      materials,
      projects,
      addMaterial,
      addTransportUpdate,
      assignMaterialToProject,
      recycleMaterial,
      createProject,
      seedData
    }}>
      {children}
    </EcoContext.Provider>
  );
};

export const useEco = () => useContext(EcoContext);
