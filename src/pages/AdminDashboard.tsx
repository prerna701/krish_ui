import React, { useState } from 'react';
import { apiClient } from '../services/apiClient';

const AdminDashboard: React.FC = () => {
    const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
    
    // Login State
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loginError, setLoginError] = useState('');

    // Upload State
    const [label, setLabel] = useState('');
    const [beforeFile, setBeforeFile] = useState<File | null>(null);
    const [afterFile, setAfterFile] = useState<File | null>(null);
    const [status, setStatus] = useState('');

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoginError('');
        try {
            const data = await apiClient.login({ email, password });
            const newToken = data.tokens.access.token;
            setToken(newToken);
            localStorage.setItem('adminToken', newToken);
        } catch (err: any) {
            setLoginError(err.message || 'Login failed');
        }
    };

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!label || !beforeFile || !afterFile) {
            setStatus('Please provide all fields (label, before, after)');
            return;
        }

        setStatus('Uploading...');
        const formData = new FormData();
        formData.append('label', label);
        formData.append('before', beforeFile);
        formData.append('after', afterFile);

        try {
            await apiClient.uploadBeforeAfterCase(formData);
            setStatus('Success! The new case has been uploaded.');
            setLabel('');
            setBeforeFile(null);
            setAfterFile(null);
        } catch (err: any) {
            setStatus(err.message || 'Upload failed');
        }
    };

    if (!token) {
        return (
            <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
                <h2 className="text-2xl font-bold mb-6 text-gray-800">Admin Login</h2>
                {loginError && <div className="text-red-500 mb-4">{loginError}</div>}
                <form onSubmit={handleLogin} className="flex flex-col gap-4">
                    <input 
                        type="email" 
                        placeholder="Admin Email"
                        className="border p-2 rounded"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                    <input 
                        type="password" 
                        placeholder="Password"
                        className="border p-2 rounded"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit" className="bg-[#6b472e] text-white p-2 rounded font-bold hover:bg-[#5a3a24]">
                        Login
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="max-w-xl mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Upload Before & After</h2>
                <button 
                    onClick={() => { setToken(''); localStorage.removeItem('adminToken'); }}
                    className="text-sm text-red-500 hover:underline"
                >
                    Logout
                </button>
            </div>
            
            {status && (
                <div className={`mb-4 p-3 rounded ${status.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                    {status}
                </div>
            )}
            
            <form onSubmit={handleUpload} className="flex flex-col gap-5">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Treatment Label</label>
                    <input 
                        type="text" 
                        value={label}
                        onChange={e => setLabel(e.target.value)}
                        className="w-full border p-2 rounded"
                        placeholder="e.g. Acne Treatment"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Before Image</label>
                    <input 
                        type="file" 
                        accept="image/*"
                        onChange={e => setBeforeFile(e.target.files ? e.target.files[0] : null)}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">After Image</label>
                    <input 
                        type="file" 
                        accept="image/*"
                        onChange={e => setAfterFile(e.target.files ? e.target.files[0] : null)}
                        className="w-full border p-2 rounded"
                        required
                    />
                </div>

                <button type="submit" className="bg-[#6b472e] text-white p-3 rounded font-bold hover:bg-[#5a3a24] mt-2">
                    Upload Case
                </button>
            </form>
        </div>
    );
};

export default AdminDashboard;
