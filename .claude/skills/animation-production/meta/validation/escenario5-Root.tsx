import React from 'react';
import {Composition, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import {PerspectiveCamera} from 'three';
const Cam: React.FC<{x:number; fov:number}> = ({x, fov}) => {
  const camera = useThree(s => s.camera) as PerspectiveCamera;
  camera.position.set(x, 1.7, 11); camera.fov = fov; camera.lookAt(0, 1.4, -3); camera.updateProjectionMatrix();
  return null;
};
const Panels: React.FC = () => {
  const f = useCurrentFrame(); const {width, height} = useVideoConfig();
  const x = interpolate(f, [0, 89], [-3, 3], {easing: Easing.bezier(0.65,0,0.35,1)});
  const fov = 2 * Math.atan(12 / interpolate(f, [0, 89], [24, 85])) * 180 / Math.PI;
  const P = [[-3,1.5,2,'#8C7BFF'],[3.6,2.4,-2,'#FF9F43'],[-2.4,0.9,-7,'#2ED573'],[2,1.4,-12,'#FF6B9A']] as const;
  return <ThreeCanvas width={width} height={height} style={{background:'#07080B'}}>
    <Cam x={x} fov={fov}/>
    <ambientLight intensity={0.6}/><pointLight position={[0,5,8]} intensity={80}/>
    <fog attach="fog" args={['#07080B', 10, 40]}/>
    {P.map(([px,py,pz,c],i) => <mesh key={i} position={[px,py,pz]}><boxGeometry args={[3.2,2,0.05]}/><meshStandardMaterial color={c}/></mesh>)}
  </ThreeCanvas>;
};
export const Root: React.FC = () => <Composition id="Three" component={Panels} durationInFrames={90} fps={30} width={1280} height={720}/>;
