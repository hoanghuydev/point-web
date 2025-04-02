import { useState, useEffect } from "react";

 const useDebouncedValue = (value: string, delay: number = 500) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => {
            clearTimeout(handler); // Cleanup timeout on value change
        };
    }, [value, delay]);

    return debouncedValue;
};

 export default useDebouncedValue;