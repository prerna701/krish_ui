import { useState, useEffect } from 'react';
import type { BeforeAfterCase } from '../types';
import { fetchBeforeAfterCases } from '../services/beforeAfterService';

export const useBeforeAfterCases = () => {
    const [cases, setCases] = useState<BeforeAfterCase[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCases = async () => {
            try {
                const data = await fetchBeforeAfterCases();
                setCases(data);
            } catch (error) {
                console.error('Failed to fetch cases', error);
            } finally {
                setLoading(false);
            }
        };

        fetchCases();
    }, []);

    return { cases, loading };
};
