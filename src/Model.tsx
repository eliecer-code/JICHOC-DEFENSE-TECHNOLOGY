import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function Model({ onUnavailable }: { onUnavailable: () => void }) {
  const mount = useRef<HTMLDivElement>(null);
  const unavailable = useRef(onUnavailable);
  unavailable.current = onUnavailable;

  useEffect(() => {
    const host = mount.current!;
    const canvas = document.createElement('canvas');
    let renderer: THREE.WebGLRenderer;
    try {
      const context = canvas.getContext('webgl2', { antialias: true });
      if (!context) { unavailable.current(); return; }
      renderer = new THREE.WebGLRenderer({ canvas, context, antialias: true });
    } catch {
      unavailable.current();
      return;
    }
    host.append(canvas);
    const world = new THREE.Scene();
    world.background = new THREE.Color('#14283b');
    const camera = new THREE.OrthographicCamera(-6, 6, 4, -4, 0.1, 100);
    camera.position.set(11, 9, 14);
    camera.lookAt(0, 0.9, 0);
    world.add(new THREE.HemisphereLight(0xcbe5f5, 0x263b4e, 2.5));
    const key = new THREE.DirectionalLight(0xd9e7f4, 3.1);
    key.position.set(-3, 9, 6);
    world.add(key);
    const meshes: THREE.Mesh[] = [];
    const slab = (dimensions: [number, number, number], position: [number, number, number], color: string) => {
      const geometry = new THREE.BoxGeometry(...dimensions);
      const mesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color, roughness: 0.82 }));
      mesh.position.set(...position);
      world.add(mesh);
      meshes.push(mesh);
    };
    slab([9, .24, 7], [0, -.24, 0], '#324f64');
    slab([6, .32, 4.5], [0, .07, 0], '#87a0ad');
    slab([1.8, 2.7, 3.2], [-1.6, 1.45, -.4], '#648094');
    slab([1.3, 1.65, 2.2], [1.75, .94, -.4], '#58778b');
    slab([6.8, .26, 3.8], [.2, 2.92, -.6], '#a4b8c0');
    slab([2.4, .15, 2.7], [1.52, 3.1, -.63], '#7f9aa8');
    slab([.28, 1.55, 1.6], [.48, .86, -.4], '#8da3af');
    const grid = new THREE.GridHelper(24, 24, 0x536f82, 0x345063);
    grid.position.y = -.38;
    world.add(grid);
    const render = () => {
      if (document.hidden) return;
      const { width, height } = host.getBoundingClientRect();
      if (width <= 0 || height <= 0) return;
      const aspect = width / height;
      const half = Math.max(3.8, 5.6 / aspect);
      camera.left = -half * aspect;
      camera.right = half * aspect;
      camera.top = half;
      camera.bottom = -half;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(width, height, false);
      renderer.render(world, camera);
    };
    const lost = (event: Event) => { event.preventDefault(); unavailable.current(); };
    canvas.addEventListener('webglcontextlost', lost);
    document.addEventListener('visibilitychange', render);
    const resize = new ResizeObserver(render);
    resize.observe(host);
    render();
    return () => {
      resize.disconnect();
      document.removeEventListener('visibilitychange', render);
      canvas.removeEventListener('webglcontextlost', lost);
      for (const mesh of meshes) {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      }
      grid.geometry.dispose();
      grid.material.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);
  return <div className="model-canvas" role="img" aria-label="Maqueta arquitectónica ficticia en 3D" ref={mount}/>;
}
