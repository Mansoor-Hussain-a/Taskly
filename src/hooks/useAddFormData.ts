import { useState } from "react";
export type AddFormDataType = {};
export default function useAddFormData() {
  const [addFormData, setAddFormData] = useState<AddFormDataType>({});
  return { addFormData, setAddFormData };
}
