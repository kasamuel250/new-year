import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { Gift } from 'lucide-react'

export default function ThreeGift({ opening, reducedMotion = false, onActivate }) {
  const mountRef = useRef(null)
  const openingRef = useRef(opening)
  const onActivateRef = useRef(onActivate)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    openingRef.current = opening
  }, [opening])

  useEffect(() => {
    onActivateRef.current = onActivate
  }, [onActivate])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
    } catch (error) {
      setFailed(true)
      return undefined
    }

    let disposed = false
    const width = mount.clientWidth || 360
    const height = mount.clientHeight || 360
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    renderer.setPixelRatio(dpr)
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.18
    renderer.domElement.setAttribute('aria-hidden', 'true')
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100)
    camera.position.set(0, 1.15, 8.6)
    camera.lookAt(0, 0.15, 0)

    const root = new THREE.Group()
    root.position.y = -0.12
    scene.add(root)

    const baseMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x5b1022,
      roughness: 0.36,
      metalness: 0.32,
      clearcoat: 0.9,
      clearcoatRoughness: 0.22,
    })
    const lidMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x6d1428,
      roughness: 0.3,
      metalness: 0.35,
      clearcoat: 1,
      clearcoatRoughness: 0.18,
    })
    const goldMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xd8b66a,
      roughness: 0.22,
      metalness: 0.9,
      emissive: 0x2b1c05,
      emissiveIntensity: 0.6,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
    })

    const geometries = []
    const materials = [baseMaterial, lidMaterial, goldMaterial]

    const base = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.3, 2.2), baseMaterial)
    base.position.y = -0.36
    geometries.push(base.geometry)
    root.add(base)

    const baseRibbonA = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.32, 2.24), goldMaterial)
    baseRibbonA.position.y = -0.36
    geometries.push(baseRibbonA.geometry)
    root.add(baseRibbonA)

    const baseRibbonB = new THREE.Mesh(new THREE.BoxGeometry(2.24, 1.32, 0.24), goldMaterial)
    baseRibbonB.position.y = -0.36
    geometries.push(baseRibbonB.geometry)
    root.add(baseRibbonB)

    const lidGroup = new THREE.Group()
    lidGroup.position.y = 0.45
    root.add(lidGroup)

    const lid = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.4, 2.4), lidMaterial)
    geometries.push(lid.geometry)
    lidGroup.add(lid)

    const lidRibbonA = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.44, 2.46), goldMaterial)
    geometries.push(lidRibbonA.geometry)
    lidGroup.add(lidRibbonA)

    const lidRibbonB = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.44, 0.26), goldMaterial)
    geometries.push(lidRibbonB.geometry)
    lidGroup.add(lidRibbonB)

    const bowGroup = new THREE.Group()
    bowGroup.position.y = 0.28
    lidGroup.add(bowGroup)

    const loopGeometry = new THREE.TorusGeometry(0.32, 0.075, 12, 36)
    geometries.push(loopGeometry)

    const loopLeft = new THREE.Mesh(loopGeometry, goldMaterial)
    loopLeft.position.set(-0.26, 0.08, 0)
    loopLeft.rotation.set(0.35, 0.6, 0.5)
    loopLeft.scale.set(1, 0.78, 0.62)
    bowGroup.add(loopLeft)

    const loopRight = new THREE.Mesh(loopGeometry, goldMaterial)
    loopRight.position.set(0.26, 0.08, 0)
    loopRight.rotation.set(0.35, -0.6, -0.5)
    loopRight.scale.set(1, 0.78, 0.62)
    bowGroup.add(loopRight)

    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 20), goldMaterial)
    geometries.push(knot.geometry)
    bowGroup.add(knot)

    const tailGeometry = new THREE.BoxGeometry(0.11, 0.55, 0.04)
    geometries.push(tailGeometry)
    const tailLeft = new THREE.Mesh(tailGeometry, goldMaterial)
    tailLeft.position.set(-0.2, -0.22, 0.18)
    tailLeft.rotation.set(0.1, 0.2, 0.55)
    bowGroup.add(tailLeft)
    const tailRight = new THREE.Mesh(tailGeometry, goldMaterial)
    tailRight.position.set(0.2, -0.22, 0.18)
    tailRight.rotation.set(0.1, -0.2, -0.55)
    bowGroup.add(tailRight)

    const glowCanvas = document.createElement('canvas')
    glowCanvas.width = 256
    glowCanvas.height = 256
    const gctx = glowCanvas.getContext('2d')
    const gradient = gctx.createRadialGradient(128, 128, 0, 128, 128, 128)
    gradient.addColorStop(0, 'rgba(216,182,106,0.55)')
    gradient.addColorStop(0.45, 'rgba(160,110,60,0.18)')
    gradient.addColorStop(1, 'rgba(0,0,0,0)')
    gctx.fillStyle = gradient
    gctx.fillRect(0, 0, 256, 256)
    const glowTexture = new THREE.CanvasTexture(glowCanvas)
    const glowMaterial = new THREE.MeshBasicMaterial({
      map: glowTexture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.8,
    })
    const glow = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), glowMaterial)
    glow.rotation.x = -Math.PI / 2
    glow.position.y = -1.05
    scene.add(glow)

    const ambient = new THREE.AmbientLight(0x40304a, 1.15)
    scene.add(ambient)

    const key = new THREE.DirectionalLight(0xfff1d2, 2.4)
    key.position.set(3.2, 6, 4.5)
    scene.add(key)

    const goldLight = new THREE.PointLight(0xd8b66a, 24, 12, 2)
    goldLight.position.set(-2.8, 2.4, 3)
    scene.add(goldLight)

    const rimLight = new THREE.PointLight(0x8a1a33, 20, 14, 2)
    rimLight.position.set(3.2, -0.6, -3.2)
    scene.add(rimLight)

    const burstLight = new THREE.PointLight(0xffdda0, 0, 10, 2)
    burstLight.position.set(0, 0.8, 0.4)
    scene.add(burstLight)

    const particleCount = reducedMotion ? 40 : 150
    const particlePositions = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount; i += 1) {
      const radius = 1.6 + Math.random() * 1.9
      const angle = Math.random() * Math.PI * 2
      particlePositions[i * 3] = Math.cos(angle) * radius
      particlePositions[i * 3 + 1] = -0.9 + Math.random() * 3.1
      particlePositions[i * 3 + 2] = Math.sin(angle) * radius
    }
    const particleGeometry = new THREE.BufferGeometry()
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3))
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xf0d194,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const particles = new THREE.Points(particleGeometry, particleMaterial)
    root.add(particles)

    const burstCount = reducedMotion ? 60 : 260
    const burstPositions = new Float32Array(burstCount * 3)
    const burstVelocities = new Float32Array(burstCount * 3)
    const burstGeometry = new THREE.BufferGeometry()
    burstGeometry.setAttribute('position', new THREE.BufferAttribute(burstPositions, 3))
    const burstMaterial = new THREE.PointsMaterial({
      color: 0xffe3a6,
      size: 0.07,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const burst = new THREE.Points(burstGeometry, burstMaterial)
    root.add(burst)
    let burstStarted = false

    const pointer = { x: 0, y: 0 }
    const onPointerMove = (event) => {
      const rect = mount.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1
    }
    const onClick = () => {
      if (onActivateRef.current) onActivateRef.current()
    }

    if (!reducedMotion) {
      mount.addEventListener('pointermove', onPointerMove)
    }
    renderer.domElement.addEventListener('click', onClick)
    renderer.domElement.style.cursor = 'pointer'

    const clock = new THREE.Clock()
    let elapsed = 0
    let openProgress = 0
    let frame = 0

    const animate = () => {
      if (disposed) return
      frame = requestAnimationFrame(animate)
      const delta = Math.min(clock.getDelta(), 0.05)
      elapsed += delta

      if (!reducedMotion) {
        root.rotation.y += delta * 0.28
        root.position.y = -0.12 + Math.sin(elapsed * 1.1) * 0.04
        particles.rotation.y -= delta * 0.08
        camera.position.x += (pointer.x * 0.55 - camera.position.x) * 0.04
        camera.position.y += (1.15 - pointer.y * 0.35 - camera.position.y) * 0.04
        camera.lookAt(0, 0.15, 0)
        goldLight.intensity = 22 + Math.sin(elapsed * 1.5) * 5
      }

      if (openingRef.current) {
        if (!burstStarted) {
          burstStarted = true
          for (let i = 0; i < burstCount; i += 1) {
            burstPositions[i * 3] = (Math.random() - 0.5) * 0.6
            burstPositions[i * 3 + 1] = 0.2 + Math.random() * 0.4
            burstPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.6
            const theta = Math.random() * Math.PI * 2
            const phi = Math.random() * Math.PI * 0.55
            const speed = 0.7 + Math.random() * 2.1
            burstVelocities[i * 3] = Math.cos(theta) * Math.sin(phi) * speed
            burstVelocities[i * 3 + 1] = Math.cos(phi) * speed + 0.6
            burstVelocities[i * 3 + 2] = Math.sin(theta) * Math.sin(phi) * speed
          }
          burstGeometry.attributes.position.needsUpdate = true
        }

        openProgress = Math.min(1, openProgress + delta * 0.62)
        const eased = 1 - Math.pow(1 - openProgress, 3)
        lidGroup.position.y = 0.45 + eased * 1.35
        lidGroup.rotation.z = eased * 0.2
        lidGroup.rotation.x = -eased * 0.1
        burstLight.intensity = eased * 55
        burstMaterial.opacity = Math.sin(Math.min(openProgress * 1.35, 1) * Math.PI) * 0.95
        glowMaterial.opacity = 0.8 + eased * 0.6

        for (let i = 0; i < burstCount; i += 1) {
          const index = i * 3
          burstPositions[index] += burstVelocities[index] * delta
          burstPositions[index + 1] += burstVelocities[index + 1] * delta
          burstPositions[index + 2] += burstVelocities[index + 2] * delta
          burstVelocities[index + 1] -= 1.15 * delta
        }
        burstGeometry.attributes.position.needsUpdate = true
      }

      renderer.render(scene, camera)
    }

    animate()

    const resizeObserver = new ResizeObserver(() => {
      const nextWidth = mount.clientWidth || width
      const nextHeight = mount.clientHeight || height
      camera.aspect = nextWidth / nextHeight
      camera.updateProjectionMatrix()
      renderer.setSize(nextWidth, nextHeight)
    })
    resizeObserver.observe(mount)

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      mount.removeEventListener('pointermove', onPointerMove)
      renderer.domElement.removeEventListener('click', onClick)
      geometries.forEach((geometry) => geometry.dispose())
      materials.forEach((material) => material.dispose())
      particleGeometry.dispose()
      particleMaterial.dispose()
      burstGeometry.dispose()
      burstMaterial.dispose()
      glowTexture.dispose()
      glowMaterial.dispose()
      glow.geometry.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [reducedMotion])

  if (failed) {
    return (
      <div className="gift-fallback" aria-hidden="true">
        <Gift size={72} strokeWidth={1} />
      </div>
    )
  }

  return (
    <div
      ref={mountRef}
      className="three-gift"
      aria-hidden="true"
      data-cursor="hover"
    />
  )
}
