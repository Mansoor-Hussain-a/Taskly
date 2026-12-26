import { useEffect, type Dispatch, type RefObject, type SetStateAction } from "react";
type Props = {
  elementRef: RefObject<HTMLElement | null> ,
  setShowList :  Dispatch<SetStateAction<boolean>>
};
function useOutClick({elementRef , setShowList} : Props){
useEffect(() => {
    function handleOutClick(event: MouseEvent) {
      if (!(event.target instanceof Node)) return;
      if (!elementRef.current?.contains(event.target)) {
        setShowList(false);
      }
    }
    window.addEventListener("click", handleOutClick);
    return () => {
      window.removeEventListener("click", handleOutClick);
    };
  }, []);
}
export default useOutClick
 