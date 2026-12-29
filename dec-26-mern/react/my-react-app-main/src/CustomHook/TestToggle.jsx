import { useToggle } from "./useToggle"

export const TestToggle = () => {
    const [value, toggle] = useToggle()
    return (
        <>
            {
                value &&
                <h1> hello world </h1>
            }
            <button onClick={toggle}>
                toggle show hide
            </button>
        </>
    )
} 