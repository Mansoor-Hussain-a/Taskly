import {
  createContext,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import useAddFormData, { type AddFormDataType } from "../hooks/useAddFormData";
type AddFormContextValue = {
  addFormData: AddFormDataType;
  setAddFormData: Dispatch<SetStateAction<AddFormDataType>>;
};

const AddFormContext = createContext<AddFormContextValue | undefined>(
  undefined,
);
export default function AddFormProvider({ children }: { children: ReactNode }) {
  const { addFormData, setAddFormData } = useAddFormData();

  return (
    <AddFormContext.Provider value={{ addFormData, setAddFormData }}>
      {children}
    </AddFormContext.Provider>
  );
}
