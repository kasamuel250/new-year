import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function ChristmasTree({ reducedMotion = false }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return undefined

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    } catch (error) {
      return undefined
    }

    const width = mount.clientWidth || 480
    const height = mount.clientHeight || 520
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8)

    renderer.setPixelRatio(dpr)
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.05
    renderer.domElement.setAttribute('aria-hidden', 'true')
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 80)
    camera.position.set(0, 1.25, 11.2)
    camera.lookAt(0, 0.35, 0)

    const root = new THREE.Group()
    scene.add(root)

    const tree = new THREE.Group()
    tree.position.y = -2.1
    root.add(tree)

    const geometries = []
    const disposedMaterials = []

    const green = new THREE.MeshStandardMaterial({
      color: 0x123c32,
      roughness: 0.82,
      metalness: 0.12,
      emissive: 0x04120e,
      emissiveIntensity: 0.7,
    })
    const deepGreen = new THREE.MeshStandardMaterial({
      color: 0x0c2a23,
      roughness: 0.9,
      metalness: 0.1,
    })
    const gold = new THREE.MeshStandardMaterial({
      color: 0xd8b66a,
      roughness: 0.24,
      metalness: 0.9,
      emissive: 0x3a2709,
      emissiveIntensity: 0.9,
    })
    const ivory = new THREE.MeshStandardMaterial({
      color: 0xfff8ec,
      roughness: 0.35,
      metalness: 0.35,
      emissive: 0x2a2415,
      emissiveIntensity: 0.3,
    })
    const wine = new THREE.MeshStandardMaterial({
      color: 0x8a1a33,
      roughness: 0.35,
      metalness: 0.4,
      emissive: 0x2c0710,
      emissiveIntensity: 0.5,
    })
    const bark = new THREE.MeshStandardMaterial({
      color: 0x2a1a14,
      roughness: 0.95,
      metalness: 0.05,
    })
    const snowMat = new THREE.MeshStandardMaterial({
      color: 0xdde8e0,
      roughness: 0.95,
      metalness: 0.02,
      side: THREE.DoubleSide,
    })
    disposedMaterials.push(green, deepGreen, gold, ivory, wine, bark, snowMat)

    const trunkGeometry = new THREE.CylinderGeometry(0.26, 0.36, 1.2, 16)
    geometries.push(trunkGeometry)
    const trunk = new THREE.Mesh(trunkGeometry, bark)
    trunk.position.y = 0.55
    tree.add(trunk)

    const layers = [
      { radius: 1.9, height: 1.55, y: 0.95 },
      { radius: 1.56, height: 1.4, y: 1.62 },
      { radius: 1.24, height: 1.25, y: 2.2 },
      { radius: 0.94, height: 1.1, y: 2.72 },
      { radius: 0.64, height: 0.95, y: 3.16 },
    ]

    layers.forEach((layer, layerIndex) => {
      const coneGeometry = new THREE.ConeGeometry(layer.radius, layer.height, 34, 1)
      geometries.push(coneGeometry)
      const cone = new THREE.Mesh(coneGeometry, layerIndex % 2 === 0 ? green : deepGreen)
      cone.position.y = layer.y
      tree.add(cone)

      const capGeometry = new THREE.ConeGeometry(
        layer.radius * 0.72,
        layer.height * 0.3,
        34,
        1,
        true,
      )
      geometries.push(capGeometry)
      const cap = new THREE.Mesh(capGeometry, snowMat)
      cap.position.y = layer.y + layer.height * 0.35
      tree.add(cap)
    })

    const ornamentPalette = [gold, ivory, wine]
    const ornamentGeometry = new THREE.SphereGeometry(0.085, 14, 14)
    geometries.push(ornamentGeometry)
    const ornamentGroup = new THREE.Group()
    tree.add(ornamentGroup)

    let ornamentIndex = 0
    layers.forEach((layer, layerIndex) => {
      const count = 7 - Math.min(layerIndex, 3)
      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + layerIndex * 0.7
        const yOffset = (i % 3) * 0.22 - 0.2
        const y = layer.y + yOffset
        const heightRatio = Math.min(1, Math.max(0, (y - (layer.y - layer.height / 2)) / layer.height))
        const surfaceRadius = layer.radius * (1 - heightRatio) * 0.94 + 0.06
        const mesh = new THREE.Mesh(
          ornamentGeometry,
          ornamentPalette[ornamentIndex % ornamentPalette.length],
        )
        mesh.position.set(
          Math.cos(angle) * surfaceRadius,
          y,
          Math.sin(angle) * surfaceRadius,
        )
        const scale = 0.8 + (ornamentIndex % 4) * 0.16
        mesh.scale.setScalar(scale)
        ornamentGroup.add(mesh)
        ornamentIndex += 1
      }
    })

    const starShape = new THREE.Shape()
    for (let i = 0; i < 10; i += 1) {
      const angle = (i / 10) * Math.PI * 2 - Math.PI / 2
      const radius = i % 2 === 0 ? 0.42 : 0.17
      const x = Math.cos(angle) * radius
      const y = Math.sin(angle) * radius
      if (i === 0) starShape.moveTo(x, y)
      else starShape.lineTo(x, y)
    }
    starShape.closePath()
    const starGeometry = new THREE.ExtrudeGeometry(starShape, {
      depth: 0.14,
      bevelEnabled: true,
      bevelSize: 0.025,
      bevelThickness: 0.02,
      bevelSegments: 1,
    })
    starGeometry.center()
    geometries.push(starGeometry)
    const starMaterial = new THREE.MeshStandardMaterial({
      color: 0xf3d795,
      roughness: 0.18,
      metalness: 0.85,
      emissive: 0xd8b66a,
      emissiveIntensity: 2.2,
    })
    disposedMaterials.push(starMaterial)
    const star = new THREE.Mesh(starGeometry, starMaterial)
    star.position.y = 3.95
    tree.add(star)

    const starLight = new THREE.PointLight(0xffd77a, 26, 9, 2)
    starLight.position.set(0, 3.95, 0.4)
    tree.add(starLight)

    const lightCount = reducedMotion ? 60 : 180
    const lightPositions = new Float32Array(lightCount * 3)
    for (let i = 0; i < lightCount; i += 1) {
      const t = i / lightCount
      const angle = t * Math.PI * 11
      const radius = 1.86 * (1 - t) * 0.98 + 0.1
      lightPositions[i * 3] = Math.cos(angle) * radius
      lightPositions[i * 3 + 1] = 0.35 + t * 3.35
      lightPositions[i * 3 + 2] = Math.sin(angle) * radius
    }
    const lightGeometry = new THREE.BufferGeometry()
    lightGeometry.setAttribute('position', new THREE.BufferAttribute(lightPositions, 3))
    const lightMaterial = new THREE.PointsMaterial({
      color: 0xffdda0,
      size: 0.06,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    geometries.push(lightGeometry)
    disposedMaterials.push(lightMaterial)
    const fairyLights = new THREE.Points(lightGeometry, lightMaterial)
    tree.add(fairyLights)

    const groundGeometry = new THREE.CircleGeometry(5.6, 64)
    geometries.push(groundGeometry)
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x0b1c18,
      roughness: 0.9,
      metalness: 0.1,
    })
    disposedMaterials.push(groundMaterial)
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = -2.12
    root.add(ground)

    const moundGeometry = new THREE.SphereGeometry(1, 20, 16)
    geometries.push(moundGeometry)
    for (let i = 0; i < 7; i += 1) {
      const mound = new THREE.Mesh(moundGeometry, snowMat)
      const angle = (i / 7) * Math.PI * 2
      mound.position.set(Math.cos(angle) * (1.9 + (i % 3) * 0.5), -2.18, Math.sin(angle) * (1.4 + (i % 2) * 0.6))
      mound.scale.set(0.6 + (i % 3) * 0.3, 0.12, 0.45 + (i % 2) * 0.3)
      mound.rotation.y = angle
      root.add(mound)
    }

    const snowCount = reducedMotion ? 90 : 420
    const snowPositions = new Float32Array(snowCount * 3)
    const snowSpeeds = new Float32Array(snowCount)
    for (let i = 0; i < snowCount; i += 1) {
      snowPositions[i * 3] = (Math.random() - 0.5) * 11
      snowPositions[i * 3 + 1] = -1.6 + Math.random() * 7
      snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 9
      snowSpeeds[i] = 0.18 + Math.random() * 0.35
    }
    const snowGeometry = new THREE.BufferGeometry()
    snowGeometry.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3))
    const snowPointsMaterial = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
      depthWrite: false,
      sizeAttenuation: true,
    })
    geometries.push(snowGeometry)
    disposedMaterials.push(snowPointsMaterial)
    const snow = new THREE.Points(snowGeometry, snowPointsMaterial)
    root.add(snow)

    const ambient = new THREE.AmbientLight(0x43343d, 1.15)
    scene.add(ambient)

    const keyLight = new THREE.DirectionalLight(0xfff2d6, 2.2)
    keyLight.position.set(4, 6, 6)
    scene.add(keyLight)

    const goldLight = new THREE.PointLight(0xd8b66a, 26, 16, 2)
    goldLight.position.set(-4, 2.4, 4)
    scene.add(goldLight)

    const rimLight = new THREE.PointLight(0x7c1830, 22, 16, 2)
    rimLight.position.set(4, 0.2, -4)
    scene.add(rimLight)

    const pointer = { x: 0, y: 0 }
    const onPointerMove = (event) => {
      const rect = mount.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = ((event.clientY - rect.top) / rect.height) * 2 - 1
    }
    if (!reducedMotion) mount.addEventListener('pointermove', onPointerMove)

    let visible = true
    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      },
      { threshold: 0.05 },
    )
    visibilityObserver.observe(mount)

    const clock = new THREE.Clock()
    let elapsed = 0
    let frame = 0

    const animate = () => {
      frame = requestAnimationFrame(animate)
      const delta = Math.min(clock.getDelta(), 0.045)
      if (!visible) return
      elapsed += delta

      if (!reducedMotion) {
        tree.rotation.y += delta * 0.14
        fairyLights.rotation.y -= delta * 0.05
        lightMaterial.opacity = 0.65 + Math.sin(elapsed * 2.1) * 0.22
        lightMaterial.size = 0.055 + Math.sin(elapsed * 1.7) * 0.012
        star.rotation.y += delta * 0.5
        starMaterial.emissiveIntensity = 1.9 + Math.sin(elapsed * 1.6) * 0.5
        starLight.intensity = 22 + Math.sin(elapsed * 1.6) * 6
        ornamentGroup.children.forEach((child, index) => {
          child.position.y += Math.sin(elapsed * 0.9 + index) * 0.0004
        })

        root.rotation.y += (pointer.x * 0.14 - root.rotation.y) * 0.03
        camera.position.x += (pointer.x * 0.55 - camera.position.x) * 0.03
        camera.position.y += (1.25 - pointer.y * 0.4 - camera.position.y) * 0.03
        camera.lookAt(0, 0.35, 0)

        const positions = snowGeometry.attributes.position.array
        for (let i = 0; i < snowCount; i += 1) {
          const index = i * 3
          positions[index + 1] -= snowSpeeds[i] * delta
          positions[index] += Math.sin(elapsed * 0.6 + i) * 0.0015
          if (positions[index + 1] < -2.1) {
            positions[index + 1] = 5.2
            positions[index] = (Math.random() - 0.5) * 11
            positions[index + 2] = (Math.random() - 0.5) * 9
          }
        }
        snowGeometry.attributes.position.needsUpdate = true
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
      cancelAnimationFrame(frame)
      visibilityObserver.disconnect()
      resizeObserver.disconnect()
      mount.removeEventListener('pointermove', onPointerMove)
      geometries.forEach((geometry) => geometry.dispose())
      disposedMaterials.forEach((material) => material.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement)
      }
    }
  }, [reducedMotion])

  return <div ref={mountRef} className="christmas-tree-canvas" aria-hidden="true" />
}
