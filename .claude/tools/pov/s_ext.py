from sc import *
new(); expo(1.5); world((1,1,1),.055,'satara_night',40)
stone=tmat('large_sandstone_blocks',2.4,(.95,.85,.72)); grav=tmat('gravel_road',3.2,(.95,.80,.66)); grass=tmat('grass_path_2',3,(.8,.85,.6)); iron=tmat('corrugated_iron_02',2.0,(.55,.58,.60),.5); trim=mat('trim',(.55,.52,.45),.4); deck=tmat('wood_planks_grey',1.6,(.8,.7,.6))
box((80,80,.1),(0,10,-.05),grass); box((7,22,.02),(0,2,-.0085),grav); box((16,5,.02),(1,5.5,-.0080),grav)
F=9.5; H=3.0
def wall(x0,x1,z0,z1): box((x1-x0,.25,z1-z0),((x0+x1)/2,F+.125,(z0+z1)/2),stone)
wall(-8,-5.0,0,H); wall(-5.0,-3.2,0,.85); wall(-5,-3.2,2.15,H); wall(-3.2,-.48,0,H); wall(-.48,.48,2.25,H); wall(.48,3.0,0,H); wall(3.0,4.9,0,.85); wall(3.0,4.9,2.15,H); wall(4.9,8,0,H)
warm=bpy.data.materials.new('warmwin'); warm.use_nodes=True; b=warm.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value=(.2,.15,.1,1); b.inputs['Emission Color'].default_value=(1,.62,.30,1); b.inputs['Emission Strength'].default_value=1.0
for x0,x1 in((-5.0,-3.2),(3.0,4.9)):
    box((x1-x0,.02,1.3),((x0+x1)/2,F+.2,1.5),warm)
    for k in(x0,(x0+x1)/2,x1): box((.07,.08,1.36),(k,F+.05,1.5),trim)
    for k in(.85,1.5,2.15): box((x1-x0+.1,.08,.07),((x0+x1)/2,F+.05,k),trim)
    for k in(x0+.25,x1-.25): box((.42,.02,1.26),(k,F+.16,1.5),mat('cu',(.45,.30,.18),.9))
# hall seen through the open door
hw=mat('hall',(.72,.62,.48),.8); box((.1,3.5,2.6),(-.95,F+2,1.3),hw); box((.1,3.5,2.6),(1.15,F+2,1.3),hw); box((2.2,.1,2.6),(.1,F+3.7,1.3),hw); box((2.2,3.6,.1),(.1,F+2,.12),tmat('wood_floor',1.5)); box((2.2,3.6,.1),(.1,F+2,2.65),hw)
light('POINT',(.1,F+1.6,2.3),130,(1,.72,.42),.12); ph('side_table_tall_01',(.85,F+2.6,.17),0,h=.8,info=True); ph('fancy_picture_frame_01',(.0,F+3.62,1.25),0,h=.6)
for x in(-.5,.5): box((.08,.3,2.12),(x,F+.1,1.2),trim,.005)
box((1.08,.3,.08),(0,F+.1,2.28),trim,.005); d=box((.04,.88,2.03),(-.50,F+.62,1.2),mat('door',(.10,.17,.13),.35,coat=.4),.005)
# verandah
box((16.6,2.3,.16),(0,F-1.1,.08),deck,.01); box((1.8,.35,.08),(0,F-2.42,.04),deck,.01)
r=box((17,2.9,.05),(0,F-1.25,2.75),iron,0,(9,0,0)); box((17,.12,.12),(0,F-2.62,2.47),trim,.01)
for x in(-7.6,-5.4,-2.6,2.6,5.4,7.6): box((.11,.11,2.4),(x,F-2.15,1.3),trim,.01)
box((17,6,.06),(0,F+2.6,4.05),iron,0,(24,0,0))
light('POINT',(.95,F-.25,2.2),42,(1,.74,.45),.05); sph(.07,(.95,F-.13,2.2),mat('bulb',(1,1,1),.5,emit=(1,.75,.45),es=14),(1,1,1.3)); 
ph('painted_wooden_bench',(-1.9,F-.45,.16),0,h=.85,info=True); ph('planter_box_01',(1.75,F-.4,.16),0,h=.55,info=True); ph('rubber_boots',(.80,F-.45,.16),160,h=.36,info=True); ph('watering_can_metal_01',(2.4,F-.55,.16),50,h=.35)
ph('propane_tank',(-6.6,F-.5,.16),0,h=1.2,info=True)
ph('island_tree_01',(-10.5,12,0),30,h=8,info=True); ph('island_tree_01',(11,15,0),200,h=9); import random; random.seed(2); vs=[];fs=[];N=720
for i in range(N+1):
    a=2*math.pi*i/N; hh=2.6+1.1*math.sin(a*9)+.8*math.sin(a*23+1)+.5*math.sin(a*61)+random.uniform(-.35,.35); vs+=[(39*math.cos(a),10+39*math.sin(a),-1),(39*math.cos(a),10+39*math.sin(a),hh)]
for i in range(N): fs.append((2*i,2*i+2,2*i+3,2*i+1))
me=bpy.data.meshes.new('scrub'); me.from_pydata(vs,[],fs); link(bpy.data.objects.new('scrub',me)); me.materials.append(mat('scrub',(.006,.008,.006),1))
# water tank and ute beyond the light
cyl(1.7,2.2,(9.6,8.6,1.1),iron,None,.02,64)
# headlights behind the viewer
for x in(-2.7,-1.5): light('SPOT',(x,-2.2,.85),1500,(1,.93,.80),.06,(x*.2-.6,9.5,.6),spot=52,blend=.9)
key(light('SPOT',(.6,-1.6,2.9),420,(1,.94,.86),.15,(.3,8,.9),spot=60,blend=.8,name='scene_light'))
wr=person('wife','wave',(.62,F-1.75,.16),6,floor=.162)
META['wife_head']=list(bone(wr,'head'))
point('drive',(-.25,3.3,1.66),(.25,F,1.45),80,(-46,40),64)
red=light('AREA',(-1.6,-1.6,2.6),0,(1,.03,.02),.5,(-2,9,1)); blu=light('AREA',(-2.6,-1.6,2.6),0,(.04,.12,1),.5,(1.5,9,1)); META['noprobe']=0
W,spp,a=args()
if 'nopano' not in a: render('drive',W,spp,ref='ref' in a)
if 'beacon' in a:
    s=bpy.context.scene; bg=s.world.node_tree.nodes['Background'].inputs[1]; keep=bg.default_value; bg.default_value=0; L=[(o,o.data.energy) for o in bpy.data.objects if o.type=='LIGHT']
    for m in bpy.data.materials:
        if m.use_nodes and 'Principled BSDF' in m.node_tree.nodes: m['es']=m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value; m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=0
    for nm,l in(('red',red),('blue',blu)):
        for o,_ in L: o.data.energy=0
        l.data.energy=1100; render('drive',1280,48); os.replace(S+'work/pano_drive.png',S+'work/beacon_%s.png'%nm)
    for o,e in L: o.data.energy=e
    bg.default_value=keep
    for m in bpy.data.materials:
        if 'es' in m: m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=m['es']
if 'probe' in a: h=META['wife_head']; probe('drive',(h[0],h[1]-.5,h[2])); META['points'].setdefault('x',0); META['points'].pop('x')
meta('drive')
