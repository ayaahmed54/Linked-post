import { createContext, useState } from 'react';

export const CounterContext = createContext();

export default function CounterContextProvider({ children }) {
  const [Counter, setCounter] = useState(0);

  return  <CounterContext.Provider value={{ Counter, setCounter }}>
      {children}
    </CounterContext.Provider>
  
}