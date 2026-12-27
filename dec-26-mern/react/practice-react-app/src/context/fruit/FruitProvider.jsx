import { FruitContext } from "./FruitContext"
import { MyFruit } from "./MyFruit"

export const FruitProvider = () => {

    return (
        <FruitContext.Provider value="apple">
            <MyFruit></MyFruit>
        </FruitContext.Provider>
    )
}