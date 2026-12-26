(() => {
  const stage = document.getElementById("larpy-core-stage");
  if (!stage) return;

  const resetButton = document.getElementById("larpy-core-reset");
  const fallback = stage.querySelector(".larpy-core-fallback");
  let renderer = null;
  let animationId = 0;
  let resizeObserver = null;
  let isVisible = true;
  let isDisposed = false;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const canvas = document.createElement("canvas");
  canvas.className = "larpy-core-canvas";
  canvas.setAttribute("aria-label", "Interactive 3D orbital mechanism. Drag to rotate; use arrow keys to inspect.");
  canvas.tabIndex = 0;
  stage.appendChild(canvas);

  const showFallback = () => {
    if (isDisposed) return;
    if (renderer) {
      renderer.dispose();
      renderer = null;
    }
    cancelAnimationFrame(animationId);
    canvas.remove();
    stage.classList.remove("is-live");
    stage.dataset.state = "fallback";
  };

  const start = async () => {
    try {
      // Pinned, browser-native Three.js module. If the CDN or WebGL is unavailable,
      // the SVG fallback remains visible and the rest of the portfolio is unaffected.
      const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
      if (isDisposed || !stage.isConnected) return;

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
      camera.position.set(0, 0, 8.5);

      scene.add(new THREE.HemisphereLight(0xa6d8e7, 0x09131c, 1.15));
      scene.add(new THREE.AmbientLight(0x7d9eae, 0.42));

      const keyLight = new THREE.DirectionalLight(0xe4f2ff, 3.2);
      keyLight.position.set(-4.5, 5.5, 6);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0x3aaeca, 3.6);
      rimLight.position.set(5, 1.2, -4);
      scene.add(rimLight);

      const topLight = new THREE.PointLight(0x9beaff, 32, 12, 2);
      topLight.position.set(0.5, 3.4, 2.2);
      scene.add(topLight);

      const coreLight = new THREE.PointLight(0x16b8d5, 8, 5, 2);
      coreLight.position.set(0, 0, 0.3);
      scene.add(coreLight);

      const root = new THREE.Group();
      scene.add(root);

      const titanium = new THREE.MeshPhysicalMaterial({
        color: 0x66727a, metalness: 0.94, roughness: 0.23,
        clearcoat: 0.72, clearcoatRoughness: 0.18
      });
      const brightMetal = new THREE.MeshStandardMaterial({
        color: 0xb4c0c5, metalness: 0.96, roughness: 0.19
      });
      const darkMetal = new THREE.MeshStandardMaterial({
        color: 0x1a242c, metalness: 0.9, roughness: 0.29
      });
      const cyanMetal = new THREE.MeshStandardMaterial({
        color: 0x267d91, metalness: 0.78, roughness: 0.24,
        emissive: 0x063e50, emissiveIntensity: 0.62
      });
      const cyanGlow = new THREE.MeshStandardMaterial({
        color: 0x6ce7f7, metalness: 0.35, roughness: 0.2,
        emissive: 0x19b9d8, emissiveIntensity: 2.1
      });
      const crystalMaterial = new THREE.MeshPhysicalMaterial({
        color: 0x8eabb4, metalness: 0.34, roughness: 0.13,
        transparent: true, opacity: 0.34, transmission: 0.18,
        thickness: 0.7, clearcoat: 1, clearcoatRoughness: 0.08,
        side: THREE.DoubleSide, flatShading: true
      });

      const sphereGeometry = new THREE.SphereGeometry(1, 20, 14);
      const boltGeometry = new THREE.CylinderGeometry(0.035, 0.035, 0.026, 12);
      const tickGeometry = new THREE.BoxGeometry(0.018, 0.075, 0.025);
      const longTickGeometry = new THREE.BoxGeometry(0.026, 0.14, 0.032);

      function addBolt(group, x, y, z, scale = 1) {
        const bolt = new THREE.Mesh(boltGeometry, brightMetal);
        bolt.position.set(x, y, z);
        bolt.rotation.x = Math.PI / 2;
        bolt.scale.setScalar(scale);
        group.add(bolt);
        const slot = new THREE.Mesh(new THREE.BoxGeometry(0.028 * scale, 0.006 * scale, 0.004), darkMetal);
        slot.position.set(x, y, z + 0.016 * scale);
        group.add(slot);
      }

      function addRod(group, from, to, radius, material) {
        const a = new THREE.Vector3(from[0], from[1], from[2]);
        const b = new THREE.Vector3(to[0], to[1], to[2]);
        const direction = new THREE.Vector3().subVectors(b, a);
        const length = direction.length();
        const rod = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 10), material);
        rod.position.copy(a).add(b).multiplyScalar(0.5);
        rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
        group.add(rod);
        return rod;
      }

      function makeGimbal(radius, tube, tilt, options = {}) {
        const group = new THREE.Group();
        group.rotation.set(tilt[0], tilt[1], tilt[2]);
        root.add(group);

        const main = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 14, 180), titanium);
        group.add(main);
        group.add(new THREE.Mesh(
          new THREE.TorusGeometry(radius - tube * 1.18, 0.018, 8, 160), brightMetal
        ));
        group.add(new THREE.Mesh(
          new THREE.TorusGeometry(radius + tube * 1.12, 0.012, 8, 160), darkMetal
        ));

        const tickCount = options.ticks || 72;
        const ticks = new THREE.InstancedMesh(tickGeometry, brightMetal, tickCount);
        const longTicks = new THREE.InstancedMesh(longTickGeometry, brightMetal, Math.ceil(tickCount / 6));
        const dummy = new THREE.Object3D();
        let longIndex = 0;

        for (let i = 0; i < tickCount; i++) {
          const angle = (i / tickCount) * Math.PI * 2;
          const major = i % 6 === 0;
          dummy.position.set(Math.cos(angle) * (radius + tube * 1.55), Math.sin(angle) * (radius + tube * 1.55), 0);
          dummy.rotation.set(0, 0, angle + Math.PI / 2);
          dummy.updateMatrix();
          if (major) longTicks.setMatrixAt(longIndex++, dummy.matrix);
          else ticks.setMatrixAt(i - Math.floor(i / 6) - 1, dummy.matrix);
        }
        ticks.count = tickCount - Math.ceil(tickCount / 6);
        longTicks.count = longIndex;
        group.add(ticks, longTicks);

        const boltCount = options.bolts || 12;
        for (let i = 0; i < boltCount; i++) {
          const angle = (i / boltCount) * Math.PI * 2;
          addBolt(group,
            Math.cos(angle) * radius,
            Math.sin(angle) * radius,
            tube * 0.88,
            options.boltScale || 0.8
          );
        }

        // Short internal trusses give the hoops a machined instrument-like structure.
        const struts = options.struts || 8;
        for (let i = 0; i < struts; i++) {
          const angle = (i / struts) * Math.PI * 2;
          const inner = radius - tube * 1.0;
          const outer = radius - tube * 0.28;
          addRod(group,
            [Math.cos(angle) * inner, Math.sin(angle) * inner, 0.012],
            [Math.cos(angle + 0.1) * outer, Math.sin(angle + 0.1) * outer, 0.012],
            0.012, i % 2 ? darkMetal : cyanMetal
          );
        }
        return group;
      }

      const outer = makeGimbal(2.28, 0.09, [0.18, 0.04, -0.07], { ticks: 96, bolts: 16, struts: 16, boltScale: 1.0 });
      const middle = makeGimbal(1.84, 0.075, [1.02, 0.14, 0.5], { ticks: 72, bolts: 12, struts: 12 });
      const inner = makeGimbal(1.43, 0.065, [0.42, 0.93, -0.42], { ticks: 60, bolts: 10, struts: 10 });

      // Outer hinge pods and precision fasteners.
      for (let i = 0; i < 4; i++) {
        const angle = Math.PI / 4 + i * Math.PI / 2;
        const pod = new THREE.Group();
        pod.position.set(Math.cos(angle) * 2.28, Math.sin(angle) * 2.28, 0);
        pod.rotation.z = angle;
        const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.24, 28), darkMetal);
        housing.rotation.x = Math.PI / 2;
        pod.add(housing);
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.045, 28), brightMetal);
        cap.rotation.x = Math.PI / 2;
        cap.position.z = 0.14;
        pod.add(cap);
        const inset = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.05, 24), cyanMetal);
        inset.rotation.x = Math.PI / 2;
        inset.position.z = 0.17;
        pod.add(inset);
        root.add(pod);
      }

      // Radial suspension arms around the central crystal.
      const suspension = new THREE.Group();
      root.add(suspension);
      for (let i = 0; i < 8; i++) {
        const angle = i * Math.PI / 4 + 0.12;
        const from = [Math.cos(angle) * 0.68, Math.sin(angle) * 0.68, 0.03];
        const to = [Math.cos(angle + 0.06) * 1.34, Math.sin(angle + 0.06) * 1.34, 0.02];
        addRod(suspension, from, to, 0.018, i % 2 ? brightMetal : darkMetal);
        const joint = new THREE.Mesh(sphereGeometry, cyanMetal);
        joint.position.set(from[0], from[1], from[2]);
        joint.scale.setScalar(0.045);
        suspension.add(joint);
      }

      // Faceted smoked-glass polyhedron and its illuminated internal lattice.
      const core = new THREE.Group();
      root.add(core);
      const crystalGeometry = new THREE.IcosahedronGeometry(0.72, 1);
      const crystal = new THREE.Mesh(crystalGeometry, crystalMaterial);
      core.add(crystal);

      const crystalEdges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.735, 1)),
        new THREE.LineBasicMaterial({ color: 0x6ed9e9, transparent: true, opacity: 0.66 })
      );
      core.add(crystalEdges);

      const wireGeometry = new THREE.IcosahedronGeometry(0.48, 1);
      const wire = new THREE.LineSegments(
        new THREE.EdgesGeometry(wireGeometry),
        new THREE.LineBasicMaterial({ color: 0x31bdd7, transparent: true, opacity: 0.9 })
      );
      core.add(wire);

      const nucleus = new THREE.Mesh(new THREE.IcosahedronGeometry(0.27, 1), cyanGlow);
      core.add(nucleus);

      const coreOrbitA = new THREE.Mesh(new THREE.TorusGeometry(0.53, 0.012, 8, 100), cyanMetal);
      coreOrbitA.rotation.set(0.62, 0.18, 0.35);
      core.add(coreOrbitA);
      const coreOrbitB = new THREE.Mesh(new THREE.TorusGeometry(0.61, 0.009, 8, 100), brightMetal);
      coreOrbitB.rotation.set(1.2, 0.7, -0.4);
      core.add(coreOrbitB);

      for (let i = 0; i < 6; i++) {
        const angle = i * Math.PI / 3;
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 10), cyanGlow);
        bead.position.set(Math.cos(angle) * 0.52, Math.sin(angle) * 0.52, 0.06);
        core.add(bead);
      }

      // Fine radial indicators on the inner hoop.
      const innerMarkers = new THREE.Group();
      inner.add(innerMarkers);
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const marker = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), i % 3 === 0 ? cyanGlow : brightMetal);
        marker.position.set(Math.cos(angle) * 1.43, Math.sin(angle) * 1.43, 0.075);
        innerMarkers.add(marker);
      }

      stage.classList.add("is-live");
      stage.dataset.state = "ready";
      canvas.focus({ preventScroll: true });

      let yaw = -0.22;
      let pitch = 0.10;
      let velocityX = 0;
      let velocityY = 0;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let lastTime = performance.now();

      canvas.addEventListener("pointerdown", (event) => {
        if (event.pointerType === "mouse" && event.button !== 0) return;
        dragging = true;
        lastX = event.clientX;
        lastY = event.clientY;
        canvas.classList.add("is-dragging");
        canvas.setPointerCapture(event.pointerId);
      });

      canvas.addEventListener("pointermove", (event) => {
        if (!dragging) return;
        const dx = event.clientX - lastX;
        const dy = event.clientY - lastY;
        yaw += dx * 0.008;
        pitch = THREE.MathUtils.clamp(pitch + dy * 0.006, -0.95, 0.95);
        velocityY = dx * 0.0007;
        velocityX = dy * 0.00055;
        lastX = event.clientX;
        lastY = event.clientY;
      });

      const endDrag = () => {
        dragging = false;
        canvas.classList.remove("is-dragging");
      };
      canvas.addEventListener("pointerup", endDrag);
      canvas.addEventListener("pointercancel", endDrag);
      canvas.addEventListener("lostpointercapture", endDrag);

      canvas.addEventListener("keydown", (event) => {
        const step = event.shiftKey ? 0.22 : 0.09;
        if (event.key === "ArrowLeft") yaw -= step;
        else if (event.key === "ArrowRight") yaw += step;
        else if (event.key === "ArrowUp") pitch = THREE.MathUtils.clamp(pitch - step, -0.95, 0.95);
        else if (event.key === "ArrowDown") pitch = THREE.MathUtils.clamp(pitch + step, -0.95, 0.95);
        else return;
        event.preventDefault();
      });

      resetButton?.addEventListener("click", () => {
        yaw = -0.22;
        pitch = 0.10;
        velocityX = 0;
        velocityY = 0;
      });

      const resize = () => {
        const bounds = stage.getBoundingClientRect();
        const width = Math.max(1, Math.round(bounds.width));
        const height = Math.max(1, Math.round(bounds.height));
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(stage);
      resize();

      const visibilityObserver = "IntersectionObserver" in window
        ? new IntersectionObserver((entries) => {
            isVisible = entries.some((entry) => entry.isIntersecting);
          }, { threshold: 0.02 })
        : null;
      visibilityObserver?.observe(stage);

      const animate = (now) => {
        if (isDisposed) return;
        animationId = requestAnimationFrame(animate);
        if (!isVisible || document.hidden) return;

        const delta = Math.min(0.04, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        if (!dragging) {
          if (!reducedMotion.matches) yaw += delta * 0.075;
          yaw += velocityY;
          pitch = THREE.MathUtils.clamp(pitch + velocityX, -0.95, 0.95);
          velocityX *= 0.91;
          velocityY *= 0.91;
        }

        root.rotation.set(pitch, yaw, Math.sin(now * 0.00018) * 0.025);
        if (!reducedMotion.matches) {
          outer.rotation.z += delta * 0.025;
          middle.rotation.z -= delta * 0.047;
          inner.rotation.z += delta * 0.065;
          core.rotation.y += delta * 0.09;
          core.rotation.x += delta * 0.035;
        }
        renderer.render(scene, camera);
      };
      animationId = requestAnimationFrame(animate);

      canvas.addEventListener("webglcontextlost", (event) => {
        event.preventDefault();
        showFallback();
      }, { once: true });
    } catch (error) {
      console.warn("L.A.R.P.Y. 3D core unavailable; showing static fallback.", error);
      showFallback();
    }
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(animationId);
  });
  start();
})();
