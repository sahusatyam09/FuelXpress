import React, { createContext, useContext, useState, useEffect } from 'react';

const FuelPriceContext = createContext();

export const useFuelPrices = () => {
    const context = useContext(FuelPriceContext);
    if (!context) {
        throw new Error('useFuelPrices must be used within a FuelPriceProvider');
    }
    return context;
};

export const FuelPriceProvider = ({ children }) => {
    const [prices, setPrices] = useState({
        petrol: 106.31,
        diesel: 95.82,
        cng: 76.89,
        autogas: 58.50,
        lpg: 903.00
    });
    const [loading, setLoading] = useState(true);
    const [lastUpdated, setLastUpdated] = useState(new Date());

    const fetchPrices = async () => {
        try {
            const res = await fetch('/api/fuel-prices');
            if (!res.ok) return;
            const json = await res.json();
            if (json.success) {
                setPrices(json.data);
                setLastUpdated(new Date());
            }
        } catch (err) {
            console.error("Failed to fetch live prices:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPrices();
        const interval = setInterval(fetchPrices, 5000); // Poll every 5 seconds
        return () => clearInterval(interval);
    }, []);

    // Get price based on fuel type name (case-insensitive)
    const getPricePerUnit = (fuelType) => {
        const type = fuelType.toLowerCase().replace(/\s/g, '');
        if (type.includes('petrol') && !type.includes('power')) return prices.petrol;
        if (type.includes('powerpetrol')) return parseFloat(prices.petrol) + 5; // Power petrol premium
        if (type.includes('diesel')) return prices.diesel;
        if (type.includes('cng')) return prices.cng;
        if (type.includes('lpg')) return prices.lpg;
        if (type.includes('autogas')) return prices.autogas;
        return prices.petrol; // Default
    };

    const value = {
        prices,
        loading,
        lastUpdated,
        getPricePerUnit,
        refreshPrices: fetchPrices
    };

    return (
        <FuelPriceContext.Provider value={value}>
            {children}
        </FuelPriceContext.Provider>
    );
};
