import { ActionButton } from "./ActionButton"

export const Contact = () => {
    return(
        <div>
            <h1>Contact us</h1>
            <ActionButton onClick={() => alert("Button clicked!")} label="Click Me" />
        </div>
    )
}