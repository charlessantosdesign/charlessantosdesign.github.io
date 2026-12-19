// Paper Shaders MeshGradient (Apache-2.0) — gradiente organico da capa.
// Fallback: o gradiente CSS da .hero permanece se o CDN/WebGL falhar.
(async () => {
  const mount = document.querySelector('.hero-shader');
  if (!mount) return;
  try {
    const [{ ShaderMount }, { meshGradientFragmentShader }, { getShaderColorFromString }] = await Promise.all([
      import('./vendor/paper-shaders/shader-mount.js'),
      import('./vendor/paper-shaders/shaders/mesh-gradient.js'),
      import('./vendor/paper-shaders/get-shader-color-from-string.js'),
    ]);
    const colors = ['#000000', '#0E0E0E', '#162542', '#146CFC', '#6FB1FF'].map(getShaderColorFromString);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shader = new ShaderMount(mount, meshGradientFragmentShader, {
      u_colors: colors,
      u_colorsCount: colors.length,
      u_distortion: 0.85,
      u_swirl: 0.55,
      u_grainMixer: 0.12,
      u_grainOverlay: 0.05,
    }, undefined, reduced ? 0 : 0.16);
    mount.dataset.paperShader = 'mesh-gradient';
    new IntersectionObserver(([e]) => {
      mount.style.visibility = e.isIntersecting ? 'visible' : 'hidden';
    }).observe(mount);
    window.__heroShader = shader;
  } catch (err) {
    mount.dataset.paperShader = 'fallback-css'; mount.dataset.err = String(err && err.message || err);
  }
})();
