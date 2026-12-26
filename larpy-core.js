(() => {
  let activeController = null;

async function loadThreeEngine() {
  const sources = [
    "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
    "https://esm.sh/three@0.170.0?bundle",
    "https://unpkg.com/three@0.170.0/build/three.module.js"
  ];
  let lastError = null;
  for (const source of sources) {
    try {
      return await import(source);
    } catch (error) {
      lastError = error;
      console.warn("Three.js source unavailable:", source, error);
    }
  }
  throw lastError || new Error("No Three.js source could be loaded");
}

  async function initLarpyCore() {
    const stage = document.getElementById("larpy-core-stage");

    if (!stage) {
      if (activeController) activeController.destroy();
      activeController = null;
      return;
    }
    if (activeController && activeController.stage === stage && !activeController.destroyed) return;
    if (activeController) activeController.destroy();

    const controller = {
      stage,
      destroyed: false,
      destroy() {}
    };
    activeController = controller;
    stage.classList.remove("is-error");
    stage.querySelector(".core-render-status")?.remove();
    stage.dataset.state = "loading";

    const canvas = document.createElement("canvas");
    canvas.className = "larpy-core-canvas";
    canvas.setAttribute("aria-label", "Interactive 3D orbital mechanism. Drag to rotate; use arrow keys to inspect.");
    canvas.tabIndex = 0;
    stage.appendChild(canvas);

    const resetButton = document.getElementById("larpy-core-reset");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let renderer = null;
    let paletteObserver = null;
    let animationId = 0;
    let resizeObserver = null;
    let visibilityObserver = null;
    let isVisible = true;
    let animateFrame = null;

    const stopAnimation = () => {
      if (animationId) cancelAnimationFrame(animationId);
      animationId = 0;
    };
    const startAnimation = () => {
      if (!animationId && animateFrame && !controller.destroyed) {
        animationId = requestAnimationFrame(animateFrame);
      }
    };
    const visibilityHandler = () => {
      if (document.hidden) stopAnimation();
      else if (isVisible) startAnimation();
    };

    controller.destroy = () => {
      if (controller.destroyed) return;
      controller.destroyed = true;
      stopAnimation();
      resizeObserver?.disconnect();
      paletteObserver?.disconnect();
      visibilityObserver?.disconnect();
      document.removeEventListener("visibilitychange", visibilityHandler);
      if (renderer) {
        renderer.dispose();
        renderer = null;
      }
      canvas.remove();
      stage.classList.remove("is-live");
      if (stage.isConnected) stage.dataset.state = "fallback";
    };

    try {
      // Try multiple ESM sources. Never replace the interactive 3D model with a fake 2D rendering.
      const THREE = await loadThreeEngine();
      if (controller.destroyed || !stage.isConnected) {
        controller.destroy();
        return;
      }

      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance"
      });
      const mobileViewport = window.matchMedia("(max-width: 760px)").matches;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobileViewport ? 1.2 : 1.7));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.18;
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
      camera.position.set(0, 0, 8.5);

      const hemisphereLight = new THREE.HemisphereLight(0xa6d8e7, 0x09131c, 1.15);
      scene.add(hemisphereLight);
      const ambientLight = new THREE.AmbientLight(0x7d9eae, 0.42);
      scene.add(ambientLight);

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

        group.add(new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 14, 180), titanium));
        group.add(new THREE.Mesh(
          new THREE.TorusGeometry(radius - tube * 1.18, 0.018, 8, 160), brightMetal
        ));
        group.add(new THREE.Mesh(
          new THREE.TorusGeometry(radius + tube * 1.12, 0.012, 8, 160), darkMetal
        ));

        const tickCount = options.ticks || 72;
        const majorCount = Math.ceil(tickCount / 6);
        const ticks = new THREE.InstancedMesh(tickGeometry, brightMetal, tickCount - majorCount);
        const longTicks = new THREE.InstancedMesh(longTickGeometry, brightMetal, majorCount);
        const dummy = new THREE.Object3D();
        let minorIndex = 0;
        let majorIndex = 0;

        for (let i = 0; i < tickCount; i++) {
          const angle = (i / tickCount) * Math.PI * 2;
          const major = i % 6 === 0;
          dummy.position.set(Math.cos(angle) * (radius + tube * 1.55), Math.sin(angle) * (radius + tube * 1.55), 0);
          dummy.rotation.set(0, 0, angle + Math.PI / 2);
          dummy.updateMatrix();
          if (major) longTicks.setMatrixAt(majorIndex++, dummy.matrix);
          else ticks.setMatrixAt(minorIndex++, dummy.matrix);
        }
        ticks.instanceMatrix.needsUpdate = true;
        longTicks.instanceMatrix.needsUpdate = true;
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

        const struts = options.struts || 8;
        for (let i = 0; i < struts; i++) {
          const angle = (i / struts) * Math.PI * 2;
          const innerRadius = radius - tube * 1.0;
          const outerRadius = radius - tube * 0.28;
          addRod(group,
            [Math.cos(angle) * innerRadius, Math.sin(angle) * innerRadius, 0.012],
            [Math.cos(angle + 0.1) * outerRadius, Math.sin(angle + 0.1) * outerRadius, 0.012],
            0.012, i % 2 ? darkMetal : cyanMetal
          );
        }
        return group;
      }

      const outer = makeGimbal(2.28, 0.09, [0.18, 0.04, -0.07], { ticks: 96, bolts: 16, struts: 16, boltScale: 1.0 });
      const middle = makeGimbal(1.84, 0.075, [1.02, 0.14, 0.5], { ticks: 72, bolts: 12, struts: 12 });
      const inner = makeGimbal(1.43, 0.065, [0.42, 0.93, -0.42], { ticks: 60, bolts: 10, struts: 10 });

      // Hinge housings ride with the outer gimbal, not independently in world space.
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
        outer.add(pod);
      }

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

      const core = new THREE.Group();
      root.add(core);
      const crystal = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72, 1), crystalMaterial);
      core.add(crystal);
      const outerEdgeMaterial = new THREE.LineBasicMaterial({
        color: 0x6ed9e9, transparent: true, opacity: 0.66
      });
      const innerEdgeMaterial = new THREE.LineBasicMaterial({
        color: 0x31bdd7, transparent: true, opacity: 0.9
      });
      core.add(new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.735, 1)),
        outerEdgeMaterial
      ));
      core.add(new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(0.48, 1)),
        innerEdgeMaterial
      ));
      core.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.27, 1), cyanGlow));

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

      const innerMarkers = new THREE.Group();
      inner.add(innerMarkers);
      for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const marker = new THREE.Mesh(
          new THREE.SphereGeometry(0.025, 10, 8),
          i % 3 === 0 ? cyanGlow : brightMetal
        );
        marker.position.set(Math.cos(angle) * 1.43, Math.sin(angle) * 1.43, 0.075);
        innerMarkers.add(marker);
      }

      const applyCorePalette = () => {
        const purple = document.documentElement.classList.contains("larp-mode");
        const palette = purple ? {
          hemisphere: 0xe7d5ff,
          ground: 0x170b28,
          ambient: 0x9b70c4,
          rim: 0x9b4de0,
          top: 0xd8b4fe,
          core: 0xc084fc,
          metal: 0x8c4ac4,
          metalEmissive: 0x3b145c,
          glow: 0xe9d5ff,
          glowEmissive: 0x9333ea,
          crystal: 0xc4a2dc,
          outerEdge: 0xd8b4fe,
          innerEdge: 0xa855f7
        } : {
          hemisphere: 0xa6d8e7,
          ground: 0x09131c,
          ambient: 0x7d9eae,
          rim: 0x3aaeca,
          top: 0x9beaff,
          core: 0x16b8d5,
          metal: 0x267d91,
          metalEmissive: 0x063e50,
          glow: 0x6ce7f7,
          glowEmissive: 0x19b9d8,
          crystal: 0x8eabb4,
          outerEdge: 0x6ed9e9,
          innerEdge: 0x31bdd7
        };

        // Recolor only lights and materials: preserve the 3D geometry, camera and motion.
        hemisphereLight.color.setHex(palette.hemisphere);
        hemisphereLight.groundColor.setHex(palette.ground);
        ambientLight.color.setHex(palette.ambient);
        rimLight.color.setHex(palette.rim);
        topLight.color.setHex(palette.top);
        coreLight.color.setHex(palette.core);
        cyanMetal.color.setHex(palette.metal);
        cyanMetal.emissive.setHex(palette.metalEmissive);
        cyanGlow.color.setHex(palette.glow);
        cyanGlow.emissive.setHex(palette.glowEmissive);
        crystalMaterial.color.setHex(palette.crystal);
        outerEdgeMaterial.color.setHex(palette.outerEdge);
        innerEdgeMaterial.color.setHex(palette.innerEdge);
      };

      paletteObserver = new MutationObserver(applyCorePalette);
      paletteObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["class"]
      });
      applyCorePalette();

      stage.classList.add("is-live");
      stage.dataset.state = "ready";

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

      animateFrame = (now) => {
        if (controller.destroyed) return;
        animationId = requestAnimationFrame(animateFrame);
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

      if ("IntersectionObserver" in window) {
        visibilityObserver = new IntersectionObserver((entries) => {
          isVisible = entries.some((entry) => entry.isIntersecting);
          if (isVisible) startAnimation();
          else stopAnimation();
        }, { threshold: 0.02 });
        visibilityObserver.observe(stage);
      }
      document.addEventListener("visibilitychange", visibilityHandler);
      startAnimation();

      canvas.addEventListener("webglcontextlost", (event) => {
        event.preventDefault();
        controller.destroy();
        if (stage.isConnected) {
          stage.classList.add("is-error");
          stage.dataset.state = "error";
          const status = document.createElement("div");
          status.className = "core-render-status";
          status.textContent = "GRAPHICS CONTEXT LOST · RELOAD TO RESTART";
          status.setAttribute("role", "status");
          stage.appendChild(status);
        }
      }, { once: true });
    } catch (error) {
      console.error("L.A.R.P.Y. 3D core could not initialize.", error);
      controller.destroy();
      if (stage.isConnected) {
        stage.classList.add("is-error");
        stage.dataset.state = "error";
        const status = document.createElement("div");
        status.className = "core-render-status";
        status.textContent = "3D ENGINE UNAVAILABLE · CHECK WEBGL / CONNECTION";
        status.setAttribute("role", "status");
        stage.appendChild(status);
      }
    }
  }

  window.initLarpyCore = initLarpyCore;
  initLarpyCore();

  // Recreate the 3D scene when returning to the homepage after client-side navigation.
  const retryCoreOnRouteChange = () => {
    requestAnimationFrame(() => {
      if (document.getElementById("larpy-core-stage")) initLarpyCore();
      else if (activeController) {
        activeController.destroy();
        activeController = null;
      }
    });
  };
  window.addEventListener("hashchange", retryCoreOnRouteChange);
  window.addEventListener("pageshow", retryCoreOnRouteChange);
})();
