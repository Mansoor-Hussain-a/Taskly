import type { KeyboardEvent } from "react";
type Arguments = {
    handleClick : ()  => void , event : KeyboardEvent
}

export default function handleKeyDown({handleClick  , event} : Arguments){
if(event.key !== "Enter") return
handleClick()
}