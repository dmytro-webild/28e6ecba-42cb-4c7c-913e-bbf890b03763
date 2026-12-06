import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";

const createRoundedRectShape = (w: number, h: number, r: number) => {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  shape.moveTo(x + r, y);
  shape.lineTo(x + w - r, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + r);
  shape.lineTo(x + w, y + h - r);
  shape.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  shape.lineTo(x + r, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - r);
  shape.lineTo(x, y + r);
  shape.quadraticCurveTo(x, y, x + r, y);
  return shape;
};

const createHollowRectShape = (w: number, h: number, r: number, thickness: number) => {
  const outer = createRoundedRectShape(w, h, r);
  const innerPath = createRoundedRectShape(w - thickness * 2, h - thickness * 2, Math.max(0.02, r - thickness));
  outer.holes.push(innerPath);
  return outer;
};

const createLiquidSurfaceGeometry = (w: number, h: number, depth: number) => {
  const geo = new THREE.BoxGeometry(w, h, depth, 32, 32, 4);
  const pos = geo.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    // Apply smooth fluid wave displacement to create the liquid glass ripple look
    if (Math.abs(v.z) >= depth * 0.4) {
      const dist = Math.sqrt(v.x * v.x + v.y * v.y);
      const wave1 = Math.sin(v.x * 3.5 + v.y * 2.8) * 0.045;
      const wave2 = Math.cos(v.x * 2.2 - v.y * 4.1) * 0.035;
      const centerDistortion = Math.sin(dist * 4.0) * 0.03;
      const ripple = wave1 + wave2 + centerDistortion;
      v.z += Math.sign(v.z) * ripple;
    }
    pos.setXYZ(i, v.x, v.y, v.z);
  }

  geo.computeVertexNormals();
  return geo;
};

export default function LiquidGlassSculpture() {
  const materials = useParts(
    () => ({
      glass: new THREE.MeshPhysicalMaterial({
        name: "glass",
        color: new THREE.Color("rgb(240, 248, 252)"),
        metalness: 0.1,
        roughness: 0.03,
        transmission: 0.94,
        ior: 1.52,
        thickness: 0.85,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        transparent: true,
        opacity: 0.95,
        reflectivity: 0.92,
      }),
      liquidCore: new THREE.MeshPhysicalMaterial({
        name: "liquidCore",
        color: new THREE.Color("rgb(215, 248, 238)"),
        metalness: 0.05,
        roughness: 0.06,
        transmission: 0.90,
        ior: 1.48,
        thickness: 1.25,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        transparent: true,
        opacity: 0.90,
      }),
      frame: new THREE.MeshPhysicalMaterial({
        name: "frame",
        color: new THREE.Color("rgb(20, 22, 26)"),
        metalness: 0.85,
        roughness: 0.25,
        clearcoat: 0.6,
        clearcoatRoughness: 0.12,
      }),
      chrome: new THREE.MeshStandardMaterial({
        name: "chrome",
        color: new THREE.Color("rgb(180, 185, 195)"),
        metalness: 0.98,
        roughness: 0.14,
      }),
    }),
    [],
  );

  const geometries = useParts(() => {
    // 1. Main Left Square Frame & Glass Slab
    const mainFrameShape = createHollowRectShape(1.4, 1.4, 0.18, 0.12);
    const mainFrameGeo = new THREE.ExtrudeGeometry(mainFrameShape, {
      depth: 0.32,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 4,
      curveSegments: 32,
    });
    mainFrameGeo.translate(0, 0, -0.16);

    const mainGlassGeo = createLiquidSurfaceGeometry(1.14, 1.14, 0.26);

    // 2. Upper Right Square Frame & Glass Slab
    const subFrameShape = createHollowRectShape(0.75, 0.75, 0.12, 0.09);
    const subFrameGeo = new THREE.ExtrudeGeometry(subFrameShape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 4,
      curveSegments: 32,
    });
    subFrameGeo.translate(0, 0, -0.14);

    const subGlassGeo = createLiquidSurfaceGeometry(0.56, 0.56, 0.22);

    // 3. Fluid Channel Paths (connecting left block, arch bridge, right extension)
    // Connecting Channel from Main Left to Top Right
    const pathUpper = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.05, 0.4, 0),
      new THREE.Vector3(0.12, 0.45, 0),
      new THREE.Vector3(0.15, 0.65, 0),
    ]);
    const tubeUpperGeo = new THREE.TubeGeometry(pathUpper, 32, 0.07, 16, false);

    // Bottom Inverted V Arch Bridge
    const archPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.6, -0.55, 0),
      new THREE.Vector3(-0.25, -0.55, 0),
      new THREE.Vector3(0.1, -0.25, 0),
      new THREE.Vector3(0.45, -0.55, 0),
      new THREE.Vector3(0.8, -0.55, 0),
    ]);
    const archTubeFrameGeo = new THREE.TubeGeometry(archPath, 48, 0.1, 16, false);
    const archTubeGlassGeo = new THREE.TubeGeometry(archPath, 48, 0.075, 16, false);

    // Horizontal Flow Channels extending to the Right
    const rightPath1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.75, 0.2, 0),
      new THREE.Vector3(1.05, 0.08, 0),
      new THREE.Vector3(1.45, 0.08, 0),
    ]);
    const rightPath2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.75, -0.05, 0),
      new THREE.Vector3(1.05, -0.08, 0),
      new THREE.Vector3(1.45, -0.08, 0),
    ]);
    const rightTube1Geo = new THREE.TubeGeometry(rightPath1, 32, 0.065, 16, false);
    const rightTube2Geo = new THREE.TubeGeometry(rightPath2, 32, 0.065, 16, false);

    // Bottom Left Extension Arm
    const leftArmPath = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.75, -0.42, 0),
      new THREE.Vector3(-0.75, -0.62, 0),
      new THREE.Vector3(-1.15, -0.62, 0),
    ]);
    const leftArmGeo = new THREE.TubeGeometry(leftArmPath, 32, 0.08, 16, false);
    const leftArmGlassGeo = new THREE.TubeGeometry(leftArmPath, 32, 0.06, 16, false);

    return {
      mainFrame: mainFrameGeo,
      mainGlass: mainGlassGeo,
      subFrame: subFrameGeo,
      subGlass: subGlassGeo,
      tubeUpper: tubeUpperGeo,
      archTubeFrame: archTubeFrameGeo,
      archTubeGlass: archTubeGlassGeo,
      rightTube1: rightTube1Geo,
      rightTube2: rightTube2Geo,
      leftArm: leftArmGeo,
      leftArmGlass: leftArmGlassGeo,
    };
  }, []);

  return (
    <group name="liquid-glass-sculpture">
      <group name="part-structure">
        {/* Main Left Square Block */}
        <group position={[-0.75, 0.3, 0]}>
          <mesh name="main-frame" geometry={geometries.mainFrame} material={materials.frame} />
          <mesh name="main-glass" geometry={geometries.mainGlass} material={materials.glass} />
        </group>

        {/* Upper Right Square Block */}
        <group position={[0.45, 0.65, 0]}>
          <mesh name="sub-frame" geometry={geometries.subFrame} material={materials.frame} />
          <mesh name="sub-glass" geometry={geometries.subGlass} material={materials.glass} />
        </group>

        {/* Upper Connecting Channel Tube */}
        <mesh name="tube-upper" geometry={geometries.tubeUpper} material={materials.glass} />

        {/* Bottom Arch Bridge Structure */}
        <mesh name="arch-frame" geometry={geometries.archTubeFrame} material={materials.frame} />
        <mesh name="arch-glass" geometry={geometries.archTubeGlass} material={materials.glass} />

        {/* Right Flowing Channels */}
        <mesh name="right-channel-1" geometry={geometries.rightTube1} material={materials.glass} />
        <mesh name="right-channel-2" geometry={geometries.rightTube2} material={materials.glass} />

        {/* Bottom Left Arm */}
        <mesh name="left-arm-frame" geometry={geometries.leftArm} material={materials.frame} />
        <mesh name="left-arm-glass" geometry={geometries.leftArmGlass} material={materials.glass} />
      </group>
    </group>
  );
}
