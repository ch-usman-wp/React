import { ActionButton } from "./ActionButton"

export const NewsLetter = () => {
    return(
        <div>
            <h1>Subscribe to our newsletter</h1>
            <input type="email" placeholder="Enter your email" />
            <ActionButton onClick={() => alert("Subscribed!")} label="Subscribe" />
        </div>
    )
}