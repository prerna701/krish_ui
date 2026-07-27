import { useState, useEffect } from 'react';
import { apiClient } from '../services/apiClient';
import { BeforeAfterCase } from '../types';

export const useBeforeAfterCases = () => {
    const [cases, setCases] = useState<BeforeAfterCase[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCases = async () => {
            try {
                const data = await apiClient.getBeforeAfterCases();
                setCases(data);
            } catch (error) {
                console.error("Failed to fetch cases", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCases();
    }, []);

    return { cases, loading };
};
