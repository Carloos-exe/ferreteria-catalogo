import { QueryClient } from '@tanstack/react-query'
//Para anejar server state, da caché, recarga, estados e invalidación tras mutaciones
//oK, queryClient es el cerebro
export const queryClient = new QueryClient ({ 
    defaultOptions: {
        queries: {
            staleTime: 1000 * 30, //30s: Datos frescos, para evitar refetch innecesario. Decide cuando un dato se vuelve viejito
            retry: 1, //Reintentar 1 vez ante fallo de red
            refetchOnWindowFocus: false
        }
    }
})

