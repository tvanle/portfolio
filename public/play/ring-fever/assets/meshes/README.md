# Ring Fever! meshes (GLB)

Built by `tools/assets/build_meshes.py <RingFeverRip/out/meshes> public/assets/meshes .tmp/meshes`
(UnityPy OBJ export -> transform -> float GLB -> `gltfpack 1.3.0` simplify + `KHR_mesh_quantization`).
Attributes: `POSITION` (uint16, dequantised by the node transform) + `NORMAL` (int8 normalised). No UVs, no textures.
Flat `baseColorFactor` materials only, named so code can find them (`LockKeyhole`, `ToonyGold`, ...). three.js
`GLTFLoader` reads `KHR_mesh_quantization` natively (no Draco / meshopt decoder needed). The mesh sits under a
gltfpack wrapper node: use the whole `gltf.scene`, do not read the geometry's raw positions.

## Model frame (all files)
glTF right-handed, units = game units (Unity metres):
**+Y = the piece's up (screen up on the board), +Z = towards the viewer/camera, +X = screen right.**

Laying a model on the board (contract: level (x, y) -> world (x, 0, -y), ortho camera looking down -Y):

```ts
obj.rotation.x = -Math.PI / 2;      // model +Y -> world -Z (= level +y, screen up); model +Z -> world +Y (towards camera)
obj.position.set(lx, depth, -ly);   // level (lx, ly); depth > 0 = nearer the camera
```

## Import transform (OBJ -> model)
UnityPy writes OBJ as `x = -unity_x` (mirror) with CCW front faces. The script undoes the mirror (`FX`), applies the
Unity transform the game uses, then flips Z (`FZ`, Unity level-local -Z = towards camera -> glTF +Z):
`p_model = FZ · M_unity · FX · p_obj + FZ · t_unity`, winding reversed only when `det < 0` (never, here).

| id | file | Unity source of M | M_unity | scale baked | bounds (model frame) |
|---|---|---|---|---|---|
| mesh/key | key.glb | `RingKey.modelEuler (0,180,0)` (level prefabs, exact) | Ry(180) | ×1.35692 → height = `RingKey.length` 2.07 | x ±0.53, y −0.005..2.066, z ±0.24 |
| mesh/lock | lock.glb | `ColorManager.lockMeshEuler (90,0,0)` (level2, MEDIUM) then `PieceLock.modelEuler (0,180,0)` | Ry(180)·Rx(90) | ×12.33294 → closed padlock (body+shackle) height = `PieceLock.height` 1.65 | x −0.56..0.55, y 0.002..1.112, z ±0.23 |
| mesh/lock_shackle | lock_shackle.glb | same as lock (shares the lock's origin and scale: drop it on the body at (0,0,0) = closed) | Ry(180)·Rx(90) | ×12.33294 | x −0.42..0.38, y 1.000..1.652, z ±0.09 |
| mesh/carrot | carrot.glb | `Collectible_Carrot_N/Visual/Model` local TRS: pos (0.054,−0.084,−0.033), euler (90,0,0), scale 2 (exact) | 2·Rx(90) + t | ×2 (prefab) | x −0.48..0.40, y −0.69..0.83, z −0.38..0.32 |
| mesh/clamp | clamp.glb | `ColorManager.ringClampMesh`, bent at runtime by `PipeMeshBender.BuildClampBand` | I, t = (0,−0.164,+0.004) recentre | 1 (authored) | x ±0.244, y ±0.209, z ±0.219 |
| mesh/metal_sleeve | metal_sleeve.glb | `ColorManager.barSleeveMesh` (rod sleeve) | I, t as clamp | 1 (authored) | x ±0.329, y ±0.209, z ±0.297 |

Notes
- **Origins.** key: bottom of the blade (teeth on +X, bow ring at the top). `RingKey.bowPivot (0.5, 0.72)` and
  `PieceLock.hangPivot (0.5, 0.36)` / `keyholePivot (0.5, 0.46)` are normalised to the model bounds above.
  Carrot origin = the `Visual` pivot (spin/bob pivot); `Visual` itself sits at level z −0.1 (towards camera, +0.1 depth).
- **Lock open animation**: shackle rises `shackleLift 0.22` and tilts `shackleTilt −30°` (`PieceLock`); the raw values
  are in Unity units at height 1.65.
- **Clamp / sleeve** are authored around the source tube `ring.001` (tube axis = X, cross-section in Y/Z, raw tube
  diameter ≈ 0.32). They are recentred on that axis: **tube axis = model X**. The game rescales them to the ring
  (`thickness` ≈ 0.197, `clampVisualLength 0.62`, `clampWidthRatio 1.4`) — scale ≈ `thickness / 0.32` across the tube
  is a starting point, UNVERIFIED (PipeMeshBender code is encrypted).
- **Shading** (RENDER.md): pieces = TCP2 toon (`_BaseColor` per colour, hard ramp 0.6); key/lock/shackle are tinted to
  the piece colour at runtime (their material here is white). Keyhole `#0A0A0D`. Metal sleeve `#3B3C3F` + matcap
  `tex/matcap_metal` tinted `#8C919E`. Gold carrot `#F2A824`, shadow `#822C12`, matcap tinted `#FFB61C`, outline `#FF6200`.
- Simplification ratios (gltfpack `-si`): key 0.55, lock 0.6, carrot 0.35; clamp / sleeve / shackle untouched.
