// Paper Shaders MeshGradient (Apache-2.0) — gradiente organico da capa.
// Fallback: o gradiente CSS da .hero permanece se o CDN/WebGL falhar.
(async () => {
  const mounts=[...document.querySelectorAll('.hero-shader')];
  const foot=document.querySelector('footer');
  if(foot){const m=document.createElement('div');m.className='footer-shader';m.setAttribute('aria-hidden','true');foot.prepend(m);mounts.push(m)}
  if (!mounts.length) return;
  try {
    const [{ ShaderMount }, { meshGradientFragmentShader }, { getShaderColorFromString }] = await Promise.all([
      import('./vendor/paper-shaders/shader-mount.js'),
      import('./vendor/paper-shaders/shaders/mesh-gradient.js'),
      import('./vendor/paper-shaders/get-shader-color-from-string.js'),
    ]);
    const colors = ['#5289ff', '#040231', '#173c69'].map(getShaderColorFromString);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    for(const mount of mounts){ const shader = new ShaderMount(mount, meshGradientFragmentShader, {
      u_colors: colors,
      u_colorsCount: colors.length,
      u_distortion: 0.3,
      u_swirl: 0,
      u_grainMixer: 0.12,
      u_grainOverlay: 0.16,
      u_fit: 0,
      u_scale: 0.99,
      u_rotation: 0,
      u_offsetX: 0,
      u_offsetY: 0,
      u_originX: 0.5,
      u_originY: 0.5,
      u_worldWidth: 0,
      u_worldHeight: 0,
    }, undefined, reduced ? 0 : 1.39);
    mount.dataset.paperShader = 'mesh-gradient';
    new IntersectionObserver(([e]) => {
      mount.style.visibility = e.isIntersecting ? 'visible' : 'hidden';
    }).observe(mount);
    window.__heroShader = shader; }
  } catch (err) {
    mounts.forEach(m=>m.dataset.paperShader='fallback-css');
  }
})();
