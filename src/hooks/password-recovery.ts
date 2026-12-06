import { createContext, useContext } from "react";
export const RecoveryContext = createContext(false);
export function usePasswordRecovery() {
  return useContext(RecoveryContext);
}
