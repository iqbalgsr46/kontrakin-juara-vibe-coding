'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  User, 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut as firebaseSignOut,
  GoogleAuthProvider,
  signInWithPopup
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './firebase';

// User profile type stored in Firestore
export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  phone: string;
  role: 'owner' | 'tenant';
  storeName?: string;
  storeLocation?: string;
  occupation?: string;
  searchArea?: string;
  onboardingCompleted: boolean;
  createdAt: unknown;
}

interface AuthContextType {
  currentUser: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  error: string | null;
  clearError: () => void;
  registerWithEmail: (
    email: string, 
    password: string, 
    role: 'owner' | 'tenant', 
    profileData: Partial<UserProfile>
  ) => Promise<void>;
  loginWithEmail: (email: string, password: string, expectedRole: 'owner' | 'tenant') => Promise<void>;
  loginWithGoogle: (expectedRole: 'owner' | 'tenant') => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const clearError = () => setError(null);

  // Listen to Firebase Auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setCurrentUser(user);
      if (user) {
        // Fetch user profile from Firestore
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            setUserProfile(userDoc.data() as UserProfile);
          } else {
            setUserProfile(null);
          }
        } catch (err) {
          console.error('Error fetching user profile:', err);
          setUserProfile(null);
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Register with email/password
  const registerWithEmail = async (
    email: string, 
    password: string, 
    role: 'owner' | 'tenant',
    profileData: Partial<UserProfile>
  ) => {
    setLoading(true);
    setError(null);
    try {
      const credential = await createUserWithEmailAndPassword(auth, email, password);
      const user = credential.user;

      // Create user profile in Firestore
      const profile: UserProfile = {
        uid: user.uid,
        displayName: profileData.displayName || '',
        email: email,
        phone: profileData.phone || '',
        role: role,
        storeName: profileData.storeName || '',
        storeLocation: profileData.storeLocation || '',
        occupation: profileData.occupation || '',
        searchArea: profileData.searchArea || '',
        onboardingCompleted: true,
        createdAt: serverTimestamp(),
      };

      await setDoc(doc(db, 'users', user.uid), profile);
      setUserProfile(profile);
    } catch (err: unknown) {
      const firebaseError = err as { code?: string; message?: string };
      switch (firebaseError.code) {
        case 'auth/email-already-in-use':
          setError('Email sudah terdaftar. Silakan gunakan email lain atau login.');
          break;
        case 'auth/weak-password':
          setError('Password terlalu lemah. Gunakan minimal 6 karakter.');
          break;
        case 'auth/invalid-email':
          setError('Format email tidak valid.');
          break;
        default:
          setError(firebaseError.message || 'Terjadi kesalahan saat mendaftar.');
      }
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Login with email/password
  const loginWithEmail = async (email: string, password: string, expectedRole: 'owner' | 'tenant') => {
    setLoading(true);
    setError(null);
    try {
      const credential = await signInWithEmailAndPassword(auth, email, password);
      const user = credential.user;

      // Fetch user profile to check role
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      if (!userDoc.exists()) {
        await firebaseSignOut(auth);
        setError('Profil pengguna tidak ditemukan. Silakan daftar terlebih dahulu.');
        throw new Error('Profile not found');
      }

      const profile = userDoc.data() as UserProfile;

      if (profile.role !== expectedRole) {
        await firebaseSignOut(auth);
        const roleName = expectedRole === 'owner' ? 'Owner' : 'Pencari/Penghuni';
        setError(`Akun ini bukan akun ${roleName}. Silakan login di halaman yang sesuai.`);
        throw new Error('Role mismatch');
      }

      setUserProfile(profile);
    } catch (err: unknown) {
      const firebaseError = err as { code?: string; message?: string };
      if (firebaseError.code) {
        switch (firebaseError.code) {
          case 'auth/user-not-found':
          case 'auth/invalid-credential':
            setError('Email atau password salah.');
            break;
          case 'auth/wrong-password':
            setError('Password salah.');
            break;
          case 'auth/too-many-requests':
            setError('Terlalu banyak percobaan login. Coba lagi nanti.');
            break;
          case 'auth/invalid-email':
            setError('Format email tidak valid.');
            break;
          default:
            if (!error) setError(firebaseError.message || 'Terjadi kesalahan saat login.');
        }
      }
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Login with Google
  const loginWithGoogle = async (expectedRole: 'owner' | 'tenant') => {
    setLoading(true);
    setError(null);
    try {
      const provider = new GoogleAuthProvider();
      const credential = await signInWithPopup(auth, provider);
      const user = credential.user;

      // Check if user profile exists
      const userDoc = await getDoc(doc(db, 'users', user.uid));
      
      if (userDoc.exists()) {
        const profile = userDoc.data() as UserProfile;
        if (profile.role !== expectedRole) {
          await firebaseSignOut(auth);
          const roleName = expectedRole === 'owner' ? 'Owner' : 'Pencari/Penghuni';
          setError(`Akun Google ini sudah terdaftar sebagai ${profile.role === 'owner' ? 'Owner' : 'Pencari/Penghuni'}. Silakan login di halaman ${roleName} yang sesuai.`);
          throw new Error('Role mismatch');
        }
        setUserProfile(profile);
      } else {
        // Create new profile for Google sign-in
        const profile: UserProfile = {
          uid: user.uid,
          displayName: user.displayName || '',
          email: user.email || '',
          phone: user.phoneNumber || '',
          role: expectedRole,
          onboardingCompleted: true,
          createdAt: serverTimestamp(),
        };
        await setDoc(doc(db, 'users', user.uid), profile);
        setUserProfile(profile);
      }
    } catch (err: unknown) {
      const firebaseError = err as { code?: string; message?: string };
      if (firebaseError.code === 'auth/popup-closed-by-user') {
        setError(null); // User cancelled, no error
      } else if (firebaseError.code) {
        if (!error) setError(firebaseError.message || 'Terjadi kesalahan saat login dengan Google.');
      }
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = async () => {
    setError(null);
    try {
      await firebaseSignOut(auth);
      setCurrentUser(null);
      setUserProfile(null);
    } catch (err: unknown) {
      const firebaseError = err as { message?: string };
      setError(firebaseError.message || 'Terjadi kesalahan saat logout.');
      throw err;
    }
  };

  const value: AuthContextType = {
    currentUser,
    userProfile,
    loading,
    error,
    clearError,
    registerWithEmail,
    loginWithEmail,
    loginWithGoogle,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
