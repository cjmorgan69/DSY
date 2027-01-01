import bpy,math
from mathutils import Vector as V, Matrix as M
S='/tmp/claude-0/s/493378791705/scratchpad/'
def add(rig):
    with bpy.data.libraries.load(S+'blend/baby.blend') as (a,b): b.objects=['baby']
    o=b.objects[0]; bpy.context.scene.collection.objects.link(o); h=rig.data.bones['spine_03'].head_local
    R=lambda d,ax: M.Rotation(math.radians(d),4,ax)
    o.data.transform(M.Translation(h+V((.035,-.200,.095)))@R(-14,'Y')@R(8,'X')@R(62,'Z')); o.matrix_world=M()
    g=o.vertex_groups.new(name='spine_03'); g.add(range(len(o.data.vertices)),1,'REPLACE'); a=o.modifiers.new('a','ARMATURE'); a.object=rig; o.parent=rig; return o
