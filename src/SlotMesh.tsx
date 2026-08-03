interface SlotMeshProps {
    position: [number, number, number]
    colour: string;
}

export function SlotMesh({position, colour}: SlotMeshProps) {
    return (
        <mesh position={position}>
            <sphereGeometry />
            <meshStandardMaterial color={colour} />
        </mesh>
    )
}