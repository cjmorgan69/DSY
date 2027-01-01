import bpy,math
from mathutils import Vector as V, Matrix as M
S='/tmp/claude-0/s/493378791705/scratchpad/'
def add(rig,side=1,name='baby'):
    with bpy.data.libraries.load(S+'blend/baby.blend') as (a,b): b.objects=['baby']
    o=b.objects[0]; bpy.context.scene.collection.objects.link(o); o.name=name; h=rig.data.bones['spine_03'].head_local
    R=lambda d,ax: M.Rotation(math.radians(d),4,ax)
    o.data.transform(M.Translation(h+V((side*.035,-.200,.095)))@R(-14*side,'Y')@R(8,'X')@R(62*side,'Z')); o.matrix_world=M()
    g=o.vertex_groups.new(name='spine_03'); g.add(range(len(o.data.vertices)),1,'REPLACE'); a=o.modifiers.new('a','ARMATURE'); a.object=rig; o.parent=rig; return o
