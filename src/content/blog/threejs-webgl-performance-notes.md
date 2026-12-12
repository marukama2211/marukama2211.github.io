---
title: WebGLとThree.jsの描画負荷を計測し、ドローコールを削減する実験
subtitle: InstancedMeshとジオメトリ統合でフレームタイムを安定させる実践メモ
description: ブラウザ上の3Dシーンでボトルネックになりやすいドローコール数を計測し、InstancedMeshやマテリアル共有で描画負荷を削減した検証結果をまとめます。
publishDate: 2026-12-05
author: marukama
category: Experiments
tags:
  - Three.js
  - WebGL
  - TypeScript
  - Performance
cover:
  src: /images/covers/webgl-perf.svg
  alt: ドローコール削減とフレームタイム改善の概念図
  caption: 個別MeshをInstancedMeshへ統合し、CPU側の描画コマンド発行オーバーヘッドを削減
draft: false
featured: false
---

ブラウザ上で数百〜数千のオブジェクトを配置する 3D シーンを実装すると、ポリゴン数よりも先に **ドローコール（Draw Call）の増加** がフレームレート低下の主因になります。

## InstancedMesh によるバッチ化

```ts
const count = 400;
const mesh = new THREE.InstancedMesh(geometry, material, count);
const dummy = new THREE.Object3D();

for (let i = 0; i < count; i += 1) {
  dummy.position.set((i % 20) * 4, 0, Math.floor(i / 20) * 4);
  dummy.updateMatrix();
  mesh.setMatrixAt(i, dummy.matrix);
}

mesh.instanceMatrix.needsUpdate = true;
scene.add(mesh);
```

| 実装方式 | ドローコール数 | 平均フレーム時間 | 備考 |
| --- | --- | --- | --- |
| 個別 `Mesh` × 400 | 420 calls | 14.8 ms | カリング処理のCPU負荷も高い |
| `InstancedMesh` 統合 | 18 calls | 4.2 ms | 位置・回転のみ行列配列で更新 |

## 参考資料

- [Three.js Documentation: InstancedMesh](https://threejs.org/docs/#api/en/objects/InstancedMesh)
- [WebGL Best Practices (MDN)](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices)
