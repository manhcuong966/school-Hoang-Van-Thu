import * as THREE from 'three';
import {
  CharacterLook,
  GenderType,
  OutfitId,
  RoleType,
  SupplyId,
  UniformId,
  VehicleId,
} from '../types/game';
import {
  createContactShadowTexture,
  createDefaultFaceTexture,
  createFaceTextureFromImage,
  createOutfitTorsoTexture,
  createSleevePatternTexture,
  createUniformTorsoTexture,
} from './textures';

export interface SeatOffset {
  x: number;
  y: number;
  z: number;
}

export function getVehicleSeatOffset(vehicleId: VehicleId, seatIndex: number): SeatOffset {
  if (vehicleId === 'bike') {
    return seatIndex === 0 ? { x: 0, y: 0.28, z: 0.08 } : { x: 0, y: 0.26, z: -0.46 };
  }
  if (vehicleId === 'ebike') {
    return seatIndex === 0 ? { x: 0, y: 0.26, z: 0.14 } : { x: 0, y: 0.28, z: -0.38 };
  }
  if (vehicleId === 'scooter') {
    return seatIndex === 0 ? { x: 0, y: 0.24, z: 0.14 } : { x: 0, y: 0.28, z: -0.38 };
  }
  if (vehicleId === 'motorbike') {
    return seatIndex === 0 ? { x: 0, y: 0.28, z: 0.16 } : { x: 0, y: 0.32, z: -0.38 };
  }
  if (vehicleId === 'car') {
    const carSeats: SeatOffset[] = [
      { x: -0.44, y: 0.22, z: 0.22 },
      { x: 0.44, y: 0.22, z: 0.22 },
      { x: -0.42, y: 0.24, z: -0.56 },
      { x: 0.42, y: 0.24, z: -0.56 },
    ];
    return carSeats[Math.max(0, Math.min(3, seatIndex))];
  }
  if (vehicleId === 'plane') {
    return seatIndex === 0 ? { x: 0, y: 1.88, z: 0.38 } : { x: 0, y: 1.9, z: -0.42 };
  }
  return { x: 0, y: 0, z: 0 };
}

export interface StudentRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  leftLeg: THREE.Group;
  rightLeg: THREE.Group;
  vehicleMount: THREE.Group;
  supplyMount: THREE.Group;
  crownMesh: THREE.Group;
  helmetMesh: THREE.Group;
  faceMat: THREE.MeshStandardMaterial;
  skinMat: THREE.MeshStandardMaterial;
  torsoFrontMat: THREE.MeshStandardMaterial;
  torsoBackMat: THREE.MeshStandardMaterial;
  sleeveMat: THREE.MeshStandardMaterial;
  cuffMat: THREE.MeshStandardMaterial;
  pantsMat: THREE.MeshStandardMaterial;
  wheels: THREE.Object3D[];
  propeller: THREE.Object3D | null;
  updateLook: (look: CharacterLook, vipUnlocked: boolean) => Promise<void>;
  updateUniform: (uniformId: UniformId, outfitId?: OutfitId, customShirtText?: string) => void;
  updateOutfit: (uniformId: UniformId, outfitId: OutfitId, customShirtText?: string) => void;
  updateHelmet: (visible: boolean) => void;
  updateSupply: (supplyId: SupplyId) => void;
  updateVehicle: (vehicleId: VehicleId) => void;
  setRideState: (vehicleId: VehicleId, isPassenger: boolean, seatIndex?: number) => void;
  setSeatedPose: (mode: 'none' | 'ferris' | 'slide') => void;
  animate: (
    elapsed: number,
    speedRatio: number,
    isMoving: boolean,
    vehicleId: VehicleId,
    isWheelie?: boolean,
    isReckless?: boolean,
    isPassenger?: boolean
  ) => void;
}

function buildHairGroup(style: CharacterLook['hairStyle']): THREE.Group {
  const g = new THREE.Group();
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78 });
  const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.4 });
  const bandMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.42 });

  // Top cap
  const top = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.56), hairMat);
  top.position.set(0, 0.25, -0.01);
  top.castShadow = true;
  g.add(top);

  // Back of head hair
  const back = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.42, 0.12), hairMat);
  back.position.set(0, 0.04, -0.24);
  g.add(back);

  if (style === 'short_boy') {
    const fringe = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.1, 0.14), hairMat);
    fringe.position.set(0, 0.21, 0.24);
    g.add(fringe);
  } else if (style === 'spiky') {
    for (let i = -2; i <= 2; i++) {
      const spike = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.22, 5), hairMat);
      spike.position.set(i * 0.1, 0.36, 0.05);
      spike.rotation.x = 0.25;
      g.add(spike);
    }
  } else if (style === 'side_part') {
    const sweepLeft = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.18), hairMat);
    sweepLeft.position.set(-0.08, 0.22, 0.22);
    sweepLeft.rotation.z = 0.18;
    const sweepRight = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.1, 0.16), hairMat);
    sweepRight.position.set(0.18, 0.21, 0.22);
    sweepRight.rotation.z = -0.24;
    const crownVolume = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.08, 0.48), hairMat);
    crownVolume.position.set(0, 0.32, 0.02);
    g.add(sweepLeft, sweepRight, crownVolume);
  } else if (style === 'curly_boy') {
    const curlOffsets: Array<[number, number, number, number]> = [
      [-0.18, 0.31, 0.14, 0.13],
      [0, 0.34, 0.15, 0.14],
      [0.18, 0.31, 0.14, 0.13],
      [-0.22, 0.29, -0.05, 0.13],
      [0.22, 0.29, -0.05, 0.13],
      [0, 0.34, -0.08, 0.14],
      [-0.14, 0.24, 0.24, 0.1],
      [0.14, 0.24, 0.24, 0.1],
    ];
    curlOffsets.forEach(([x, y, z, r]) => {
      const curl = new THREE.Mesh(new THREE.SphereGeometry(r, 8, 8), hairMat);
      curl.position.set(x, y, z);
      g.add(curl);
    });
  } else if (style === 'undercut') {
    const quiff = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 0.46), hairMat);
    quiff.position.set(0, 0.33, 0.06);
    quiff.rotation.x = -0.15;
    const frontWave = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.16), hairMat);
    frontWave.position.set(0, 0.27, 0.25);
    frontWave.rotation.x = -0.28;
    g.add(quiff, frontWave);
  } else if (style === 'bob_cut') {
    [-0.27, 0.27].forEach((sx) => {
      const side = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.48), hairMat);
      side.position.set(sx, -0.02, -0.02);
      g.add(side);
    });
    const bangs = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.09, 0.12), hairMat);
    bangs.position.set(0, 0.21, 0.24);
    g.add(bangs);
  } else if (style === 'ponytail') {
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.06, 0.48, 8), hairMat);
    tail.position.set(0, 0.04, -0.36);
    tail.rotation.x = 0.45;
    g.add(tail);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.028, 6, 12), ribbonMat);
    band.position.set(0, 0.2, -0.31);
    g.add(band);
    const bangs = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.12), hairMat);
    bangs.position.set(0, 0.21, 0.24);
    g.add(bangs);
  } else if (style === 'long_straight') {
    const longBack = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.78, 0.12), hairMat);
    longBack.position.set(0, -0.18, -0.25);
    longBack.castShadow = true;
    g.add(longBack);
    [-0.27, 0.27].forEach((sx) => {
      const sideLock = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.62, 0.24), hairMat);
      sideLock.position.set(sx, -0.1, 0.06);
      g.add(sideLock);
    });
    const headband = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.06, 0.1), bandMat);
    headband.position.set(0, 0.31, 0.08);
    const bangs = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.12), hairMat);
    bangs.position.set(0, 0.21, 0.24);
    g.add(headband, bangs);
  } else if (style === 'twin_tails') {
    const bangs = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.08, 0.12), hairMat);
    bangs.position.set(0, 0.21, 0.24);
    g.add(bangs);
    [-1, 1].forEach((side) => {
      const tie = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 8), ribbonMat);
      tie.position.set(side * 0.31, 0.18, -0.05);
      const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.05, 0.56, 8), hairMat);
      tail.position.set(side * 0.38, -0.08, -0.06);
      tail.rotation.z = side * 0.24;
      g.add(tie, tail);
    });
  } else if (style === 'high_bun') {
    const bangs = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.08, 0.12), hairMat);
    bangs.position.set(0, 0.21, 0.24);
    const bun = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), hairMat);
    bun.position.set(0, 0.42, -0.06);
    const bow = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.07, 0.08), ribbonMat);
    bow.position.set(0, 0.33, 0.09);
    g.add(bangs, bun, bow);
  }

  return g;
}

function buildSupplyProp(supplyId: SupplyId): THREE.Group {
  const g = new THREE.Group();
  const bagColors: Record<SupplyId, number> = {
    basic_books: 0x334155,
    casio_kit: 0x0284c7,
    ergonomic_bag: 0x16a34a,
    ipad_pro: 0x6366f1,
    ar_workstation: 0xf59e0b,
  };
  const packMat = new THREE.MeshStandardMaterial({
    color: bagColors[supplyId],
    roughness: 0.55,
    metalness: supplyId === 'ar_workstation' ? 0.55 : 0.1,
  });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.4 });

  const mainBag = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.2), packMat);
  mainBag.position.set(0, 1.08, -0.24);
  mainBag.castShadow = true;
  g.add(mainBag);

  const pocket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.06), trimMat);
  pocket.position.set(0, 0.96, -0.35);
  g.add(pocket);

  if (supplyId === 'ipad_pro' || supplyId === 'ar_workstation') {
    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.28, 0.02, 8, 24),
      new THREE.MeshStandardMaterial({
        color: supplyId === 'ar_workstation' ? 0xfacc15 : 0x38bdf8,
        emissive: supplyId === 'ar_workstation' ? 0xf59e0b : 0x0284c7,
        emissiveIntensity: 0.7,
      })
    );
    halo.position.set(0, 1.12, -0.37);
    g.add(halo);
  }

  return g;
}

function buildVehicleMesh(vehicleId: VehicleId): {
  group: THREE.Group;
  wheels: THREE.Object3D[];
  propeller: THREE.Object3D | null;
  seatYOffset: number;
} {
  const group = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  let propeller: THREE.Object3D | null = null;
  const seatYOffset = getVehicleSeatOffset(vehicleId, 0).y;

  if (vehicleId === 'walk') {
    return { group, wheels, propeller, seatYOffset: 0 };
  }

  const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
  const alloyMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.88 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.6 });

  const makeWheel = (radius: number, width: number, rimColor = 0xe2e8f0, withSpokes = false) => {
    const wg = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, width, 20), tireMat);
    tire.rotation.z = Math.PI / 2;
    tire.castShadow = true;
    wg.add(tire);
    const rim = new THREE.Mesh(
      new THREE.CylinderGeometry(radius * 0.62, radius * 0.62, width + 0.02, 12),
      new THREE.MeshStandardMaterial({ color: rimColor, roughness: 0.25, metalness: 0.8 })
    );
    rim.rotation.z = Math.PI / 2;
    wg.add(rim);
    if (withSpokes) {
      const amberReflector = new THREE.Mesh(
        new THREE.BoxGeometry(width + 0.03, 0.07, 0.04),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.4 })
      );
      amberReflector.position.y = radius * 0.42;
      wg.add(amberReflector);
    }
    return wg;
  };

  if (vehicleId === 'bike') {
    // Img 4: White Limit Racing MTB bicycle (2 seats: saddle + rear rack)
    const whiteFrameMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.25, clearcoat: 0.7 });
    const wFront = makeWheel(0.37, 0.07, 0x334155, true);
    wFront.position.set(0, 0.37, 0.74);
    const wBack = makeWheel(0.37, 0.07, 0x334155, true);
    wBack.position.set(0, 0.37, -0.68);
    group.add(wFront, wBack);
    wheels.push(wFront, wBack);

    const topTube = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.92, 8), whiteFrameMat);
    topTube.rotation.x = Math.PI / 2 - 0.12;
    topTube.position.set(0, 0.74, 0.12);
    const downTube = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.95, 8), whiteFrameMat);
    downTube.rotation.x = Math.PI / 2 + 0.42;
    downTube.position.set(0, 0.56, 0.26);
    const decalStripe = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.05, 0.48), tireMat);
    decalStripe.rotation.x = 0.42;
    decalStripe.position.set(0, 0.56, 0.26);
    const seatTube = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.62, 8), whiteFrameMat);
    seatTube.position.set(0, 0.62, -0.18);
    const fork = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.68, 0.08), darkMetalMat);
    fork.position.set(0, 0.68, 0.64);
    fork.rotation.x = -0.22;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.24, 8), darkMetalMat);
    stem.position.set(0, 1.0, 0.54);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.66, 8), tireMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0, 1.09, 0.52);
    const frontFender = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.34), tireMat);
    frontFender.position.set(0, 0.75, 0.68);
    frontFender.rotation.x = 0.35;
    const rearFender = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.04, 0.44), tireMat);
    rearFender.position.set(0, 0.76, -0.78);
    rearFender.rotation.x = -0.2;

    const mainSeat = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.08, 0.28), tireMat);
    mainSeat.position.set(0, 0.9, -0.18);
    const rearRack = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.07, 0.38), tireMat);
    rearRack.position.set(0, 0.82, -0.58);
    group.add(
      topTube,
      downTube,
      decalStripe,
      seatTube,
      fork,
      stem,
      handle,
      frontFender,
      rearFender,
      mainSeat,
      rearRack
    );
  } else if (vehicleId === 'ebike') {
    // Img 5: Black & Red Neo Electric Bike (2 seats: long dual saddle + front mini rack + square LED)
    const blackGlossMat = new THREE.MeshPhysicalMaterial({ color: 0x0f172a, roughness: 0.22, clearcoat: 0.85 });
    const redDecalMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 });

    const wFront = makeWheel(0.27, 0.14, 0x1e293b);
    wFront.position.set(0, 0.27, 0.72);
    const wBack = makeWheel(0.27, 0.15, 0x1e293b);
    wBack.position.set(0, 0.27, -0.68);
    group.add(wFront, wBack);
    wheels.push(wFront, wBack);

    const redRimRingF = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.014, 6, 20), redDecalMat);
    redRimRingF.rotation.y = Math.PI / 2;
    redRimRingF.position.set(0.08, 0.27, 0.72);
    const redRimRingB = redRimRingF.clone();
    redRimRingB.position.set(0.08, 0.27, -0.68);
    group.add(redRimRingF, redRimRingB);

    const floorDeck = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.14, 0.86), blackGlossMat);
    floorDeck.position.set(0, 0.34, 0.04);
    floorDeck.castShadow = true;
    const redSideTrim = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.7), redDecalMat);
    redSideTrim.position.set(0, 0.32, 0.04);
    const frontStem = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.72, 0.16), blackGlossMat);
    frontStem.position.set(0, 0.76, 0.56);
    frontStem.rotation.x = -0.18;
    const frontMiniBasket = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.06, 0.26), darkMetalMat);
    frontMiniBasket.position.set(0, 0.64, 0.76);
    const squareHeadlight = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.18, 0.14), alloyMat);
    squareHeadlight.position.set(0, 1.05, 0.64);
    const ledCore = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.12, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef08a, emissiveIntensity: 1.0 })
    );
    ledCore.position.set(0, 1.05, 0.71);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 8), tireMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0, 1.18, 0.48);

    const seatPostBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.42, 0.42), blackGlossMat);
    seatPostBox.position.set(0, 0.58, -0.32);
    const longSeat = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.16, 0.86), tireMat);
    longSeat.position.set(0, 0.84, -0.2);
    const rearGrabBar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.022, 6, 14, Math.PI), darkMetalMat);
    rearGrabBar.rotation.x = Math.PI / 2;
    rearGrabBar.rotation.z = Math.PI;
    rearGrabBar.position.set(0, 0.86, -0.62);
    const shockL = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.38, 8), alloyMat);
    shockL.position.set(-0.14, 0.55, -0.52);
    shockL.rotation.x = 0.42;
    const shockR = shockL.clone();
    shockR.position.x = 0.14;
    group.add(
      floorDeck,
      redSideTrim,
      frontStem,
      frontMiniBasket,
      squareHeadlight,
      ledCore,
      handle,
      seatPostBox,
      longSeat,
      rearGrabBar,
      shockL,
      shockR
    );
  } else if (vehicleId === 'scooter') {
    // Img 3: White & Grey Gogoro-style Electric Scooter (2 seats)
    const whiteBodyMat = new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, roughness: 0.22, clearcoat: 0.9 });
    const slatePanelMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65 });

    const wFront = makeWheel(0.28, 0.13, 0xcbd5e1);
    wFront.position.set(0, 0.28, 0.72);
    const wBack = makeWheel(0.28, 0.14, 0xcbd5e1);
    wBack.position.set(0, 0.28, -0.66);
    group.add(wFront, wBack);
    wheels.push(wFront, wBack);

    const floorboard = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 1.24), whiteBodyMat);
    floorboard.position.set(0, 0.3, 0.04);
    floorboard.castShadow = true;
    const rearBody = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.46, 0.72), whiteBodyMat);
    rearBody.position.set(0, 0.56, -0.38);
    const slateUnderSeat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.34, 0.56), slatePanelMat);
    slateUnderSeat.position.set(0, 0.56, -0.26);
    const dualSeat = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.18, 0.84), tireMat);
    dualSeat.position.set(0, 0.84, -0.28);
    const frontApron = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.84, 0.22), whiteBodyMat);
    frontApron.position.set(0, 0.76, 0.62);
    frontApron.rotation.x = -0.14;
    const frontFender = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.34), whiteBodyMat);
    frontFender.position.set(0, 0.54, 0.76);
    const visorBand = new THREE.Mesh(new THREE.BoxGeometry(0.43, 0.14, 0.24), tireMat);
    visorBand.position.set(0, 0.82, 0.64);
    const ledBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.07, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef08a, emissiveIntensity: 1.0 })
    );
    ledBar.position.set(0, 0.84, 0.76);
    const handleCowl = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.24), tireMat);
    handleCowl.position.set(0, 1.18, 0.52);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.72, 8), tireMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0, 1.16, 0.48);
    const grabHandle = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.024, 6, 14, Math.PI), alloyMat);
    grabHandle.rotation.x = Math.PI / 2;
    grabHandle.rotation.z = Math.PI;
    grabHandle.position.set(0, 0.88, -0.68);
    group.add(
      floorboard,
      rearBody,
      slateUnderSeat,
      dualSeat,
      frontApron,
      frontFender,
      visorBand,
      ledBar,
      handleCowl,
      handle,
      grabHandle
    );
  } else if (vehicleId === 'motorbike') {
    // Img 2: Metallic Silver-Grey Honda SH Scooter ("xe ga", 2 seats)
    const silverMat = new THREE.MeshPhysicalMaterial({
      color: 0x94a3b8,
      metalness: 0.7,
      roughness: 0.22,
      clearcoat: 0.95,
    });
    const wFront = makeWheel(0.35, 0.13, 0x1e293b);
    wFront.position.set(0, 0.35, 0.82);
    const wBack = makeWheel(0.34, 0.15, 0x1e293b);
    wBack.position.set(0, 0.34, -0.74);
    group.add(wFront, wBack);
    wheels.push(wFront, wBack);

    const floorboard = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.16, 1.32), darkMetalMat);
    floorboard.position.set(0, 0.34, 0.04);
    floorboard.castShadow = true;
    const frontFairing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.88, 0.28), silverMat);
    frontFairing.position.set(0, 0.82, 0.64);
    frontFairing.rotation.x = -0.18;
    const vGrille = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.42, 0.08), darkMetalMat);
    vGrille.position.set(0, 0.88, 0.76);
    vGrille.rotation.x = -0.18;
    const frontMudguard = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.09, 0.42), silverMat);
    frontMudguard.position.set(0, 0.62, 0.82);
    frontMudguard.rotation.x = 0.2;
    const rearFairing = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.44, 0.84), silverMat);
    rearFairing.position.set(0, 0.62, -0.4);
    const longShSeat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.17, 0.92), tireMat);
    longShSeat.position.set(0, 0.88, -0.24);
    const handlebarCowl = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.22, 0.26), silverMat);
    handlebarCowl.position.set(0, 1.24, 0.52);
    const diamondHeadlight = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.15, 0.06),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef08a, emissiveIntensity: 1.0 })
    );
    diamondHeadlight.position.set(0, 1.24, 0.65);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.78, 8), tireMat);
    handle.rotation.z = Math.PI / 2;
    handle.position.set(0, 1.22, 0.48);
    const rearRack = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.06, 0.28), alloyMat);
    rearRack.position.set(0, 0.92, -0.78);
    const exhaust = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.82, 8), darkMetalMat);
    exhaust.rotation.x = Math.PI / 2 - 0.1;
    exhaust.position.set(0.23, 0.42, -0.48);
    group.add(
      floorboard,
      frontFairing,
      vGrille,
      frontMudguard,
      rearFairing,
      longShSeat,
      handlebarCowl,
      diamondHeadlight,
      handle,
      rearRack,
      exhaust
    );
  } else if (vehicleId === 'car') {
    // Img 1: Red Ferrari 458 Spider Convertible Supercar (4 seats!)
    const paintMat = new THREE.MeshPhysicalMaterial({
      color: 0xdc2626,
      metalness: 0.62,
      roughness: 0.2,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });
    const leatherMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x0f172a,
      roughness: 0.08,
      metalness: 0.25,
      transparent: true,
      opacity: 0.55,
    });

    // Lower floor pan & open-top side skirts
    const underPan = new THREE.Mesh(new THREE.BoxGeometry(2.02, 0.24, 4.2), darkMetalMat);
    underPan.position.set(0, 0.34, 0);
    underPan.castShadow = true;
    const frontHood = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.34, 1.38), paintMat);
    frontHood.position.set(0, 0.52, 1.42);
    frontHood.castShadow = true;
    const leftDoor = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.44, 1.72), paintMat);
    leftDoor.position.set(-0.92, 0.56, -0.14);
    const rightDoor = leftDoor.clone();
    rightDoor.position.x = 0.92;
    const rearDeck = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.46, 1.15), paintMat);
    rearDeck.position.set(0, 0.58, -1.56);
    rearDeck.castShadow = true;

    // Sloped black windshield frame & glass
    const windshield = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.48, 0.08), glassMat);
    windshield.position.set(0, 0.92, 0.74);
    windshield.rotation.x = -0.78;
    const windshieldFrame = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.08, 0.1), darkMetalMat);
    windshieldFrame.position.set(0, 1.08, 0.56);

    // 4 Visible Bucket Seats inside open cockpit (2 front + 2 rear)
    [
      [-0.44, 0.2],
      [0.44, 0.2],
      [-0.42, -0.58],
      [0.42, -0.58],
    ].forEach(([sx, sz]) => {
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.46), leatherMat);
      cushion.position.set(sx, 0.46, sz);
      const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.58, 0.14), leatherMat);
      backrest.position.set(sx, 0.74, sz - 0.18);
      backrest.rotation.x = -0.18;
      group.add(cushion, backrest);
    });

    // Dual Spider roll-hoops behind rear seats + steering wheel
    [-0.42, 0.42].forEach((hx) => {
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.038, 6, 12, Math.PI), darkMetalMat);
      hoop.position.set(hx, 0.96, -0.96);
      group.add(hoop);
    });
    const steeringWheel = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 14), tireMat);
    steeringWheel.position.set(-0.44, 0.84, 0.52);
    steeringWheel.rotation.x = -0.45;
    group.add(steeringWheel);

    // Swept Ferrari black-housed LED headlights + front grille
    const lightMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xfef08a,
      emissiveIntensity: 1.0,
    });
    [-0.72, 0.72].forEach((lx) => {
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.44), darkMetalMat);
      housing.position.set(lx, 0.64, 1.88);
      housing.rotation.x = 0.24;
      const hl = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.08, 0.14), lightMat);
      hl.position.set(lx, 0.64, 2.06);
      group.add(housing, hl);
    });
    const grille = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.18, 0.08), darkMetalMat);
    grille.position.set(0, 0.44, 2.1);

    // 4 Ferrari 5-spoke silver alloy wheels
    [
      [-0.98, 1.24],
      [0.98, 1.24],
      [-0.98, -1.24],
      [0.98, -1.24],
    ].forEach(([wx, wz]) => {
      const w = makeWheel(0.35, 0.22, 0xe2e8f0);
      w.position.set(wx, 0.35, wz);
      group.add(w);
      wheels.push(w);
    });

    group.add(
      underPan,
      frontHood,
      leftDoor,
      rightDoor,
      rearDeck,
      windshield,
      windshieldFrame,
      grille
    );
  } else if (vehicleId === 'plane') {
    // Tandem 2-seat Personal Jet / Prop Aircraft
    const jetMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      metalness: 0.45,
      roughness: 0.25,
      clearcoat: 0.9,
    });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3, metalness: 0.5 });
    const glowMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.0,
    });

    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.38, 4.1, 12), jetMat);
    fuselage.rotation.x = Math.PI / 2;
    fuselage.position.set(0, 2.35, 0);
    fuselage.castShadow = true;
    group.add(fuselage);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.9, 12), accentMat);
    nose.rotation.x = Math.PI / 2;
    nose.position.set(0, 2.35, 2.45);
    group.add(nose);

    const wings = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.09, 1.22), accentMat);
    wings.position.set(0, 2.32, -0.1);
    wings.castShadow = true;
    group.add(wings);

    const tailFin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.98, 0.72), accentMat);
    tailFin.position.set(0, 2.88, -1.72);
    group.add(tailFin);

    // Tandem cockpit seats
    [0.38, -0.42].forEach((sz) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.36, 0.36), darkMetalMat);
      seat.position.set(0, 2.7, sz);
      group.add(seat);
    });

    const thruster = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.3, 0.25, 12), glowMat);
    thruster.rotation.x = Math.PI / 2;
    thruster.position.set(0, 2.35, -2.15);
    group.add(thruster);

    const propGroup = new THREE.Group();
    propGroup.position.set(0, 2.35, 2.94);
    const blade1 = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.09, 0.04), tireMat);
    const blade2 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.35, 0.04), tireMat);
    propGroup.add(blade1, blade2);
    group.add(propGroup);
    propeller = propGroup;
  }

  return { group, wheels, propeller, seatYOffset };
}

export function createStudentRig(
  initialLook: CharacterLook,
  initialUniform: UniformId,
  initialSupply: SupplyId,
  initialVehicle: VehicleId,
  vipUnlocked: boolean,
  maxAniso: number
): StudentRig {
  const root = new THREE.Group();

  // Contact shadow disc grounded at y=0.04
  const shadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 1.4),
    new THREE.MeshBasicMaterial({
      map: createContactShadowTexture(),
      transparent: true,
      depthWrite: false,
      opacity: 0.48,
    })
  );
  shadowPlane.rotation.x = -Math.PI / 2;
  shadowPlane.position.y = 0.04;
  root.add(shadowPlane);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const initialGender: GenderType = initialLook.gender || 'male';
  const skinMat = new THREE.MeshStandardMaterial({ color: initialLook.skinTone, roughness: 0.72 });
  const faceMat = new THREE.MeshStandardMaterial({
    map: createDefaultFaceTexture(initialLook.skinTone, initialLook.hasGlasses, maxAniso, initialGender),
    roughness: 0.65,
  });
  const torsoFrontMat = new THREE.MeshStandardMaterial({
    map: createUniformTorsoTexture(initialUniform, maxAniso),
    roughness: 0.75,
  });
  const torsoBackMat = new THREE.MeshStandardMaterial({
    map: createUniformTorsoTexture(initialUniform, maxAniso),
    roughness: 0.75,
  });
  const sleeveMat = new THREE.MeshStandardMaterial({
    color: initialUniform === 'green_35' ? 0x84cc16 : initialUniform === 'vip_8a3' ? 0x064e3b : 0xf8fafc,
    roughness: 0.75,
  });
  const cuffMat = new THREE.MeshStandardMaterial({
    color: initialUniform === 'green_35' ? 0x0f172a : initialUniform === 'vip_8a3' ? 0xeab308 : 0x84cc16,
    roughness: 0.7,
  });
  const forearmMat = new THREE.MeshStandardMaterial({ color: initialLook.skinTone, roughness: 0.72 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
  const calfMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
  const skirtMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.78 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });

  // Head Group (front +Z uses faceMat)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.62, 0);
  const headGeo = new THREE.BoxGeometry(0.5, 0.5, 0.5);
  const headMesh = new THREE.Mesh(headGeo, [
    skinMat, // +X
    skinMat, // -X
    skinMat, // +Y
    skinMat, // -Y
    faceMat, // +Z (front face)
    skinMat, // -Z
  ]);
  headMesh.castShadow = true;
  headGroup.add(headMesh);

  let hairGroup = buildHairGroup(initialLook.hairStyle);
  headGroup.add(hairGroup);

  // VIP Crown
  const crownMesh = new THREE.Group();
  const crownMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    roughness: 0.2,
    metalness: 0.85,
  });
  const crownBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.19, 0.12, 8), crownMat);
  crownBase.position.y = 0.39;
  crownMesh.add(crownBase);
  crownMesh.visible = vipUnlocked;
  headGroup.add(crownMesh);

  // Safety Helmet
  const helmetMesh = new THREE.Group();
  const helmetShellMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    roughness: 0.22,
    metalness: 0.25,
    clearcoat: 0.9,
  });
  const helmetTrimMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.35 });
  const helmetVisorMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    roughness: 0.1,
    metalness: 0.2,
    transparent: true,
    opacity: 0.72,
  });
  const hShell = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.62), helmetShellMat);
  hShell.position.set(0, 0.18, -0.02);
  hShell.castShadow = true;
  const hStripe = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 0.64), helmetTrimMat);
  hStripe.position.set(0, 0.19, -0.02);
  const hVisor = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.14, 0.12), helmetVisorMat);
  hVisor.position.set(0, 0.12, 0.29);
  helmetMesh.add(hShell, hStripe, hVisor);
  helmetMesh.visible = false;
  headGroup.add(helmetMesh);

  bodyGroup.add(headGroup);

  // Torso (distinct Front +Z and Back -Z textures)
  const torso = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.62, 0.3), [
    sleeveMat,
    sleeveMat,
    sleeveMat,
    sleeveMat,
    torsoFrontMat,
    torsoBackMat,
  ]);
  torso.position.set(0, 1.06, 0);
  torso.castShadow = true;
  bodyGroup.add(torso);

  // Arms
  const makeArm = (side: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.35, 1.32, 0);
    const sleeve = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.24, 0.18), sleeveMat);
    sleeve.position.y = -0.1;
    sleeve.castShadow = true;
    const cuff = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.05, 0.19), cuffMat);
    cuff.position.y = -0.22;
    const forearm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.26, 0.14), forearmMat);
    forearm.position.y = -0.36;
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.08, 0.13), skinMat);
    hand.position.y = -0.52;
    pivot.add(sleeve, cuff, forearm, hand);
    return pivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  bodyGroup.add(leftArm, rightArm);

  // Legs (split upper thigh + lower calf so shorts reveal realistic skin calves!)
  const makeLeg = (side: number) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.14, 0.74, 0);
    const upper = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.28, 0.23), pantsMat);
    upper.position.y = -0.14;
    upper.castShadow = true;
    const lower = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.2), calfMat);
    lower.position.y = -0.45;
    lower.castShadow = true;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.12, 0.29), shoeMat);
    shoe.position.set(0, -0.68, 0.03);
    pivot.add(upper, lower, shoe);
    return pivot;
  };
  const leftLeg = makeLeg(-1);
  const rightLeg = makeLeg(1);
  bodyGroup.add(leftLeg, rightLeg);

  // Pleated Skirt & Tunic Skirt Group
  const skirtMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.25, 0.36, 0.36, 12),
    skirtMat
  );
  skirtMesh.position.set(0, 0.64, 0);
  skirtMesh.castShadow = true;
  skirtMesh.visible = initialGender === 'female';
  bodyGroup.add(skirtMesh);

  // Stylish Crossbody Bag Prop (visible on LV / Dior / EST1992 outfits)
  const crossbodyGroup = new THREE.Group();
  const bagBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.2, 0.26),
    new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.45 })
  );
  bagBody.position.set(-0.3, 0.76, 0.04);
  const bagClasp = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.05, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.2 })
  );
  bagClasp.position.set(-0.35, 0.78, 0.04);
  crossbodyGroup.add(bagBody, bagClasp);
  crossbodyGroup.visible = false;
  bodyGroup.add(crossbodyGroup);

  // Supply Mount
  const supplyMount = new THREE.Group();
  supplyMount.add(buildSupplyProp(initialSupply));
  bodyGroup.add(supplyMount);

  // Vehicle Mount
  const vehicleMount = new THREE.Group();
  root.add(vehicleMount);
  let activeWheels: THREE.Object3D[] = [];
  let activePropeller: THREE.Object3D | null = null;
  let seatYOffset = 0;

  let currentGender: GenderType = initialGender;
  let currentSkinTone: string = initialLook.skinTone;
  let currentUniform: UniformId = initialUniform;
  let currentOutfit: OutfitId = 'school_uniform';
  let currentCustomShirtText = '';
  let currentVehicle: VehicleId = initialVehicle;
  let currentIsPassenger = false;

  const syncSkirtVisibility = () => {
    const insideCockpit = currentVehicle === 'car' || currentVehicle === 'plane';
    const isFemaleOutfit =
      currentOutfit === 'pleated_skirt' ||
      currentOutfit === 'pastel_cardigan' ||
      currentOutfit === 'princess_dress' ||
      (currentGender === 'female' &&
        (currentOutfit === 'school_uniform' ||
          currentOutfit === 'korean_blazer' ||
          currentOutfit === 'stripe_grey_white' ||
          currentOutfit === 'couple_brown_heart' ||
          currentOutfit === 'couple_red_heart' ||
          currentOutfit === 'ethnic_lolo' ||
          currentOutfit === 'ethnic_hmong' ||
          currentOutfit === 'ethnic_dao'));
    skirtMesh.visible = !insideCockpit && isFemaleOutfit;
    if (currentOutfit === 'princess_dress' || currentOutfit === 'ethnic_hmong' || currentOutfit === 'ethnic_lolo') {
      skirtMesh.scale.set(1.22, 1.35, 1.22);
      skirtMesh.position.y = 0.56;
    } else {
      skirtMesh.scale.set(1, 1, 1);
      skirtMesh.position.y = 0.64;
    }
  };

  const setRideState = (vId: VehicleId, isPassenger: boolean, seatIndex = 0) => {
    currentVehicle = vId;
    currentIsPassenger = isPassenger;
    while (vehicleMount.children.length > 0) {
      vehicleMount.remove(vehicleMount.children[0]);
    }
    if (isPassenger) {
      activeWheels = [];
      activePropeller = null;
      seatYOffset = 0;
      shadowPlane.visible = false;
      bodyGroup.position.set(0, 0, 0);
    } else {
      shadowPlane.visible = true;
      const built = buildVehicleMesh(vId);
      vehicleMount.add(built.group);
      activeWheels = built.wheels;
      activePropeller = built.propeller;
      seatYOffset = built.seatYOffset;
      const seatOff = getVehicleSeatOffset(vId, seatIndex);
      bodyGroup.position.set(seatOff.x, seatOff.y, seatOff.z);
    }
    const insideCockpit = vId === 'car' || vId === 'plane';
    leftLeg.visible = !insideCockpit;
    rightLeg.visible = !insideCockpit;
    supplyMount.visible = !insideCockpit;
    syncSkirtVisibility();
  };

  let seatedPoseMode: 'none' | 'ferris' | 'slide' = 'none';
  const setSeatedPose = (mode: 'none' | 'ferris' | 'slide') => {
    seatedPoseMode = mode;
    if (mode === 'none') {
      leftLeg.rotation.x = 0;
      rightLeg.rotation.x = 0;
      leftArm.rotation.x = 0;
      rightArm.rotation.x = 0;
      bodyGroup.rotation.set(0, 0, 0);
      bodyGroup.position.y = currentIsPassenger ? 0 : seatYOffset;
    }
  };

  const applyVehicle = (vId: VehicleId) => {
    setRideState(vId, false, 0);
  };
  applyVehicle(initialVehicle);

  const updateOutfit = (
    uId: UniformId,
    outfitId: OutfitId = 'school_uniform',
    customShirtText?: string
  ) => {
    currentUniform = uId;
    currentOutfit = outfitId;
    if (typeof customShirtText === 'string') {
      currentCustomShirtText = customShirtText;
    }

    const frontTex =
      outfitId === 'school_uniform'
        ? createUniformTorsoTexture(uId, maxAniso)
        : createOutfitTorsoTexture(outfitId, maxAniso, currentCustomShirtText, 'front');
    const backTex =
      outfitId === 'school_uniform'
        ? createUniformTorsoTexture(uId, maxAniso)
        : createOutfitTorsoTexture(outfitId, maxAniso, currentCustomShirtText, 'back');

    torsoFrontMat.map?.dispose();
    torsoFrontMat.map = frontTex;
    torsoFrontMat.needsUpdate = true;

    torsoBackMat.map?.dispose();
    torsoBackMat.map = backTex;
    torsoBackMat.needsUpdate = true;

    const sleevePattern = createSleevePatternTexture(outfitId, maxAniso);
    sleeveMat.map?.dispose();
    sleeveMat.map = sleevePattern;
    sleeveMat.needsUpdate = true;

    crossbodyGroup.visible =
      outfitId === 'lv_white_red' ||
      outfitId === 'dior_black_bag' ||
      outfitId === 'est1992_grunge';

    // Default long-sleeve forearm vs short-sleeve skin forearm
    let longSleeveHex: number | null = null;
    let isShortBottom = false;

    if (outfitId === 'school_uniform') {
      skirtMat.color.setHex(0x1e293b);
      pantsMat.color.set(currentGender === 'female' ? currentSkinTone : '#1e293b');
      isShortBottom = currentGender === 'female';
      if (uId === 'green_35') {
        sleeveMat.color.setHex(0x84cc16);
        cuffMat.color.setHex(0x0f172a);
      } else if (uId === 'vip_8a3') {
        sleeveMat.color.setHex(0x064e3b);
        cuffMat.color.setHex(0xeab308);
        longSleeveHex = 0x064e3b;
      } else {
        sleeveMat.color.setHex(0xf8fafc);
        cuffMat.color.setHex(0x84cc16);
      }
    } else if (outfitId === 'street_hoodie') {
      sleeveMat.color.setHex(0x1e293b);
      cuffMat.color.setHex(0xf97316);
      pantsMat.color.setHex(0x0f172a);
      longSleeveHex = 0x1e293b;
    } else if (outfitId === 'sport_track') {
      sleeveMat.color.setHex(0x0284c7);
      cuffMat.color.setHex(0xffffff);
      pantsMat.color.setHex(0x0369a1);
    } else if (outfitId === 'bomber_ls') {
      sleeveMat.color.setHex(0x991b1b);
      cuffMat.color.setHex(0x1e293b);
      pantsMat.color.setHex(0x1e293b);
      longSleeveHex = 0x991b1b;
    } else if (outfitId === 'denim_jacket') {
      sleeveMat.color.setHex(0x1d4ed8);
      cuffMat.color.setHex(0x1e3a8a);
      pantsMat.color.setHex(0x1e293b);
      longSleeveHex = 0x1d4ed8;
    } else if (outfitId === 'korean_blazer') {
      sleeveMat.color.setHex(0xd6b48a);
      cuffMat.color.setHex(0x78350f);
      skirtMat.color.setHex(0x78350f);
      pantsMat.color.set(currentGender === 'female' ? currentSkinTone : '#451a03');
      isShortBottom = currentGender === 'female';
      longSleeveHex = 0xd6b48a;
    } else if (outfitId === 'pleated_skirt') {
      sleeveMat.color.setHex(0xf8fafc);
      cuffMat.color.setHex(0x1e3a8a);
      skirtMat.color.setHex(0x1e3a8a);
      pantsMat.color.set(currentSkinTone);
      isShortBottom = true;
    } else if (outfitId === 'pastel_cardigan') {
      sleeveMat.color.setHex(0xc084fc);
      cuffMat.color.setHex(0xfdf2f8);
      skirtMat.color.setHex(0xfef3c7);
      pantsMat.color.set(currentSkinTone);
      isShortBottom = true;
      longSleeveHex = 0xc084fc;
    } else if (outfitId === 'ao_dai_white') {
      sleeveMat.color.setHex(0xf8fafc);
      cuffMat.color.setHex(0xf472b6);
      pantsMat.color.setHex(0xf8fafc);
      longSleeveHex = 0xf8fafc;
    } else if (outfitId === 'ao_dai_vn') {
      sleeveMat.color.setHex(0xbe185d);
      cuffMat.color.setHex(0xfbcfe8);
      pantsMat.color.setHex(0xf8fafc);
      longSleeveHex = 0xbe185d;
    } else if (outfitId === 'princess_dress') {
      sleeveMat.color.setHex(0x0d9488);
      cuffMat.color.setHex(0xfde047);
      skirtMat.color.setHex(0x0f766e);
      pantsMat.color.set(currentSkinTone);
      isShortBottom = true;
    } else if (outfitId === 'ethnic_lolo') {
      sleeveMat.color.setHex(0xdc2626);
      cuffMat.color.setHex(0xfacc15);
      skirtMat.color.setHex(0x111827);
      pantsMat.color.setHex(0x111827);
      longSleeveHex = 0x111827;
    } else if (outfitId === 'ethnic_tay_nung') {
      sleeveMat.color.setHex(0x1e3a8a);
      cuffMat.color.setHex(0x93c5fd);
      pantsMat.color.setHex(0x172554);
      longSleeveHex = 0x1e3a8a;
    } else if (outfitId === 'ethnic_hmong') {
      sleeveMat.color.setHex(0x1e293b);
      cuffMat.color.setHex(0xbe123c);
      skirtMat.color.setHex(0xbe123c);
      pantsMat.color.setHex(0x1e293b);
      longSleeveHex = 0x1e293b;
    } else if (outfitId === 'ethnic_dao') {
      sleeveMat.color.setHex(0x0f172a);
      cuffMat.color.setHex(0xef4444);
      skirtMat.color.setHex(0x0f172a);
      pantsMat.color.setHex(0x0f172a);
      longSleeveHex = 0x0f172a;
    } else if (outfitId === 'nfc_black_tee') {
      sleeveMat.color.setHex(0x111827);
      cuffMat.color.setHex(0x374151);
      pantsMat.color.setHex(0xe5e0d5);
    } else if (outfitId === 'lv_white_red') {
      sleeveMat.color.setHex(0xf8fafc);
      cuffMat.color.setHex(0xe2e8f0);
      pantsMat.color.setHex(0x111827);
      isShortBottom = true;
    } else if (outfitId === 'plaid_red_jeans') {
      sleeveMat.color.setHex(0xffffff);
      cuffMat.color.setHex(0x7f1d1d);
      pantsMat.color.setHex(0x2563eb);
      longSleeveHex = 0x991b1b;
    } else if (outfitId === 'burgundy_paris') {
      sleeveMat.color.setHex(0x7f1d1d);
      cuffMat.color.setHex(0x450a0a);
      pantsMat.color.setHex(0x1e293b);
      isShortBottom = true;
    } else if (outfitId === 'dior_black_bag') {
      sleeveMat.color.setHex(0xffffff);
      cuffMat.color.setHex(0x0f172a);
      pantsMat.color.setHex(0x64748b);
      isShortBottom = true;
    } else if (outfitId === 'est1992_grunge') {
      sleeveMat.color.setHex(0x111827);
      cuffMat.color.setHex(0xf8fafc);
      pantsMat.color.setHex(0x94a3b8);
      isShortBottom = true;
    } else if (outfitId === 'stripe_grey_white') {
      sleeveMat.color.setHex(0xffffff);
      cuffMat.color.setHex(0x9ca3af);
      skirtMat.color.setHex(0xffffff);
      pantsMat.color.setHex(0xf8fafc);
      isShortBottom = currentGender === 'female';
      longSleeveHex = 0xcbd5e1;
    } else if (outfitId === 'babydoll_white') {
      sleeveMat.color.setHex(0xffffff);
      cuffMat.color.setHex(0xf9a8d4);
      pantsMat.color.setHex(0x1e3a5f);
    } else if (outfitId === 'ontop_green') {
      sleeveMat.color.setHex(0x123826);
      cuffMat.color.setHex(0x0b2418);
      pantsMat.color.setHex(0xf1f5f9);
    } else if (outfitId === 'sweetness_cat') {
      sleeveMat.color.setHex(0xffffff);
      cuffMat.color.setHex(0xdc2626);
      pantsMat.color.setHex(0x1e293b);
    } else if (outfitId === 'couple_brown_heart' || outfitId === 'couple_red_heart') {
      sleeveMat.color.setHex(0xe5e7eb);
      cuffMat.color.setHex(0xd1d5db);
      skirtMat.color.setHex(0x64748b);
      pantsMat.color.setHex(currentGender === 'female' ? 0x64748b : 0xe5e2dc);
      isShortBottom = true;
      longSleeveHex = 0xe5e7eb;
    } else {
      // formal_suit
      sleeveMat.color.setHex(0x0f172a);
      cuffMat.color.setHex(0xf8fafc);
      pantsMat.color.setHex(0x0f172a);
      longSleeveHex = 0x0f172a;
    }

    forearmMat.color.set(longSleeveHex !== null ? longSleeveHex : currentSkinTone);
    if (isShortBottom) {
      calfMat.color.set(currentSkinTone);
    } else {
      calfMat.color.copy(pantsMat.color);
    }

    syncSkirtVisibility();
  };

  const updateLook = async (look: CharacterLook, vip: boolean) => {
    currentGender = look.gender || 'male';
    currentSkinTone = look.skinTone;
    skinMat.color.set(look.skinTone);
    crownMesh.visible = vip;
    headGroup.remove(hairGroup);
    hairGroup = buildHairGroup(look.hairStyle);
    headGroup.add(hairGroup);

    if (look.faceDataUrl) {
      const tex = await createFaceTextureFromImage(
        look.faceDataUrl,
        look.skinTone,
        look.hasGlasses,
        maxAniso
      );
      faceMat.map?.dispose();
      faceMat.map = tex;
      faceMat.needsUpdate = true;
    } else {
      const tex = createDefaultFaceTexture(look.skinTone, look.hasGlasses, maxAniso, currentGender);
      faceMat.map?.dispose();
      faceMat.map = tex;
      faceMat.needsUpdate = true;
    }
    updateOutfit(currentUniform, currentOutfit, currentCustomShirtText);
  };

  if (initialLook.faceDataUrl) {
    updateLook(initialLook, vipUnlocked);
  }

  const updateUniform = (
    uId: UniformId,
    outfitId: OutfitId = 'school_uniform',
    customShirtText?: string
  ) => {
    updateOutfit(uId, outfitId, customShirtText);
  };

  const updateHelmet = (visible: boolean) => {
    helmetMesh.visible = visible;
    crownMesh.visible = !visible && vipUnlocked;
  };

  const updateSupply = (sId: SupplyId) => {
    while (supplyMount.children.length > 0) {
      supplyMount.remove(supplyMount.children[0]);
    }
    supplyMount.add(buildSupplyProp(sId));
  };

  let wheelieBlend = 0;

  const animate = (
    elapsed: number,
    speedRatio: number,
    isMoving: boolean,
    vId: VehicleId,
    isWheelie = false,
    isReckless = false,
    isPassenger = currentIsPassenger
  ) => {
    const canWheelie = vId === 'bike' || vId === 'ebike' || vId === 'scooter' || vId === 'motorbike';
    const targetWheelie = canWheelie && isWheelie ? 1 : 0;
    wheelieBlend += (targetWheelie - wheelieBlend) * 0.22;

    if (seatedPoseMode !== 'none') {
      vehicleMount.rotation.set(0, 0, 0);
      bodyGroup.rotation.set(seatedPoseMode === 'slide' ? -0.24 : 0, 0, 0);
      bodyGroup.position.y = seatedPoseMode === 'ferris' ? -0.34 : -0.3;
      leftLeg.rotation.x = -1.25;
      rightLeg.rotation.x = -1.25;
      leftArm.rotation.x = seatedPoseMode === 'ferris' ? -0.68 : -0.45;
      rightArm.rotation.x = seatedPoseMode === 'ferris' ? -0.68 : -0.45;
      return;
    }

    if (vId === 'walk') {
      vehicleMount.rotation.set(0, 0, 0);
      bodyGroup.rotation.set(0, 0, 0);
      const swing = isMoving ? Math.sin(elapsed * 9.5) * 0.65 * speedRatio : 0;
      leftLeg.rotation.x = swing;
      rightLeg.rotation.x = -swing;
      leftArm.rotation.x = -swing * 0.85;
      rightArm.rotation.x = swing * 0.85;
      bodyGroup.position.y = isMoving ? Math.abs(Math.sin(elapsed * 9.5)) * 0.06 : 0;
    } else if (vId === 'bike' || vId === 'ebike' || vId === 'scooter' || vId === 'motorbike') {
      leftLeg.rotation.x = -0.35;
      rightLeg.rotation.x = -0.35;
      if (isPassenger) {
        leftArm.rotation.x = -0.52 - wheelieBlend * 0.2;
        rightArm.rotation.x = -0.52 - wheelieBlend * 0.2;
        bodyGroup.rotation.x = -0.32 * wheelieBlend;
        bodyGroup.rotation.z = isReckless && isMoving ? Math.sin(elapsed * 14) * 0.08 : 0;
        bodyGroup.position.y = wheelieBlend * 0.14;
      } else {
        leftArm.rotation.x = -0.75 - wheelieBlend * 0.35;
        rightArm.rotation.x = -0.75 - wheelieBlend * 0.35;
        const pitch = -0.46 * wheelieBlend;
        const sway = isReckless && isMoving ? Math.sin(elapsed * 14) * 0.11 : 0;
        vehicleMount.rotation.x = pitch;
        vehicleMount.rotation.z = sway;
        vehicleMount.position.y = wheelieBlend * 0.22;
        bodyGroup.rotation.x = pitch * 0.72;
        bodyGroup.rotation.z = sway * 0.7;
        bodyGroup.position.y = seatYOffset + wheelieBlend * 0.22;
      }

      if (isMoving) {
        activeWheels.forEach((w) => {
          w.rotation.x += 0.24 * speedRatio;
        });
      }
    } else if (vId === 'car') {
      vehicleMount.rotation.set(0, 0, isReckless && isMoving ? Math.sin(elapsed * 11) * 0.05 : 0);
      vehicleMount.position.y = 0;
      bodyGroup.rotation.set(0, 0, 0);
      leftArm.rotation.x = isPassenger ? -0.35 : -0.62;
      rightArm.rotation.x = isPassenger ? -0.35 : -0.62;
      if (isMoving) {
        activeWheels.forEach((w) => {
          w.rotation.x += 0.34 * speedRatio;
        });
      }
    } else if (vId === 'plane') {
      vehicleMount.rotation.set(0, 0, 0);
      bodyGroup.rotation.set(0, 0, 0);
      const hover = Math.sin(elapsed * 3.2) * 0.22;
      if (!isPassenger) {
        vehicleMount.position.y = hover;
        bodyGroup.position.y = 1.88 + hover;
      } else {
        bodyGroup.position.y = hover;
      }
      if (activePropeller) {
        activePropeller.rotation.z += isMoving ? 0.55 : 0.22;
      }
    }
  };

  return {
    root,
    bodyGroup,
    headGroup,
    leftArm,
    rightArm,
    leftLeg,
    rightLeg,
    vehicleMount,
    supplyMount,
    crownMesh,
    helmetMesh,
    faceMat,
    skinMat,
    torsoFrontMat,
    torsoBackMat,
    sleeveMat,
    cuffMat,
    pantsMat,
    wheels: activeWheels,
    propeller: activePropeller,
    updateLook,
    updateUniform,
    updateOutfit,
    updateHelmet,
    updateSupply,
    updateVehicle: applyVehicle,
    setRideState,
    setSeatedPose,
    animate,
  };
}

export interface FloatingNameTag {
  sprite: THREE.Sprite;
  update: (
    name: string,
    roleType: RoleType,
    roleLabel: string,
    micActive: boolean,
    micMuted: boolean,
    hasViolation: boolean,
    extraBadges?: {
      isDelinquent?: boolean;
      noHelmet?: boolean;
      isReckless?: boolean;
      isWheelie?: boolean;
    }
  ) => void;
  dispose: () => void;
}

export function createFloatingNameTag(): FloatingNameTag {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: true,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.9, 0.72, 1);
  sprite.position.set(0, 2.75, 0);

  let lastKey = '';

  const update = (
    name: string,
    roleType: RoleType,
    roleLabel: string,
    micActive: boolean,
    micMuted: boolean,
    hasViolation: boolean,
    extraBadges?: {
      isDelinquent?: boolean;
      noHelmet?: boolean;
      isReckless?: boolean;
      isWheelie?: boolean;
    }
  ) => {
    const isDel = Boolean(extraBadges?.isDelinquent);
    const noHel = Boolean(extraBadges?.noHelmet);
    const isReck = Boolean(extraBadges?.isReckless);
    const isWh = Boolean(extraBadges?.isWheelie);
    const key = `${name}|${roleType}|${roleLabel}|${micActive}|${micMuted}|${hasViolation}|${isDel}|${noHel}|${isReck}|${isWh}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const anyAlert = hasViolation || noHel || isReck;
    const bgColor = anyAlert
      ? 'rgba(153, 27, 27, 0.92)'
      : roleType === 'super_admin'
        ? 'rgba(124, 45, 18, 0.92)'
        : roleType === 'sub_admin'
          ? 'rgba(30, 58, 138, 0.92)'
          : isDel
            ? 'rgba(88, 28, 135, 0.9)'
            : 'rgba(15, 23, 42, 0.88)';
    const borderColor = anyAlert
      ? '#f87171'
      : roleType === 'super_admin'
        ? '#fbbf24'
        : roleType === 'sub_admin'
          ? '#60a5fa'
          : isDel
            ? '#f472b6'
            : micActive
              ? '#4ade80'
              : '#64748b';

    ctx.fillStyle = bgColor;
    ctx.strokeStyle = borderColor;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.roundRect(16, 14, 480, 100, 22);
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
    const statusParts: string[] = [];
    if (roleLabel) statusParts.push(roleLabel);
    if (isDel) statusParts.push('ĐẦU GẤU');
    if (micMuted) statusParts.push('TẮT MIC');
    else if (micActive) statusParts.push('ĐANG NÓI');
    if (hasViolation) statusParts.push('ĐÈN ĐỎ!');
    if (noHel) statusParts.push('KO MŨ BH!');
    if (isReck) statusParts.push('XE ĐIÊN!');
    else if (isWh) statusParts.push('BỐC ĐẦU!');

    ctx.fillStyle = anyAlert
      ? '#fecaca'
      : roleType === 'super_admin'
        ? '#fde047'
        : roleType === 'sub_admin'
          ? '#93c5fd'
          : isDel
            ? '#f9a8d4'
            : micActive
              ? '#86efac'
              : '#cbd5e1';
    ctx.fillText(statusParts.join(' · ') || 'Lớp 8A3', 256, 48);

    ctx.font = 'bold 34px "Outfit", sans-serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(name.slice(0, 22), 256, 94);

    tex.needsUpdate = true;
  };

  const dispose = () => {
    tex.dispose();
    mat.dispose();
  };

  return { sprite, update, dispose };
}
