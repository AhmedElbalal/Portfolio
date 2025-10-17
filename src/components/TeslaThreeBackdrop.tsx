import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function TeslaThreeBackdrop() {
  const mountRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const mount = mountRef.current!
    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, mount.clientWidth / mount.clientHeight, 0.1, 1000)
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(mount.clientWidth, mount.clientHeight)
    mount.appendChild(renderer.domElement)

    const grid = new THREE.GridHelper(50, 50, 0x888888, 0x222222)
    ;(grid.material as THREE.Material).transparent = true
    ;(grid.material as any).opacity = 0.15
    scene.add(grid)

    const ambient = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambient)
    const point = new THREE.PointLight(0xffffff, 0.8)
    point.position.set(5, 10, 10)
    scene.add(point)

    camera.position.set(0, 5, 10)

    const onResize = () => {
      const w = mount.clientWidth
      const h = mount.clientHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', onResize)

    let animId: number
    const animate = () => {
      animId = requestAnimationFrame(animate)
      grid.rotateY(0.0015)
      renderer.render(scene, camera)
    }
    animate()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      mount.removeChild(renderer.domElement)
      renderer.dispose()
    }
  }, [])

  return <div ref={mountRef} className="absolute inset-0 -z-10" />
}
