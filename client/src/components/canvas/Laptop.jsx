import { useGLTF } from "@react-three/drei";

const Laptop = () => {

const model = useGLTF("/models/laptop.glb");

return (

<primitive

object={model.scene}

scale={2}

/>

);

}

export default Laptop;