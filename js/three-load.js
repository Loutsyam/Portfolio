/* =====================================================================
   CHARGEMENT DE THREE.JS (modules ES, adresses dans l'importmap des pages)
   Si le CDN ne répond pas, THREE reste null : le site s'affiche sans 3D.
   ===================================================================== */
let THREE = null, OrbitControls = null, GLTFLoader = null, RoomEnvironment = null;
try{
  [THREE, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
    import('three'),
    import('three/addons/controls/OrbitControls.js'),
    import('three/addons/loaders/GLTFLoader.js'),
    import('three/addons/environments/RoomEnvironment.js')
  ]);
}catch(e){ THREE = null; }

export { THREE, OrbitControls, GLTFLoader, RoomEnvironment };
