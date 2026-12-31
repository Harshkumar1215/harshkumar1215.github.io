const reveals = document.querySelectorAll(".reveal");

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            reveals.forEach((element) => element.classList.remove("reveal"));
        } else if (window.gsap && window.ScrollTrigger) {
            gsap.registerPlugin(ScrollTrigger);
            gsap.utils.toArray(".reveal").forEach((element) => {
                gsap.to(element, {
                    opacity: 1,
                    y: 0,
                    duration: 0.75,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: element,
                        start: "top 88%",
                        once: true
                    }
                });
            });
        } else {
            reveals.forEach((element) => {
                element.style.opacity = "1";
                element.style.transform = "none";
            });
        }

        try {
            const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.160.1/build/three.module.js");
            const canvas = document.querySelector("#hero-canvas");
            const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

            const scene = new THREE.Scene();
            const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
            camera.position.set(0, 3.8, 8.6);
            camera.lookAt(0, 0, 0);
            scene.add(new THREE.HemisphereLight(0xc8ffe2, 0x10251d, 2.2));

            const sunlight = new THREE.DirectionalLight(0xffffff, 2.1);
            sunlight.position.set(-3, 7, 5);
            scene.add(sunlight);

            const fillLight = new THREE.PointLight(0x49d891, 7, 12);
            fillLight.position.set(2, 2, 2);
            scene.add(fillLight);

            const world = new THREE.Group();
            scene.add(world);

            const ground = new THREE.Mesh(
                new THREE.PlaneGeometry(24, 24),
                new THREE.MeshStandardMaterial({ color: 0x0b201a, roughness: 0.92, metalness: 0.05 })
            );
            ground.rotation.x = -Math.PI / 2;
            ground.position.y = -1.32;
            world.add(ground);

            const grid = new THREE.GridHelper(24, 24, 0x347957, 0x173b2e);
            grid.position.y = -1.3;
            world.add(grid);

            const materials = {
                stone: new THREE.MeshStandardMaterial({ color: 0x183a2d, roughness: 0.82 }),
                grass: new THREE.MeshStandardMaterial({ color: 0x58c987, roughness: 0.72, emissive: 0x10371f }),
                mint: new THREE.MeshStandardMaterial({ color: 0x98ffd0, roughness: 0.3, emissive: 0x1d7c4c, emissiveIntensity: 0.8 }),
                dark: new THREE.MeshStandardMaterial({ color: 0x0a2119, roughness: 0.5, metalness: 0.25 }),
                orange: new THREE.MeshStandardMaterial({ color: 0xffa05f, roughness: 0.32, emissive: 0x743214, emissiveIntensity: 0.6 })
            };

            function makePlatform(x, y, z, width, depth) {
                const island = new THREE.Group();
                island.position.set(x, y, z);
                const base = new THREE.Mesh(new THREE.BoxGeometry(width, 0.38, depth), materials.stone);
                const top = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 0.1, depth + 0.08), materials.grass);
                base.position.y = -0.2;
                top.position.y = 0.04;
                island.add(base, top);
                world.add(island);
                return island;
            }

            makePlatform(0, -0.68, 0, 3.5, 2.5);
            makePlatform(-2.6, -0.92, 0.8, 1.25, 1.2);
            makePlatform(2.35, -0.92, -0.65, 1.3, 1.25);
            makePlatform(-1.6, -1.03, -1.25, 1.1, 1.05);

            const avatar = new THREE.Group();
            const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.2, 0.42, 4, 8), materials.mint);
            body.position.y = -0.08;
            avatar.add(body);
            const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), materials.orange);
            helmet.position.set(0, 0.44, 0);
            avatar.add(helmet);
            const visor = new THREE.Mesh(
                new THREE.BoxGeometry(0.25, 0.08, 0.08),
                new THREE.MeshBasicMaterial({ color: 0x10251b })
            );
            visor.position.set(0, 0.45, 0.19);
            avatar.add(visor);
            avatar.position.set(0.35, -0.43, 0.15);
            world.add(avatar);

            const portal = new THREE.Mesh(
                new THREE.TorusGeometry(0.72, 0.055, 10, 64),
                new THREE.MeshStandardMaterial({
                    color: 0xffa05f,
                    emissive: 0x9c461d,
                    emissiveIntensity: 1.5,
                    roughness: 0.25
                })
            );
            portal.position.set(0.2, 0.16, -0.82);
            world.add(portal);

            const crystals = [];
            [[-2.25, -0.1, -0.15], [2.65, 0.05, 0.55], [-0.95, 0.35, -1.1]].forEach((position, index) => {
                const crystal = new THREE.Mesh(
                    new THREE.OctahedronGeometry(index === 1 ? 0.28 : 0.2, 0),
                    index === 1 ? materials.orange : materials.mint
                );
                crystal.position.set(position[0], position[1], position[2]);
                crystal.userData.baseY = position[1];
                world.add(crystal);
                crystals.push(crystal);
            });

            function addTree(x, z, scale) {
                const trunk = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.07, 0.1, 0.48, 5),
                    materials.dark
                );
                trunk.position.set(x, -0.36, z);
                world.add(trunk);
                const canopy = new THREE.Mesh(
                    new THREE.ConeGeometry(0.38, 0.9, 5),
                    materials.grass
                );
                canopy.position.set(x, 0.2, z);
                canopy.scale.setScalar(scale);
                world.add(canopy);
            }

            addTree(-1.3, -0.55, 0.82);
            addTree(1.55, -0.48, 0.72);
            addTree(-2.9, 0.62, 0.9);

            const coins = [];
            [-1.4, 1.25, 2.2].forEach((x, index) => {
                const coin = new THREE.Mesh(
                    new THREE.TorusGeometry(0.16, 0.035, 8, 20),
                    materials.orange
                );
                coin.position.set(x, 0.45 + index * 0.12, index % 2 ? -0.45 : 0.7);
                coin.userData.baseY = coin.position.y;
                world.add(coin);
                coins.push(coin);
            });

            const stars = new THREE.Group();
            for (let i = 0; i < 38; i += 1) {
                const star = new THREE.Mesh(
                    new THREE.SphereGeometry(0.018 + Math.random() * 0.025, 6, 6),
                    new THREE.MeshBasicMaterial({ color: i % 4 === 0 ? 0xffa05f : 0x98ffd0 })
                );
                star.position.set((Math.random() - 0.5) * 9, Math.random() * 4 - 1, -2 - Math.random() * 4);
                stars.add(star);
            }
            scene.add(stars);

            let pointerX = 0;
            let pointerY = 0;
            window.addEventListener("pointermove", (event) => {
                pointerX = (event.clientX / window.innerWidth - 0.5) * 0.18;
                pointerY = (event.clientY / window.innerHeight - 0.5) * 0.1;
            }, { passive: true });

            function resize() {
                const rect = canvas.getBoundingClientRect();
                renderer.setSize(rect.width, rect.height, false);
                camera.aspect = rect.width / rect.height;
                camera.updateProjectionMatrix();
                renderer.render(scene, camera);
            }

            const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            function animate(time) {
                if (!reducedMotion) {
                    world.rotation.y += (pointerX - world.rotation.y) * 0.025;
                    camera.position.y += (3.8 + pointerY - camera.position.y) * 0.025;
                    avatar.position.y = -0.43 + Math.sin(time * 0.002) * 0.055;
                    crystals.forEach((crystal, index) => {
                        crystal.rotation.y = time * 0.0007 + index;
                        crystal.position.y = crystal.userData.baseY + Math.sin(time * 0.0015 + index) * 0.08;
                    });
                    coins.forEach((coin, index) => {
                        coin.rotation.y = time * 0.001 + index;
                        coin.position.y = coin.userData.baseY + Math.sin(time * 0.002 + index) * 0.06;
                    });
                    camera.lookAt(0, 0, 0);
                }
                renderer.render(scene, camera);
                if (!reducedMotion) {
                    requestAnimationFrame(animate);
                }
            }

            resize();
            window.addEventListener("resize", resize);
            requestAnimationFrame(animate);
        } catch (error) {
            document.querySelector("#hero-canvas").style.display = "none";
            console.warn("3D hero unavailable:", error);
        }
