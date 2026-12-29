import { useEffect, useState } from "react";

export function useDebouncedValue(value : string, delay : number) {
    const [debouncedQuery, setDebouncedQuery] = useState("");

    useEffect(() => {
        const timeoutId = setTimeout(() => {
          setDebouncedQuery(value);
        }, delay)
    
        return () => clearTimeout(timeoutId);
      }, [value, delay]);

      return debouncedQuery
}