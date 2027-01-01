/* DSY point-of-view scenario engine. Draws one place at a time: a path-traced picture of the room (made in Blender from
   exactly where the player stands) with live 3D people, monitor and road drawn on top. No clinical content in here.
   Scene data comes from <scenario>/scenes/meta_<file>.json. Blender is Z-up, three.js is Y-up: b2t() converts. */
(function () {
  "use strict";
  var T = window.THREE, D2R = Math.PI / 180;
  var b2t = function (p) { return new T.Vector3(p[0], p[2], -p[1]); };
  var clamp = function (x, a, b) { return Math.min(b, Math.max(a, x)); };
  var dir = function (def) { return def.dir || "scenes/"; }; /* a scene can borrow another scenario's pictures */
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var calm = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  function Engine(canvas, opts) {
    var me = this; this.opts = opts; this.canvas = canvas;
    var R = this.renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: "high-performance" });
    R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2)); R.toneMapping = T.AgXToneMapping; R.outputColorSpace = T.SRGBColorSpace;
    R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.setClearColor(0x05070a);
    this.scene = new T.Scene(); this.back = new T.Scene(); R.autoClear = false; /* the picture is drawn first, then the live things over it */
    this.camera = new T.PerspectiveCamera(60, 1, .05, 300); this.camera.rotation.order = "YXZ";
    this.place = null; this.people = {}; this.files = {}; this.screens = {}; this.spots = []; this.tick = []; this.pan = { x: 0, y: 0 };
    this.look = { yaw: 0, pitch: 0, fov: 62 }; this.goal = null; this.drag = null; this.vel = { x: 0, y: 0 }; this.time = 0;
    this.loader = new T.GLTFLoader(); this.loader.setMeshoptDecoder(T.MeshoptDecoder); this.loader.register(function (ps) { ps.textureLoader = new T.TextureLoader(ps.options.manager); return { name: "DSY_plain_images" }; }); /* skin and clothes as ordinary images, so a strict page policy cannot block them */
     this.texLoader = new T.TextureLoader(); this.pmrem = new T.PMREMGenerator(R);
    this._input(); this.resize(); window.addEventListener("resize", function () { me.resize(); });
    var last = performance.now();
    R.setAnimationLoop(function (now) { var dt = Math.min(.05, (now - last) / 1000); last = now; me.frame(dt); });
  }
  var P = Engine.prototype;

  /* ---------- loading ---------- */
  P.json = function (u) { return this.files[u] = this.files[u] || fetch(this.opts.base + u).then(function (r) { if (!r.ok) throw new Error(u); return r.json(); }); };
  P.bin = function (u) { return this.files[u] = this.files[u] || fetch(this.opts.base + u).then(function (r) { if (!r.ok) throw new Error(u); return r.arrayBuffer(); }); };
  P.tex = function (u) { var me = this; return new Promise(function (ok, no) { me.texLoader.load(me.opts.base + u, function (t) { t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter; t.anisotropy = 4; ok(t); }, undefined, function () { no(new Error(u)); }); }); };
  P.env = function (u) {
    var me = this, k = "env:" + u;
    return this.files[k] = this.files[k] || new Promise(function (ok, no) { new T.HDRLoader().load(me.opts.base + u, function (t) { t.mapping = T.EquirectangularReflectionMapping; var e = me.pmrem.fromEquirectangular(t).texture; t.dispose(); ok(e); }, undefined, function () { no(new Error(u)); }); });
  };
  P.person = function (name) {
    var me = this;
    return this.people[name] = this.people[name] || new Promise(function (ok, no) {
      me.loader.load(me.opts.people + name + ".glb" + (me.opts.tag || ""), function (g) { ok(new Person(name, g)); }, undefined, function () { no(new Error(name)); });
    }).catch(function (e) { delete me.people[name]; throw e; });
  };
  P.preload = function (def) {
    var me = this, f = def.file; if (!f) return Promise.resolve();
    var a = [this.json(dir(def) + "meta_" + f + ".json" + (this.opts.tag || "")), this.env(dir(def) + "probe_" + f + ".hdr")];
    if (def.occ) a.push(this.bin(dir(def) + "occ_" + f + ".bin"));
    (def.people || []).forEach(function (p) { a.push(me.person(p.who || p)); });
    var im = new Image(); im.src = this.opts.base + dir(def) + def.pano;
    return Promise.all(a);
  };

  /* ---------- places ---------- */
  P.go = function (def) {
    var me = this;
    return this.json(dir(def) + "meta_" + def.file + ".json" + (this.opts.tag || "")).then(function (m) {
      return Promise.all([m, me.tex(dir(def) + def.pano), me.env(dir(def) + "probe_" + def.file + ".hdr"), def.occ ? me.bin(dir(def) + "occ_" + def.file + ".bin") : null,
        Promise.all((def.people || []).map(function (p) { return me.person(p.who || p); })), Promise.all((def.glow || []).map(function (g) { return me.tex(dir(def) + "" + g.pano); }))]);
    }).then(function (r) { me._build(def, r[0], r[1], r[2], r[3], r[4], r[5]); });
  };
  P._patch = function (pt, tex, extra) {
    var L = pt.lon * D2R, a = pt.lat[0] * D2R, b = pt.lat[1] * D2R, nx = 72, ny = 40, pos = [], uv = [], ix = [], y = pt.yaw;
    var f = new T.Vector3(-Math.sin(y), 0, -Math.cos(y)), up = new T.Vector3(0, 1, 0), r = new T.Vector3().crossVectors(f, up), v = new T.Vector3();
    for (var j = 0; j <= ny; j++) for (var i = 0; i <= nx; i++) {
      var lo = -L + 2 * L * i / nx, la = a + (b - a) * j / ny, c = Math.cos(la) * 60;
      v.set(0, 0, 0).addScaledVector(f, c * Math.cos(lo)).addScaledVector(r, c * Math.sin(lo)).addScaledVector(up, Math.sin(la) * 60);
      pos.push(v.x, v.y, v.z); uv.push(i / nx, j / ny);
      if (i < nx && j < ny) { var k = j * (nx + 1) + i; ix.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
    }
    var g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix);
    var o = { map: tex, depthTest: false, depthWrite: false, toneMapped: false, side: T.DoubleSide }; Object.assign(o, extra || {});
    var mesh = new T.Mesh(g, new T.MeshBasicMaterial(o)); mesh.position.copy(b2t(pt.pos)); mesh.frustumCulled = false; return mesh;
  };
  P._build = function (def, m, tex, env, occ, ppl, glow) {
    var me = this, S = this.scene, bin = function (o) { if (o.userData.own && o.geometry) { o.geometry.dispose(); if (o.material.map) o.material.map.dispose(); o.material.dispose(); } };
    if (this.root) { S.remove(this.root); this.back.remove(this.bg); this.root.traverse(bin); this.bg.traverse(bin); }
    var G = this.root = new T.Group(), K = this.bg = new T.Group(); S.add(G); this.back.add(K); this.tick = []; this.screens = {}; this.def = def; this.meta = m; this.clearSpots();
    var pt = this.pt = m.points[def.point];
    this.camera.position.copy(b2t(pt.pos)); this.eye = this.camera.position.clone();
    var pano = this._patch(pt, tex, { transparent: !!def.alpha }); pano.renderOrder = -10; pano.userData.own = 1; K.add(pano);
    glow.forEach(function (t, i) {
      var q = me._patch(pt, t, { transparent: true, blending: T.AdditiveBlending, opacity: 0 }); q.renderOrder = -9 + i; q.userData.own = 1; K.add(q);
      me.tick.push(function (time) { q.material.opacity = calm ? .35 : def.glow[i].level(time); });
    });
    S.environment = env; S.environmentIntensity = def.env || 1; this.renderer.toneMappingExposure = Math.pow(2, (m.exposure || 0) + (def.ev || 0));
    m.lights.forEach(function (l) {
      var c = new T.Color(l.col[0], l.col[1], l.col[2]), I = l.e / (4 * Math.PI) * (l.kind === "AREA" ? 2 : 1), q = new T.PointLight(c, I, 0, 2);
      q.position.copy(b2t(l.pos)); if (def.shadow !== false) { q.castShadow = true; q.shadow.mapSize.set(1024, 1024); q.shadow.bias = -.004; q.shadow.normalBias = .02; q.shadow.camera.near = .1; q.shadow.camera.far = 8; q.shadow.radius = 4; } G.add(q);
    });
    if (occ) {
      var h = new Uint32Array(occ, 0, 2), g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(new Float32Array(occ, 8, h[0] * 3), 3)); g.setIndex(new T.BufferAttribute(new Uint32Array(occ, 8 + h[0] * 12, h[1]), 1));
      var om = new T.Mesh(g, new T.MeshBasicMaterial({ colorWrite: false, side: T.DoubleSide })); om.renderOrder = -5; om.frustumCulled = false; G.add(om);
    }
    this.on = {};
    (def.people || []).forEach(function (p, i) {
      var who = p.who || p, c = m.chars[who], q = ppl[i]; q.pose(p.pose || c.pose); q.obj.position.copy(b2t(c.pos)); q.obj.rotation.y = c.rot * D2R; q.obj.updateMatrixWorld(true); q.eye = me.eye; q.lookAt(p.look === undefined ? "you" : p.look); G.add(q.obj); me.on[who] = q;
    });
    Object.keys(m.screens || {}).forEach(function (k) { if (def.screens && def.screens.indexOf(k) >= 0) me._screen(k, m.screens[k]); });
    if (m.tv && def.tv) this._screen("tv", m.tv);
    if (def.road) this._road(K);
    this.look.yaw = pt.yaw; this.look.pitch = pt.pitch; this.look.fov = pt.fov; this.home = { yaw: pt.yaw, pitch: pt.pitch, fov: pt.fov }; this.goal = null; this.vel.x = this.vel.y = 0;
  };
  P._screen = function (k, s) {
    var cv = document.createElement("canvas"); cv.width = k === "tv" ? 512 : 768; cv.height = Math.round(cv.width * s.h / s.w); var t = new T.CanvasTexture(cv); t.colorSpace = T.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = T.LinearFilter;
    var g = new T.PlaneGeometry(s.w, s.h), m = new T.Mesh(g, new T.MeshBasicMaterial({ map: t, toneMapped: false, side: T.DoubleSide })), x = b2t(s.x), y = b2t(s.z), z = new T.Vector3().crossVectors(x, y);
    m.matrixAutoUpdate = false; m.matrix.makeBasis(x, y, z); var c = b2t(s.c).addScaledVector(z, .003); m.matrix.setPosition(c); m.userData.own = 1; this.root.add(m);
    this.screens[k] = { ctx: cv.getContext("2d"), w: cv.width, h: cv.height, tex: t, at: c, mesh: m, draw: null, next: 0 };
  };

  /* ---------- the road outside the cab ---------- */
  P._road = function (G) {
    var me = this, y0 = -.75, U = { d: { value: 0 }, hi: { value: 1 } };
    var sky = new T.Mesh(new T.SphereGeometry(150, 32, 24), new T.ShaderMaterial({ side: T.BackSide, depthTest: false, depthWrite: false, vertexShader: "varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader: "varying vec3 p;float h(vec3 q){return fract(sin(dot(q,vec3(12.9,78.2,37.7)))*43758.5);}void main(){float e=p.y;vec3 c=mix(vec3(.030,.036,.058),vec3(.006,.009,.020),smoothstep(0.,.5,e));vec3 g=floor(p*190.);float s=h(g);vec3 f=fract(p*190.)-.5;if(s>.9965&&e>.03)c+=vec3(.75,.8,.95)*smoothstep(.45,.05,length(f))*(.3+.7*h(g+3.));float a=atan(p.x,p.z);float r=.020+.014*sin(a*7.)+.008*sin(a*23.)+.005*sin(a*71.);if(e<r)c=vec3(.004,.005,.007);gl_FragColor=vec4(pow(c,vec3(.4545)),1.);}" }));
    sky.position.copy(this.eye); sky.renderOrder = -30; G.add(sky);
    var gnd = new T.Mesh(new T.PlaneGeometry(120, 160), new T.ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, vertexShader: "varying vec3 w;void main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*viewMatrix*q;}",
      fragmentShader: "uniform float d;varying vec3 w;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}" +
        "void main(){float z=w.z+d,x=w.x;float far=clamp(w.z/60.,0.,1.);float g=n(vec2(x*3.,z*3.))*.5+n(vec2(x*17.,z*9.))*.5*(1.-far);float ed=smoothstep(1.95,2.15,x+.12*n(vec2(z*.8,1.)))+smoothstep(-5.35,-5.55,x-.12*n(vec2(z*.8,5.)));vec3 road=vec3(.17,.17,.175)*(.7+.6*g),dirt=vec3(.36,.22,.13)*(.5+.9*g);dirt=mix(dirt,vec3(.20,.20,.09)*(.4+1.1*n(vec2(x*2.,z*2.))),smoothstep(3.6,5.5,abs(x+1.7)));vec3 c=mix(road,dirt,clamp(ed,0.,1.));" +
        "float aa=.02+w.z*.0016;float l=smoothstep(.06+aa,.06,abs(x+1.7))*step(.62,fract(z/12.)*1.);l+=smoothstep(.05+aa,.05,abs(x-1.72))+smoothstep(.05+aa,.05,abs(x+5.12));c=mix(c,vec3(.95),clamp(l,0.,1.)*.85);" +
        "float b=0.;for(int i=0;i<2;i++){float hx=(i==0)?.7:-.7;vec2 q=vec2(x-hx-w.z*.012,w.z-1.8);float s=q.x/(1.3+q.y*.26);b+=exp(-s*s*1.6)*smoothstep(.5,5.,q.y)*1.5/(1.+q.y*q.y*.0042);}c*=.012+b*vec3(1.,.95,.84);c=c/(1.+c*.6);gl_FragColor=vec4(pow(c,vec3(.4545)),1.);}" }));
    gnd.rotation.x = -Math.PI / 2; gnd.position.set(0, y0, 78); gnd.renderOrder = -29; G.add(gnd);
    /* guide posts and scrub, recycled as they pass */
    var N = 16, items = [], post = new T.BoxGeometry(.10, 1.0, .05), ref = new T.BoxGeometry(.06, .11, .06), i;
    var pm = function (c) { return new T.MeshBasicMaterial({ color: c, depthTest: false, toneMapped: false }); };
    for (i = 0; i < N; i++) {
      var side = i % 2, g = new T.Group(), a = new T.Mesh(post, pm(0xffffff)), b = new T.Mesh(ref, pm(side ? 0xffffff : 0xff2a18)); b.position.set(0, .34, -.03); a.renderOrder = -27; b.renderOrder = -26; g.add(a); g.add(b); g.position.set(side ? -6.4 : 2.9, y0 + .5, 0); G.add(g); items.push({ g: g, z: Math.floor(i / 2) * 18, a: a, b: b, r: side ? [1, 1, 1] : [1, .16, .1], w: [.62, .62, .6] });
    }
    var bush = this._bush();
    for (i = 0; i < 26; i++) {
      var s = 2.2 + (i * 37 % 10) / 10 * 3.4, q = new T.Mesh(new T.PlaneGeometry(s * 1.25, s), new T.MeshBasicMaterial({ map: bush, transparent: true, depthTest: false, depthWrite: false, toneMapped: false })); q.position.set((i % 2 ? -1 : 1) * (8 + (i * 53 % 17)) - 1.7, y0 + s * .46, 0); q.renderOrder = -28; q.rotation.y = Math.PI; G.add(q); items.push({ g: q, z: i * 5.6, a: q, w: [.62, .60, .42], tree: 1 });
    }
    this.speed = 26; var dist = 0;
    this.tick.push(function (t, dt) {
      if (calm) dt *= .25; dist += me.speed * dt; U.d.value = dist % 1200;
      items.forEach(function (o) {
        var z = ((o.z - dist) % 145 + 145) % 145 - 1; o.g.position.z = z + 1; var x = o.g.position.x, sp = (x - z * .012) / (1.6 + z * .30), l = Math.exp(-sp * sp * 1.1) * 1.25 / (1 + z * z * (o.tree ? .0016 : .0007)), k = l + .010;
        o.a.material.color.setRGB(o.w[0] * k, o.w[1] * k, o.w[2] * k); if (o.b) { var j = Math.min(1, l * 3 + .02); o.b.material.color.setRGB(o.r[0] * j, o.r[1] * j, o.r[2] * j); }
        if (o.tree) o.g.renderOrder = -28 + (145 - z) * .004;
      });
      if (!calm) { me.bump = { x: Math.sin(t * 1.3) * .0011 + Math.sin(t * 9.1) * .0005, y: Math.sin(t * 7.3) * .0016 + Math.sin(t * 13.7) * .0009 }; }
    });
  };
  P._bush = function () {
    var c = document.createElement("canvas"); c.width = c.height = 256; var x = c.getContext("2d"), s = 7, r = function () { s = (s * 16807) % 2147483647; return s / 2147483647; };
    x.strokeStyle = "#6a5a48"; x.lineCap = "round"; [[128, 256, 118, 150, 9], [122, 190, 70, 110, 6], [120, 175, 180, 95, 6], [118, 150, 125, 70, 5]].forEach(function (l) { x.lineWidth = l[4]; x.beginPath(); x.moveTo(l[0], l[1]); x.quadraticCurveTo((l[0] + l[2]) / 2 + 8, (l[1] + l[3]) / 2, l[2], l[3]); x.stroke(); });
    for (var i = 0; i < 1500; i++) { var k = [[72, 95, 52], [128, 62, 56], [186, 88, 48], [128, 105, 60]][i % 4], a = r() * 6.28, d = Math.sqrt(r()) * k[2], v = 90 + r() * 120; x.fillStyle = "rgba(" + (v * .82 | 0) + "," + (v | 0) + "," + (v * .55 | 0) + ",.9)"; x.beginPath(); x.ellipse(k[0] + Math.cos(a) * d, k[1] + Math.sin(a) * d * .62, 2 + r() * 5, 1.4 + r() * 2, r() * 3, 0, 7); x.fill(); }
    var t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
  };

  /* ---------- people ---------- */
  /* Skin: light bleeds a little past the shadow edge (as it does through real skin), with sweat and pallor on demand. */
  var NOISE = "float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}";
  function skin(m, U, face) {
    m.onBeforeCompile = function (s) {
      s.uniforms.uSweat = U.sweat; s.uniforms.uPale = U.pale;
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uSweat,uPale;" + NOISE)
        .replace("#include <map_fragment>", "#include <map_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(l)*vec3(1.02,1.0,.95)*.93,uPale*.24);}")
        .replace("#include <lights_physical_pars_fragment>", "#include <lights_physical_pars_fragment>\n#undef RE_Direct\nvoid RE_Direct_Skin(const in IncidentLight L,const in vec3 p,const in vec3 n,const in vec3 v,const in vec3 cn,const in PhysicalMaterial m,inout ReflectedLight o){RE_Direct_Physical(L,p,n,v,cn,m,o);float d=dot(n,L.direction);vec3 w=vec3(.26,.12,.07);o.directDiffuse+=(saturate((d+w)/((1.+w)*(1.+w)))-saturate(d)*.92)*step(-.4,d)*L.color*BRDF_Lambert(m.diffuseContribution)*.7;}\n#define RE_Direct RE_Direct_Skin");
      if (face) s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nfloat wet=0.;if(uSweat>.01){wet=uSweat*smoothstep(.30,.72,vn(vMapUv*7.)*.65+vn(vMapUv*23.)*.35);" +
        "vec2 g=vMapUv*vec2(120.,130.),bd=vec2(0.);float bs=0.;for(int i=0;i<2;i++){vec2 q=g+float(i)*vec2(17.37,9.71),c=floor(q);vec2 o=vec2(h1(c),h1(c+7.7))*.5+.25,e=q-c-o;float r=.09+.13*h1(c+3.1),d=length(e)/r,on=step(1.-.16*wet,h1(c+9.2))*(1.-smoothstep(.75,1.,d));bd+=e/r*on;bs=max(bs,on);}" +
        "normal=normalize(tbn*vec3(mapN.xy+bd*.85,mapN.z));wet=max(wet*.72,bs);}")
        .replace("#include <lights_physical_fragment>", "roughnessFactor=mix(roughnessFactor,.24,wet);\n#include <lights_physical_fragment>");
    };
    m.customProgramCacheKey = function () { return "skin" + (face ? 1 : 0); };
  }
  /* Eyes turn by themselves, ahead of the head; the lids shade the top of the eyeball. */
  function eyes(o, U) {
    var g = o.geometry, p = g.attributes.position, n = p.count, A = new Float32Array(n * 3), c = [[0, 0, 0, 0], [0, 0, 0, 0]], i, k, v;
    for (i = 0; i < n; i++) { v = c[p.getX(i) > 0 ? 0 : 1]; v[0] += p.getX(i); v[1] += p.getY(i); v[2] += p.getZ(i); v[3]++; }
    for (i = 0; i < n; i++) { v = c[p.getX(i) > 0 ? 0 : 1]; for (k = 0; k < 3; k++) A[i * 3 + k] = v[k] / v[3]; }
    g.setAttribute("eyeC", new T.BufferAttribute(A, 3)); var r = 0; for (i = 0; i < n; i++) r = Math.max(r, Math.hypot(p.getX(i) - A[i * 3], p.getY(i) - A[i * 3 + 1])); 
    o.material.onBeforeCompile = function (s) {
      s.uniforms.uGaze = U.gaze; s.uniforms.uLid = U.lid; s.uniforms.uR = { value: r };
      s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 eyeC;uniform vec2 uGaze;uniform float uR;varying vec2 vEye;varying vec2 vIris;vec3 turnEye(vec3 v){float a=uGaze.x,b=uGaze.y;v.yz=mat2(cos(b),sin(b),-sin(b),cos(b))*v.yz;v.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*v.xz;return v;}")
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\nobjectNormal=turnEye(objectNormal);").replace("#include <begin_vertex>", "#include <begin_vertex>\nvIris=(position-eyeC).xy/uR;transformed=eyeC+turnEye(position-eyeC);vEye=(transformed-eyeC).xy/uR;");
      s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec2 vEye;varying vec2 vIris;uniform float uLid;")
        .replace("#include <map_fragment>", "#include <map_fragment>\n{float lid=smoothstep(.22,.85,vEye.y+uLid);float side=smoothstep(.45,.95,abs(vEye.x));diffuseColor.rgb*=(1.-.55*lid)*(1.-.5*side)*vec3(1.,1.-.06*side,1.-.08*side);}");
    };
  }
  /* Hair: some strands in the free models face backwards, which made dark patches. Use rounded, outward light directions. */
  function hair(o, root) {
    var g = o.geometry, p = g.attributes.position, N = g.attributes.normal, n = p.count, i, x, y, z, l, s, c = new T.Vector3(), b = new T.Box3().setFromBufferAttribute(p); b.getCenter(c); var top = b.max.y, h = (b.max.x - b.min.x) * .5, cy = top - h * 1.05, A = new Float32Array(n * 3);
    for (i = 0; i < n; i++) { x = p.getX(i) - c.x; y = p.getY(i) - cy; z = p.getZ(i) - c.z; if (y < 0) y *= .25; l = Math.hypot(x, y, z) || 1; x /= l; y /= l; z /= l; s = N.getX(i) * x + N.getY(i) * y + N.getZ(i) * z < 0 ? -1 : 1; A[i * 3] = x * .62 + N.getX(i) * s * .5; A[i * 3 + 1] = y * .62 + N.getY(i) * s * .5; A[i * 3 + 2] = z * .62 + N.getZ(i) * s * .5; }
    g.setAttribute("normal", new T.BufferAttribute(A, 3)); g.normalizeNormals();
    var m = o.material, fix = function (q) { q.onBeforeCompile = function (s) { s.fragmentShader = s.fragmentShader.replace("#include <normal_fragment_begin>", "vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <lights_physical_fragment>", "#include <lights_physical_fragment>\nmaterial.specularF90=.18;"); }; q.customProgramCacheKey = function () { return "hair"; }; };
    m.normalMap = null; m.side = T.DoubleSide; m.roughness = .66; m.envMapIntensity = .8; m.transparent = false; m.alphaTest = /ponytail|short01/.test(m.name) ? .35 : .8; fix(m);
    /* second, see-through pass for the wispy edge */
    var f = o.clone(); f.material = m.clone(); f.material.transparent = true; f.material.alphaTest = .02; f.material.depthWrite = false; f.material.depthFunc = T.LessDepth; fix(f.material); f.renderOrder = 3; f.castShadow = false; f.frustumCulled = false; if (o.isSkinnedMesh) f.bind(o.skeleton, o.bindMatrix); return f;
  }
  function Person(name, g) {
    var me = this; this.name = name; this.obj = g.scene; this.clips = {}; this.bones = {}; this.morphs = []; this.props = {}; this.m = { blink: 0, jaw: 0, ou: 0, ee: 0, pain: 0, frown: 0, smile: 0 }; this.want = { pain: 0, frown: 0, smile: 0, sweat: 0, pale: 0 }; var U = this.U = { sweat: { value: 0 }, pale: { value: 0 }, gaze: { value: new T.Vector2() }, lid: { value: 0 } }, add = [];
    g.animations.forEach(function (a) { me.clips[a.name.replace(name + "_", "")] = a; });
    g.scene.traverse(function (o) {
      if (o.isBone) { me.bones[o.name] = o; o.userData.rest = { q: o.quaternion.clone(), p: o.position.clone() }; }
      if (o.isMesh) {
        o.frustumCulled = false; o.castShadow = o.receiveShadow = true; if (o.morphTargetDictionary && o.morphTargetInfluences) me.morphs.push(o);
        var m = o.material, n = m.name || "";
        if (/^(eyebrows|eyelashes)/.test(n)) { m.transparent = true; m.alphaTest = .02; m.depthWrite = false; o.castShadow = false; o.renderOrder = 2; }
        if (/^hair/.test(n)) add.push([o, hair(o)]);
        if (/^(teeth|tongue)/.test(n)) { m.color.setScalar(/^tongue/.test(n) ? .22 : .42); if (/^tongue/.test(n)) m.color.g *= .8; m.envMapIntensity = .35; m.roughness = .5; } /* the inside of a mouth is dark */
        if (/^clothes/.test(n)) m.side = T.DoubleSide;
        if (/^skin/.test(n)) { m.roughness = .54; if (m.normalScale) m.normalScale.set(.8, .8); skin(m, U, n === "skin"); }
        if (n === "eye") { m.roughness = .07; o.castShadow = false; eyes(o, U); }
        if (/^(teeth|tongue)/.test(n)) o.castShadow = false;
        ["cannula", "cuff", "clip", "baby", "babyR"].forEach(function (k) { if (o.name === k || (o.parent && o.parent.name === k)) { (me.props[k] = me.props[k] || []).push(o); o.visible = false; } });
      }
    });
    add.forEach(function (a) { a[0].parent.add(a[1]); });
    g.scene.updateMatrixWorld(true); this.headRest = me.bones.head.getWorldQuaternion(new T.Quaternion()).invert(); this.eyeOff = 0; this.sac = { x: 0, y: 0, t: 0 }; this.wince = 0; this.nextWince = 5; this.voice = null;
    this.t0 = Math.random() * 10; this.nextBlink = 2; this.rr = 14; this.talkT = 0; this.gaze = { y: 0, p: 0 }; this.base = {};
  }
  var PP = Person.prototype;
  PP.show = function (k, on) { (this.props[k] || []).forEach(function (o) { o.visible = on; }); };
  PP.pose = function (n) {
    var B = this.bones, a = this.clips[n], k; for (k in B) { B[k].quaternion.copy(B[k].userData.rest.q); B[k].position.copy(B[k].userData.rest.p); }
    a.tracks.forEach(function (t) { var i = t.name.lastIndexOf("."), b = B[t.name.slice(0, i)], p = t.name.slice(i + 1); if (!b) return; if (p === "quaternion") b.quaternion.fromArray(t.values, 0).normalize(); if (p === "position") b.position.fromArray(t.values, 0); });
    this.obj.updateMatrixWorld(true); this.base = {}; for (k in B) this.base[k] = { q: B[k].quaternion.clone(), pw: B[k].parent.getWorldQuaternion(new T.Quaternion()) };
    this.poseName = n; this.objQ = this.obj.getWorldQuaternion(new T.Quaternion());
  };
  var qa = new T.Quaternion(), qb = new T.Quaternion(), qc = new T.Quaternion(), va = new T.Vector3(), vb = new T.Vector3(), AX = new T.Vector3(1, 0, 0), AY = new T.Vector3(0, 1, 0), AZ = new T.Vector3(0, 0, 1), qd = new T.Quaternion(), qe = new T.Quaternion(), vc = new T.Vector3();
  /* turn a bone by q, given in the figure's own upright frame, on top of its pose */
  PP.turn = function (bone, q) { var b = this.bones[bone], s = this.base[bone]; if (!b) return; qb.copy(this.objQ).invert().multiply(s.pw); qc.copy(qb).invert(); b.quaternion.copy(qc.multiply(q).multiply(qb)).multiply(s.q); };
  PP.lookAt = function (t) { this.target = t; };
  PP.at = function (bone, off) { var v = this.bones[bone].getWorldPosition(new T.Vector3()); if (off) v.add(new T.Vector3(off[0], off[1], off[2])); return v; };
  PP.talk = function (sec) { this.talkT = sec; };
  PP.update = function (t, dt) {
    var me = this, m = this.m, w = this.want; t += this.t0;
    var br = Math.sin(t * Math.PI * 2 * this.rr / 60), lift = (br * .5 + .5);
    if (calm) br *= .5;
    this.turn("spine_03", qa.setFromAxisAngle(AX, -(.010 + .013 * (this.rr > 18 ? 1.35 : 1)) * br)); this.turn("neck_01", qa.setFromAxisAngle(AX, .012 * br));
    var s = .035 * lift; this.turn("clavicle_l", qa.setFromAxisAngle(AZ, s)); this.turn("clavicle_r", qa.setFromAxisAngle(AZ, -s));
    /* small shifts of weight, and Graham's hand working at his chest */
    var k0 = calm ? 0 : 1, sw = Math.sin(t * .43) * .6 + Math.sin(t * .29 + 1.7) * .4, pn = this.m.pain, wn = this.wince;
    this.turn("spine_01", qa.setFromAxisAngle(AZ, k0 * sw * (/recliner|stretcher|floor/.test(this.poseName) ? .010 : .014)));
    if (this.poseName === "recliner") { this.turn("upperarm_r", qa.setFromAxisAngle(AZ, k0 * (Math.sin(t * 1.7) * .012 * pn))); this.turn("hand_r", qa.setFromAxisAngle(AZ, k0 * (Math.sin(t * 1.7 + .6) * .05 * pn + wn * .03))); this.turn("lowerarm_l", qa.setFromAxisAngle(AX, k0 * Math.sin(t * .6) * .02 * pn)); }
    /* head follows the person being spoken to */
    var gy = 0, gp = 0;
    if (this.target) {
      var tg = this.target === "you" ? this.eye : this.target; this.bones.head.getWorldPosition(va); vb.copy(tg).sub(va).applyQuaternion(qa.copy(this.obj.quaternion).invert());
      gy = clamp(Math.atan2(vb.x, vb.z), -1.15, 1.15) * .86; gp = clamp(-Math.atan2(vb.y - .1, Math.hypot(vb.x, vb.z)), -.5, .55) * .6; if (/recliner|stretcher|floor/.test(this.poseName)) gp += this.poseName === "recliner" ? .02 : .16;
    }
    gy += Math.sin(t * .37) * .025 + Math.sin(t * .91) * .012; gp += Math.sin(t * .53) * .014 + wn * .10; gy += wn * .05; if (this.talkT > 0) { gp += Math.sin(t * 5.1) * .016; gy += Math.sin(t * 3.3) * .02; }
    var k = 1 - Math.exp(-dt * 3.2); this.gaze.y += (gy - this.gaze.y) * k; this.gaze.p += (gp - this.gaze.p) * k;
    this.turn("neck_01", qa.setFromAxisAngle(AY, this.gaze.y * .4).multiply(new T.Quaternion().setFromAxisAngle(AX, this.gaze.p * .3 + .012 * br)));
    this.turn("head", qa.setFromAxisAngle(AY, this.gaze.y * .6).multiply(new T.Quaternion().setFromAxisAngle(AX, this.gaze.p * .7)));
    /* eyes: straight at the target, with the small quick movements real eyes make */
    this.sac.t -= dt; if (this.sac.t < 0) { this.sac.t = .5 + Math.random() * 2.2; var big = Math.random() < .16 ? 3.2 : 1; this.sac.x = (Math.random() - .5) * .07 * big; this.sac.y = (Math.random() - .5) * .04 * big; if (big > 1) this.sac.t = .45; }
    var hb = this.bones.head; hb.getWorldQuaternion(qd); hb.getWorldPosition(vc); vb.set(0, .07, .07).applyQuaternion(qe.copy(qd).multiply(this.headRest)); vc.add(vb); qe.invert(); var ex = 0, ey = 0;
    if (this.target) { vb.copy(this.target === "you" ? this.eye : this.target).sub(vc).applyQuaternion(qe); ex = clamp(Math.atan2(vb.x, vb.z), -.48, .48); ey = clamp(-Math.atan2(vb.y, Math.hypot(vb.x, vb.z)), -.30, .34); }
    var U = this.U, ke = 1 - Math.exp(-dt * 26); U.gaze.value.x += (ex + this.sac.x * k0 - U.gaze.value.x) * ke; U.gaze.value.y += (ey + this.sac.y * k0 - U.gaze.value.y) * ke; U.lid.value = m.pain * .10 + Math.max(0, U.gaze.value.y) * .3;
    U.sweat.value += (w.sweat - U.sweat.value) * (1 - Math.exp(-dt * .8)); U.pale.value += (w.pale - U.pale.value) * (1 - Math.exp(-dt * .8));
    if (this.poseName === "wave") { this.turn("lowerarm_r", qa.setFromAxisAngle(AZ, calm ? 0 : Math.sin(t * 5.4) * .24)); }
    if (this.poseName === "drive" && !calm) { var st = Math.sin(t * .8) * .02 + Math.sin(t * 2.1) * .008; this.turn("upperarm_l", qa.setFromAxisAngle(AX, st)); this.turn("upperarm_r", qa.setFromAxisAngle(AX, -st)); }
    /* face */
    this.nextBlink -= dt; if (this.nextBlink < -.18) this.nextBlink = 1.6 + Math.random() * 3.6; m.blink = this.nextBlink < 0 ? Math.sin(Math.min(1, -this.nextBlink / .18) * Math.PI) : 0;
    m.blink = Math.max(m.blink, clamp(U.gaze.value.y * .55 + wn * .75, 0, .8));
    this.talkT = Math.max(0, this.talkT - dt); var j = 0, u = 0, e = 0, v = this.voice && this.voice();
    if (v) { j = v.open; u = v.ou; e = v.ee; } else if (this.talkT > 0) j = Math.max(0, Math.sin(t * 13.1) * .5 + Math.sin(t * 8.3) * .35 + Math.sin(t * 21) * .15) * .42 + .03;
    var kj = 1 - Math.exp(-dt * 24); m.jaw += (j * .8 - m.jaw) * kj; m.ou += (u - m.ou) * kj * .7; m.ee += (e - m.ee) * kj * .7;
    if (w.pain > .35 && !calm) { this.nextWince -= dt; if (this.nextWince < 0 && !(this.talkT > 0) && !v) { this.nextWince = 6 + Math.random() * 7; this.wincing = 1.5; } }
    this.wincing = Math.max(0, (this.wincing || 0) - dt); this.wince += ((this.wincing > 0 ? 1 : 0) - this.wince) * (1 - Math.exp(-dt * 4));
    var talking = this.talkT > 0 || !!v; ["pain", "frown", "smile"].forEach(function (x) { m[x] += (w[x] * (x === "pain" ? (.62 + .12 * Math.sin(t * .9) + .5 * wn) * (talking ? .28 : 1) : 1) - m[x]) * (1 - Math.exp(-dt * 2.5)); });
    this.morphs.forEach(function (o) { for (var x in o.morphTargetDictionary) if (x in m) o.morphTargetInfluences[o.morphTargetDictionary[x]] = m[x]; });
  };

  /* ---------- your own hands ---------- */
  P.loadHands = function () {
    var me = this; return new Promise(function (ok, no) {
      me.loader.load(me.opts.people + "hands.glb" + (me.opts.tag || ""), function (g) {
        me.hands = {}; ["offer", "spray"].forEach(function (k) { var q = new T.Group(); g.scene.children.slice().forEach(function (o) { if (o.name.indexOf(k + "_") === 0) q.add(o); }); q.traverse(function (o) { if (o.isMesh) { o.frustumCulled = false; o.renderOrder = 5; if (/clothes/.test(o.material.name)) o.material.side = T.DoubleSide; } }); q.rotation.y = Math.PI; var h = new T.Group(); h.add(q); h.visible = false; me.scene.add(h); me.hands[k] = { g: h, a: 0, on: false }; }); ok();
      }, undefined, no);
    });
  };
  P.hand = function (k, on) { for (var x in this.hands || {}) this.hands[x].on = (x === k) && on !== false; };

  /* ---------- camera and touch ---------- */
  P.focus = function (at, fov, ms) {
    var v = at.isVector3 ? at : b2t(at), d = v.clone().sub(this.eye), y = Math.atan2(-d.x, -d.z), p = Math.atan2(d.y, Math.hypot(d.x, d.z)), h = this.home; while (y - h.yaw > Math.PI) y -= 2 * Math.PI; while (y - h.yaw < -Math.PI) y += 2 * Math.PI;
    this.goal = { t: 0, ms: calm ? 1 : (ms || 1100), a: { yaw: this.look.yaw, pitch: this.look.pitch, fov: this.look.fov }, b: { yaw: y, pitch: p, fov: fov || h.fov } }; this.vel.x = this.vel.y = 0;
  };
  P.relax = function (ms) { var h = this.home; this.goal = { t: 0, ms: calm ? 1 : (ms || 1000), a: { yaw: this.look.yaw, pitch: this.look.pitch, fov: this.look.fov }, b: { yaw: h.yaw, pitch: h.pitch, fov: h.fov } }; };
  P.step = function (at, ms) { /* walk a little towards something, used while the picture fades */
    var v = at.clone().sub(this.eye).multiplyScalar(.16); this.walk = { t: 0, ms: ms || 900, v: v };
  };
  P._input = function () {
    var me = this, c = this.canvas; c.style.touchAction = "none";
    c.addEventListener("pointerdown", function (e) { me.drag = { x: e.clientX, y: e.clientY, id: e.pointerId }; me.goal = null; me.vel.x = me.vel.y = 0; try { c.setPointerCapture(e.pointerId); } catch (x) {} if (me.onDrag) me.onDrag(); });
    c.addEventListener("pointermove", function (e) { var d = me.drag; if (!d || d.id !== e.pointerId) return; var k = me.camera.fov * D2R / me.h; me.vel.x = (e.clientX - d.x) * k; me.vel.y = (e.clientY - d.y) * k; me.look.yaw += me.vel.x; me.look.pitch += me.vel.y; d.x = e.clientX; d.y = e.clientY; d.t = performance.now(); });
    var up = function () { if (me.drag && performance.now() - (me.drag.t || 0) > 60) me.vel.x = me.vel.y = 0; me.drag = null; }; c.addEventListener("pointerup", up); c.addEventListener("pointercancel", up);
    window.addEventListener("keydown", function (e) { if (/INPUT|TEXTAREA/.test(e.target.tagName)) return; var k = { ArrowLeft: [.09, 0], ArrowRight: [-.09, 0], ArrowUp: [0, .06], ArrowDown: [0, -.06] }[e.key]; if (k && me.home) { e.preventDefault(); me.goal = null; me.look.yaw += k[0]; me.look.pitch += k[1]; } });
  };
  P.resize = function () { var w = this.w = window.innerWidth, h = this.h = window.innerHeight; this.renderer.setSize(w, h, false); this.camera.aspect = w / h; this.camera.updateProjectionMatrix(); };
  /* how much of the screen the panel covers, so the subject stays in the clear part */
  P.cover = function (right, bottom) { this.coverTo = { x: right, y: bottom }; };

  P.spot = function (id, at, label, fn, o) {
    var b = document.createElement("button"), me = this; b.type = "button"; b.className = "spot" + (o && o.cls ? " " + o.cls : ""); b.innerHTML = '<i aria-hidden="true"></i><span></span>'; b.lastChild.textContent = label; b.addEventListener("click", function () { if (s.edge) me.focus(s.follow ? s.follow() : s.at, me.home.fov, 900); else fn(b); }); this.opts.spots.appendChild(b);
    var s = { id: id, at: at.isVector3 ? at : b2t(at), el: b, follow: o && o.follow, flip: o && o.flip }; this.spots.push(s); return s;
  };
  P.clearSpots = function (id) { this.spots = this.spots.filter(function (s) { if (id && s.id !== id) return true; s.el.remove(); return false; }); };

  P.frame = function (dt) {
    var me = this, L = this.look, c = this.camera, h = this.home; this.time += dt; if (!h) { this.renderer.clear(); return; }
    if (this.goal) { var g = this.goal; g.t = Math.min(1, g.t + dt * 1000 / g.ms); var k = ease(g.t); L.yaw = g.a.yaw + (g.b.yaw - g.a.yaw) * k; L.pitch = g.a.pitch + (g.b.pitch - g.a.pitch) * k; L.fov = g.a.fov + (g.b.fov - g.a.fov) * k; if (g.t >= 1) this.goal = null; }
    else if (!this.drag) { L.yaw += this.vel.x; L.pitch += this.vel.y; var f = Math.exp(-dt * 5); this.vel.x *= f; this.vel.y *= f; }
    var ct = this.coverTo || { x: 0, y: 0 }, kk = calm ? 1 : 1 - Math.exp(-dt * 6); this.pan.x += (ct.x - this.pan.x) * kk; this.pan.y += (ct.y - this.pan.y) * kk;
    var vw = Math.max(120, this.w - this.pan.x), vh = Math.max(120, this.h - this.pan.y);
    /* L.fov is the view across the clear area; in portrait keep enough width to see the person */
    var want = L.fov * D2R, minH = 46 * D2R * (L.fov / h.fov), tv = Math.tan(want / 2), th = tv * vw / vh; if (th < Math.tan(minH / 2)) { th = Math.tan(minH / 2); tv = th * vh / vw; }
    var maxT = Math.tan(41 * D2R); tv = Math.min(tv, maxT);
    var full = tv * this.h / vh, fullH = full * this.w / this.h; c.fov = 2 * Math.atan(full) / D2R;
    c.setViewOffset(this.w, this.h, this.pan.x / 2, this.pan.y / 2, this.w, this.h);
    /* never show past the edge of the picture */
    var pt = this.pt, cy = this.pan.y / this.h, cx = this.pan.x / this.w, m = .02, right = Math.atan(fullH * (1 - cx)) /* what is behind the panel does not need picture */, left = Math.atan(fullH * (1 - cx)), upA = Math.atan(full * (1 - cy)), dnA = Math.atan(full * (1 - cy)), lon = pt.lon * D2R;
    var yMax = h.yaw + lon - left * 1.12 - m, yMin = h.yaw - lon + right * 1.12 + m; if (yMin > yMax) yMin = yMax = (yMin + yMax) / 2;
    var pMax = pt.lat[1] * D2R - upA - m, pMin = pt.lat[0] * D2R + dnA + m; if (pMin > pMax) pMin = pMax = (pMin + pMax) / 2;
    L.yaw = clamp(L.yaw, yMin, yMax); L.pitch = clamp(L.pitch, pMin, pMax);
    c.position.copy(this.eye); if (this.walk) { var wk = this.walk; wk.t = Math.min(1, wk.t + dt * 1000 / wk.ms); this.root.position.copy(wk.v).multiplyScalar(-ease(wk.t)); if (wk.t >= 1) this.walk = null; c.fov *= 1 - .10 * ease(wk.t); } else if (this.root) this.root.position.set(0, 0, 0); this.bg.position.copy(this.root.position);
    var sway = calm || this.def.road ? 0 : 1, b = this.def.road && this.bump ? this.bump : { x: 0, y: 0 };
    c.rotation.set(L.pitch + b.y + sway * Math.sin(this.time * .9) * .0018, L.yaw + b.x + sway * Math.sin(this.time * .61) * .0022, 0); c.updateProjectionMatrix(); c.updateMatrixWorld(true);
    for (var n in this.on) this.on[n].update(this.time, dt);
    this.tick.forEach(function (f) { f(me.time, dt); });
    for (n in this.screens) { var s = this.screens[n]; if (s.draw && this.time >= s.next) { s.draw(s.ctx, s.w, s.h, this.time); s.tex.needsUpdate = true; s.next = this.time + 1 / 30; } }
    for (n in this.hands || {}) { var H = this.hands[n]; H.a += ((H.on ? 1 : 0) - H.a) * (1 - Math.exp(-dt * 5)); H.g.visible = H.a > .01; if (H.g.visible) { var q = H.a, zz = .47, hw = Math.tan(c.fov * D2R / 2) * zz, ox = (-this.pan.x / this.w) * hw * c.aspect, oy = (this.pan.y / this.h) * hw; va.set(ox + Math.min(.13, hw * c.aspect * .4), oy - .16 - (1 - q) * .3 + Math.sin(this.time * 1.4) * .002, -zz + .05 - q * .05).applyQuaternion(c.quaternion).add(c.position); H.g.position.copy(va); H.g.quaternion.copy(c.quaternion).multiply(qa.setFromAxisAngle(AX, .34)); } }
    this.spots.forEach(function (s) {
      /* a dot that is out of view waits at the edge of the clear area; tapping it turns you that way */
      var at = s.follow ? s.follow() : s.at, W = me.w - me.pan.x, H = me.h - me.pan.y; va.copy(at).applyMatrix4(c.matrixWorldInverse); var ahead = va.z < -.05, sx = va.x; va.copy(at).project(c);
      var x = ahead ? (va.x * .5 + .5) * me.w : sx > 0 ? W + 99 : -99, y = ahead ? (-va.y * .5 + .5) * me.h : H / 2, ex = clamp(x, 26, W - 26), ey = clamp(y, me.top || 90, Math.max(100, H - 30)), edge = Math.abs(ex - x) > 14 || Math.abs(ey - y) > 24; if (!edge) { ex = clamp(x, 10, W - 10); ey = y; }
      s.edge = edge; s.el.style.transform = "translate(" + ex.toFixed(1) + "px," + ey.toFixed(1) + "px)"; s.el.classList.toggle("edge", edge); s.el.classList.toggle("flip", !!s.flip && !edge || ex > W * .68);
    });
    this.renderer.clear(); this.renderer.render(this.back, c); this.renderer.clearDepth(); this.renderer.render(this.scene, c);
  };
  window.PovEngine = Engine; window.PovEngine.b2t = b2t;
})();
