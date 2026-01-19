import { createContext } from 'react';

export interface EditContextType {
    isEditMode: boolean;
    setIsEditMode: (value: boolean) => void;
}

export const EditContext = createContext<EditContextType>({
    isEditMode: false,
    setIsEditMode: () => { },
});
