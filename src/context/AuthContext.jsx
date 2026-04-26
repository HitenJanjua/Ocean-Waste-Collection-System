import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for saved token and user on load
        const storedUserInfo = localStorage.getItem('oceanWasteAdmin');
        if (storedUserInfo) {
            setUser(JSON.parse(storedUserInfo));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        try {
            const res = await fetch('http://localhost:5001/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();

            if (res.ok) {
                setUser(data);
                localStorage.setItem('oceanWasteAdmin', JSON.stringify(data));
                return { success: true };
            } else {
                return { success: false, message: data.message || 'Login failed' };
            }
        } catch (error) {
            return { success: false, message: 'Network error connecting to backend' };
        }
    };

    const signup = async (email, password, role) => {
        try {
            const res = await fetch('http://localhost:5001/api/auth/setup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role })
            });
            const data = await res.json();

            if (res.ok) {
                setUser(data);
                localStorage.setItem('oceanWasteAdmin', JSON.stringify(data));
                return { success: true };
            } else {
                return { success: false, message: data.message || 'Signup failed' };
            }
        } catch (error) {
            return { success: false, message: 'Network error connecting to backend' };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('oceanWasteAdmin');
    };

    const value = {
        user,
        login,
        signup,
        logout,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};
