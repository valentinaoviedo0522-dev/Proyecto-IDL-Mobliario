import * as THREE from 'three';
import { ProductFinish } from '../types';

export interface ModelBuildResult {
  group: THREE.Group;
  partsToExplode: Array<{
    mesh: THREE.Object3D;
    originalPos: THREE.Vector3;
    explodeOffset: THREE.Vector3;
  }>;
  updateFinish: (finish: ProductFinish) => void;
  updateExplode: (factor: number) => void;
  updateLedIntensity: (intensity: number, colorHex: string) => void;
}

export function createFurnitureModel(
  modelType: string,
  initialFinish: ProductFinish,
  isSoftwareGl: boolean
): ModelBuildResult {
  const root = new THREE.Group();
  const partsToExplode: Array<{
    mesh: THREE.Object3D;
    originalPos: THREE.Vector3;
    explodeOffset: THREE.Vector3;
  }> = [];

  const finishColor = new THREE.Color(initialFinish.colorHex);
  const accentColor = new THREE.Color(initialFinish.accentHex);

  // Materials based on finish
  const baseMaterial = new THREE.MeshStandardMaterial({
    color: finishColor,
    roughness: 0.35,
    metalness: 0.15,
  });

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: finishColor.clone().multiplyScalar(0.7),
    roughness: 0.2,
    metalness: 0.85,
  });

  const shelfMaterial = new THREE.MeshStandardMaterial({
    color: finishColor.clone().offsetHSL(0, 0, 0.05),
    roughness: 0.4,
    metalness: 0.25,
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: isSoftwareGl ? 0.4 : 0.65,
    roughness: 0.05,
    metalness: 0.1,
    transmission: isSoftwareGl ? 0 : 0.85,
    ior: 1.5,
    thickness: 0.8,
  });

  const ledMaterial = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    toneMapped: false,
  });

  const accentMaterial = new THREE.MeshStandardMaterial({
    color: accentColor,
    roughness: 0.25,
    metalness: 0.6,
  });

  // Contact shadow under the furniture
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = 128;
  shadowCanvas.height = 128;
  const sctx = shadowCanvas.getContext('2d');
  if (sctx) {
    const grad = sctx.createRadialGradient(64, 64, 10, 64, 64, 60);
    grad.addColorStop(0, 'rgba(0,0,0,0.5)');
    grad.addColorStop(0.5, 'rgba(0,0,0,0.2)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    sctx.fillStyle = grad;
    sctx.fillRect(0, 0, 128, 128);
  }
  const shadowTex = new THREE.CanvasTexture(shadowCanvas);
  const shadowGeo = new THREE.PlaneGeometry(2.4, 1.8);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    opacity: 0.6,
    depthWrite: false,
  });
  const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
  shadowMesh.rotation.x = -Math.PI / 2;
  shadowMesh.position.y = 0.005;
  root.add(shadowMesh);

  // Build model archetype
  if (modelType === 'gondola') {
    // 1. Plinth / Base
    const baseGeo = new THREE.BoxGeometry(1.3, 0.12, 0.86);
    const baseMesh = new THREE.Mesh(baseGeo, metalMaterial);
    baseMesh.position.y = 0.06;
    baseMesh.castShadow = !isSoftwareGl;
    baseMesh.receiveShadow = !isSoftwareGl;
    root.add(baseMesh);

    // 2. Central upright perforated column
    const uprightGeo = new THREE.BoxGeometry(1.26, 1.45, 0.06);
    const uprightMesh = new THREE.Mesh(uprightGeo, baseMaterial);
    uprightMesh.position.y = 0.12 + 1.45 / 2;
    uprightMesh.castShadow = !isSoftwareGl;
    root.add(uprightMesh);

    // 3. Side vertical columns (structural frames)
    const sideColGeo = new THREE.BoxGeometry(0.06, 1.55, 0.12);
    const colLeft = new THREE.Mesh(sideColGeo, metalMaterial);
    colLeft.position.set(-0.62, 1.55 / 2, 0);
    const colRight = new THREE.Mesh(sideColGeo, metalMaterial);
    colRight.position.set(0.62, 1.55 / 2, 0);
    root.add(colLeft, colRight);

    // 4. Shelves on Front & Back (Explodable)
    const shelfGeo = new THREE.BoxGeometry(1.22, 0.03, 0.38);
    const shelfYLevels = [0.35, 0.68, 1.02, 1.35];

    shelfYLevels.forEach((y, idx) => {
      // Front shelf
      const sFront = new THREE.Mesh(shelfGeo, shelfMaterial);
      sFront.position.set(0, y, 0.22);
      sFront.castShadow = !isSoftwareGl;
      sFront.receiveShadow = !isSoftwareGl;
      root.add(sFront);
      partsToExplode.push({
        mesh: sFront,
        originalPos: sFront.position.clone(),
        explodeOffset: new THREE.Vector3(0, 0.15 * (idx + 1), 0.35 + idx * 0.05),
      });

      // Back shelf
      const sBack = new THREE.Mesh(shelfGeo, shelfMaterial);
      sBack.position.set(0, y, -0.22);
      sBack.castShadow = !isSoftwareGl;
      root.add(sBack);
      partsToExplode.push({
        mesh: sBack,
        originalPos: sBack.position.clone(),
        explodeOffset: new THREE.Vector3(0, 0.15 * (idx + 1), -(0.35 + idx * 0.05)),
      });
    });

    // 5. Canopy LED Header Box
    const canopyGeo = new THREE.BoxGeometry(1.28, 0.18, 0.44);
    const canopyMesh = new THREE.Mesh(canopyGeo, metalMaterial);
    canopyMesh.position.y = 1.66;
    canopyMesh.castShadow = !isSoftwareGl;
    root.add(canopyMesh);

    const ledStripGeo = new THREE.BoxGeometry(1.2, 0.04, 0.02);
    const ledFront = new THREE.Mesh(ledStripGeo, ledMaterial);
    ledFront.position.set(0, 1.66, 0.225);
    const ledBack = new THREE.Mesh(ledStripGeo, ledMaterial);
    ledBack.position.set(0, 1.66, -0.225);
    root.add(ledFront, ledBack);

    partsToExplode.push({
      mesh: canopyMesh,
      originalPos: canopyMesh.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0.45, 0),
    });
    partsToExplode.push({
      mesh: ledFront,
      originalPos: ledFront.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0.45, 0.1),
    });
    partsToExplode.push({
      mesh: ledBack,
      originalPos: ledBack.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0.45, -0.1),
    });

  } else if (modelType === 'mostrador') {
    // 1. Lower body / Cabinet
    const bodyGeo = new THREE.BoxGeometry(1.5, 0.75, 0.65);
    const bodyMesh = new THREE.Mesh(bodyGeo, baseMaterial);
    bodyMesh.position.y = 0.75 / 2;
    bodyMesh.castShadow = !isSoftwareGl;
    root.add(bodyMesh);

    // 2. Countertop / Working surface
    const topGeo = new THREE.BoxGeometry(1.56, 0.05, 0.7);
    const topMesh = new THREE.Mesh(topGeo, accentMaterial);
    topMesh.position.y = 0.775;
    topMesh.castShadow = !isSoftwareGl;
    root.add(topMesh);

    // 3. Front Display Glass Showcase
    const glassCaseGeo = new THREE.BoxGeometry(1.42, 0.24, 0.35);
    const glassCaseMesh = new THREE.Mesh(glassCaseGeo, glassMaterial);
    glassCaseMesh.position.set(0, 0.915, 0.13);
    root.add(glassCaseMesh);

    // Glass shelves inside
    const innerGlassShelf = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.015, 0.3),
      glassMaterial
    );
    innerGlassShelf.position.set(0, 0.915, 0.13);
    root.add(innerGlassShelf);

    // 4. Upper Counter / Reception Transaction Ledge
    const ledgeGeo = new THREE.BoxGeometry(1.54, 0.04, 0.22);
    const ledgeMesh = new THREE.Mesh(ledgeGeo, metalMaterial);
    ledgeMesh.position.set(0, 1.055, 0.2);
    root.add(ledgeMesh);

    // 5. LED strip below transaction ledge
    const ledgeLed = new THREE.Mesh(
      new THREE.BoxGeometry(1.48, 0.015, 0.02),
      ledMaterial
    );
    ledgeLed.position.set(0, 1.03, 0.2);
    root.add(ledgeLed);

    // 6. Drawers on the back (operator side)
    const drawerGeo = new THREE.BoxGeometry(0.68, 0.18, 0.42);
    const drawer1 = new THREE.Mesh(drawerGeo, metalMaterial);
    drawer1.position.set(-0.36, 0.58, -0.15);
    const drawer2 = new THREE.Mesh(drawerGeo, metalMaterial);
    drawer2.position.set(0.36, 0.58, -0.15);
    root.add(drawer1, drawer2);

    partsToExplode.push({
      mesh: ledgeMesh,
      originalPos: ledgeMesh.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0.35, 0.15),
    });
    partsToExplode.push({
      mesh: glassCaseMesh,
      originalPos: glassCaseMesh.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0.2, 0.3),
    });
    partsToExplode.push({
      mesh: drawer1,
      originalPos: drawer1.position.clone(),
      explodeOffset: new THREE.Vector3(-0.15, 0, -0.45),
    });
    partsToExplode.push({
      mesh: drawer2,
      originalPos: drawer2.position.clone(),
      explodeOffset: new THREE.Vector3(0.15, 0, -0.45),
    });

  } else if (modelType === 'gavetero') {
    // Pharmacy high density medicine tower
    const frameGeo = new THREE.BoxGeometry(1.02, 2.02, 0.62);
    const frameMesh = new THREE.Mesh(frameGeo, metalMaterial);
    frameMesh.position.y = 1.01;
    frameMesh.castShadow = !isSoftwareGl;
    root.add(frameMesh);

    // Interior cutout hollow
    const innerCavity = new THREE.Mesh(
      new THREE.BoxGeometry(0.96, 1.94, 0.58),
      baseMaterial
    );
    innerCavity.position.set(0, 1.01, 0.02);
    root.add(innerCavity);

    // 24 modular drawers (4 columns x 6 rows)
    const colCount = 3;
    const rowCount = 6;
    const dWidth = 0.28;
    const dHeight = 0.28;
    const dDepth = 0.52;
    const dGeo = new THREE.BoxGeometry(dWidth, dHeight, dDepth);

    for (let c = 0; c < colCount; c++) {
      for (let r = 0; r < rowCount; r++) {
        const dMesh = new THREE.Mesh(dGeo, shelfMaterial);
        const xPos = -0.32 + c * 0.32;
        const yPos = 0.2 + r * 0.31;
        dMesh.position.set(xPos, yPos, 0.02);
        dMesh.castShadow = !isSoftwareGl;
        root.add(dMesh);

        // Aluminum label handle
        const handleGeo = new THREE.BoxGeometry(0.14, 0.04, 0.02);
        const handle = new THREE.Mesh(handleGeo, accentMaterial);
        handle.position.set(0, 0, dDepth / 2 + 0.012);
        dMesh.add(handle);

        // Stagger explode for some drawers
        if ((c + r) % 2 === 0) {
          partsToExplode.push({
            mesh: dMesh,
            originalPos: dMesh.position.clone(),
            explodeOffset: new THREE.Vector3(0, 0, 0.35 + ((r * 3 + c) % 4) * 0.08),
          });
        }
      }
    }

  } else if (modelType === 'optica-panel') {
    // Optical Backlit Frame Mural
    const backPanelGeo = new THREE.BoxGeometry(1.24, 1.9, 0.06);
    const backPanelMesh = new THREE.Mesh(backPanelGeo, metalMaterial);
    backPanelMesh.position.y = 1.9 / 2 + 0.05;
    backPanelMesh.castShadow = !isSoftwareGl;
    root.add(backPanelMesh);

    // Glowing diffuser panel
    const diffuserGeo = new THREE.BoxGeometry(1.18, 1.84, 0.02);
    const diffuserMesh = new THREE.Mesh(diffuserGeo, baseMaterial);
    diffuserMesh.position.set(0, 1.9 / 2 + 0.05, 0.035);
    root.add(diffuserMesh);

    // Center mirror for eye-testing
    const mirrorGeo = new THREE.BoxGeometry(0.35, 1.7, 0.02);
    const mirrorMesh = new THREE.Mesh(mirrorGeo, metalMaterial);
    mirrorMesh.position.set(0, 1.9 / 2 + 0.05, 0.05);
    root.add(mirrorMesh);

    // Glasses display rods on left and right
    const rodGeo = new THREE.CylinderGeometry(0.01, 0.01, 1.6, 8);
    const leftRod1 = new THREE.Mesh(rodGeo, accentMaterial);
    leftRod1.position.set(-0.45, 1.0, 0.1);
    const leftRod2 = new THREE.Mesh(rodGeo, accentMaterial);
    leftRod2.position.set(-0.25, 1.0, 0.1);

    const rightRod1 = new THREE.Mesh(rodGeo, accentMaterial);
    rightRod1.position.set(0.25, 1.0, 0.1);
    const rightRod2 = new THREE.Mesh(rodGeo, accentMaterial);
    rightRod2.position.set(0.45, 1.0, 0.1);
    root.add(leftRod1, leftRod2, rightRod1, rightRod2);

    // Perimetral LED border
    const topLed = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.02, 0.02), ledMaterial);
    topLed.position.set(0, 1.92, 0.04);
    const botLed = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.02, 0.02), ledMaterial);
    botLed.position.set(0, 0.08, 0.04);
    root.add(topLed, botLed);

    partsToExplode.push({
      mesh: diffuserMesh,
      originalPos: diffuserMesh.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0, 0.15),
    });
    partsToExplode.push({
      mesh: mirrorMesh,
      originalPos: mirrorMesh.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0, 0.3),
    });
    partsToExplode.push({
      mesh: leftRod1,
      originalPos: leftRod1.position.clone(),
      explodeOffset: new THREE.Vector3(-0.15, 0, 0.4),
    });
    partsToExplode.push({
      mesh: rightRod2,
      originalPos: rightRod2.position.clone(),
      explodeOffset: new THREE.Vector3(0.15, 0, 0.4),
    });

  } else if (modelType === 'checkout') {
    // Retail & Convenience Checkout Counter
    const deskGeo = new THREE.BoxGeometry(1.8, 0.85, 0.88);
    const deskMesh = new THREE.Mesh(deskGeo, baseMaterial);
    deskMesh.position.y = 0.85 / 2;
    deskMesh.castShadow = !isSoftwareGl;
    root.add(deskMesh);

    // Stainless steel top deck
    const deckGeo = new THREE.BoxGeometry(1.84, 0.05, 0.92);
    const deckMesh = new THREE.Mesh(deckGeo, metalMaterial);
    deckMesh.position.y = 0.875;
    deckMesh.castShadow = !isSoftwareGl;
    root.add(deckMesh);

    // Bagging divider / packing hopper
    const dividerGeo = new THREE.BoxGeometry(0.04, 0.18, 0.86);
    const divider = new THREE.Mesh(dividerGeo, metalMaterial);
    divider.position.set(0.35, 0.965, 0);
    root.add(divider);

    // POS Pole with swivel monitor & scanner
    const poleGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.5, 12);
    const pole = new THREE.Mesh(poleGeo, metalMaterial);
    pole.position.set(-0.45, 1.15, 0.2);
    root.add(pole);

    const screenGeo = new THREE.BoxGeometry(0.32, 0.22, 0.03);
    const screen = new THREE.Mesh(screenGeo, accentMaterial);
    screen.position.set(-0.45, 1.3, 0.2);
    screen.rotation.y = -0.3;
    root.add(screen);

    // LED stripe along perimeter
    const ledBumper = new THREE.Mesh(
      new THREE.BoxGeometry(1.82, 0.02, 0.9),
      ledMaterial
    );
    ledBumper.position.y = 0.84;
    root.add(ledBumper);

    partsToExplode.push({
      mesh: deckMesh,
      originalPos: deckMesh.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0.25, 0),
    });
    partsToExplode.push({
      mesh: screen,
      originalPos: screen.position.clone(),
      explodeOffset: new THREE.Vector3(-0.15, 0.35, 0.15),
    });
    partsToExplode.push({
      mesh: divider,
      originalPos: divider.position.clone(),
      explodeOffset: new THREE.Vector3(0.2, 0.2, 0),
    });

  } else {
    // Vitrina Modular de Seguridad
    const baseP = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.15, 0.45),
      metalMaterial
    );
    baseP.position.y = 0.075;
    root.add(baseP);

    const topCap = new THREE.Mesh(
      new THREE.BoxGeometry(0.9, 0.12, 0.45),
      metalMaterial
    );
    topCap.position.y = 1.89;
    root.add(topCap);

    // Glass walls
    const glassBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.86, 1.68, 0.41),
      glassMaterial
    );
    glassBody.position.y = 1.0;
    root.add(glassBody);

    // 4 glass shelves
    for (let i = 1; i <= 4; i++) {
      const gs = new THREE.Mesh(
        new THREE.BoxGeometry(0.82, 0.015, 0.37),
        glassMaterial
      );
      gs.position.set(0, 0.25 + i * 0.33, 0);
      root.add(gs);
      partsToExplode.push({
        mesh: gs,
        originalPos: gs.position.clone(),
        explodeOffset: new THREE.Vector3(0, 0.12 * i, 0.2),
      });
    }

    // 4 vertical structural corner pillars
    const cornerGeo = new THREE.CylinderGeometry(0.015, 0.015, 1.85, 8);
    const c1 = new THREE.Mesh(cornerGeo, accentMaterial);
    c1.position.set(-0.43, 0.95, -0.2);
    const c2 = new THREE.Mesh(cornerGeo, accentMaterial);
    c2.position.set(0.43, 0.95, -0.2);
    const c3 = new THREE.Mesh(cornerGeo, accentMaterial);
    c3.position.set(-0.43, 0.95, 0.2);
    const c4 = new THREE.Mesh(cornerGeo, accentMaterial);
    c4.position.set(0.43, 0.95, 0.2);
    root.add(c1, c2, c3, c4);

    // Micro LED spots
    const spotLed = new THREE.Mesh(
      new THREE.BoxGeometry(0.8, 0.02, 0.02),
      ledMaterial
    );
    spotLed.position.set(0, 1.82, 0.18);
    root.add(spotLed);

    partsToExplode.push({
      mesh: topCap,
      originalPos: topCap.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0.35, 0),
    });
    partsToExplode.push({
      mesh: glassBody,
      originalPos: glassBody.position.clone(),
      explodeOffset: new THREE.Vector3(0, 0, 0.25),
    });
  }

  // Dimension helper guides (Width, Height, Depth lines with ticks)
  const bbox = new THREE.Box3().setFromObject(root);
  const size = new THREE.Vector3();
  bbox.getSize(size);

  const dimGroup = new THREE.Group();
  dimGroup.name = 'dimGroup';
  dimGroup.visible = false; // toggled by user in viewer

  // Dimension line material
  const dimMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });

  // Width dimension line (bottom front)
  const wPts = [
    new THREE.Vector3(-size.x / 2, 0.02, size.z / 2 + 0.15),
    new THREE.Vector3(size.x / 2, 0.02, size.z / 2 + 0.15),
  ];
  const wLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(wPts),
    dimMat
  );
  dimGroup.add(wLine);

  // Height dimension line (side front)
  const hPts = [
    new THREE.Vector3(size.x / 2 + 0.15, 0, size.z / 2),
    new THREE.Vector3(size.x / 2 + 0.15, size.y, size.z / 2),
  ];
  const hLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(hPts),
    dimMat
  );
  dimGroup.add(hLine);

  // Depth dimension line (bottom side)
  const dPts = [
    new THREE.Vector3(size.x / 2 + 0.15, 0.02, -size.z / 2),
    new THREE.Vector3(size.x / 2 + 0.15, 0.02, size.z / 2),
  ];
  const dLine = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(dPts),
    dimMat
  );
  dimGroup.add(dLine);

  root.add(dimGroup);

  // Controller functions
  const updateFinish = (finish: ProductFinish) => {
    const col = new THREE.Color(finish.colorHex);
    const acc = new THREE.Color(finish.accentHex);
    baseMaterial.color.copy(col);
    metalMaterial.color.copy(col.clone().multiplyScalar(0.7));
    shelfMaterial.color.copy(col.clone().offsetHSL(0, 0, 0.05));
    accentMaterial.color.copy(acc);
  };

  const updateExplode = (factor: number) => {
    const f = Math.max(0, Math.min(1, factor));
    partsToExplode.forEach((item) => {
      item.mesh.position.lerpVectors(
        item.originalPos,
        item.originalPos.clone().add(item.explodeOffset),
        f
      );
    });
  };

  const updateLedIntensity = (intensity: number, colorHex: string) => {
    const c = new THREE.Color(colorHex);
    ledMaterial.color.copy(c.multiplyScalar(intensity));
  };

  return {
    group: root,
    partsToExplode,
    updateFinish,
    updateExplode,
    updateLedIntensity,
  };
}
