"""Original ORBI editorial dioramas. Blender 4.3+.
Regenerate: blender -b -t 8 --python scripts/build-division-models.py
No imported meshes, textures or proprietary imagery. Units are artistic, not engineering.
"""
import bpy, math, os, sys, random
from mathutils import Vector
from pathlib import Path
from math import sin, cos, pi

ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/"public/assets/models/divisions"
OUT.mkdir(parents=True,exist_ok=True)
ONLY=set(sys.argv[sys.argv.index("--")+1:]) if "--" in sys.argv else set()
random.seed(18)

def rgb(h):
    h=h.lstrip("#")
    # Hex sRGB to linear for PBR.
    v=[int(h[i:i+2],16)/255 for i in (0,2,4)]
    return tuple(x/12.92 if x<=.04045 else ((x+.055)/1.055)**2.4 for x in v)

def mat(name,color,metal=0.25,rough=.35,emit=0):
    m=bpy.data.materials.new(name);m.use_nodes=True
    p=m.node_tree.nodes.get("Principled BSDF");c=(*rgb(color),1)
    p.inputs["Base Color"].default_value=c;p.inputs["Metallic"].default_value=metal;p.inputs["Roughness"].default_value=rough
    if emit:
        p.inputs["Emission Color"].default_value=c;p.inputs["Emission Strength"].default_value=emit
    m.diffuse_color=c
    return m

def finish(o,name,material,bevel=0,shade=False):
    o.name=name;o.data.materials.append(material)
    if bevel:
        bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
        b=o.modifiers.new("Machined edges","BEVEL");b.width=bevel;b.segments=1
        b.affect="EDGES";b.limit_method="ANGLE"
        n=o.modifiers.new("Weighted surface normals","WEIGHTED_NORMAL")
    if shade:
        for f in o.data.polygons:f.use_smooth=True
    return o

def box(name,loc,size,material,bevel=.025,rot=(0,0,0)):
    bpy.ops.mesh.primitive_cube_add(size=1,location=loc,rotation=rot);o=bpy.context.object;o.scale=size
    return finish(o,name,material,bevel)
def cyl(name,loc,r,depth,material,vertices=24,rot=(0,0,0),bevel=.025):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=depth,location=loc,rotation=rot)
    return finish(bpy.context.object,name,material,bevel,True)
def ball(name,loc,r,material,seg=16,rings=8,scale=(1,1,1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=rings,radius=r,location=loc)
    o=bpy.context.object;o.scale=scale
    return finish(o,name,material,shade=True)
def ico(name,loc,r,material,sub=1,scale=(1,1,1)):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub,radius=r,location=loc)
    o=bpy.context.object;o.scale=scale
    return finish(o,name,material)
def ring(name,loc,major,minor,material,rot=(0,0,0),ms=48,ns=6):
    bpy.ops.mesh.primitive_torus_add(major_segments=ms,minor_segments=ns,location=loc,rotation=rot,major_radius=major,minor_radius=minor)
    return finish(bpy.context.object,name,material,shade=True)
def bar(name,a,b,r,material,n=8):
    va,vb=Vector(a),Vector(b);d=vb-va
    o=cyl(name,(va+vb)/2,r,d.length,material,n,bevel=0);o.rotation_euler=d.to_track_quat("Z","Y").to_euler()
    return o
def path(name,points,r,material):
    # Low-poly tubes with shared cross-section, joined by small end caps.
    # Used only for a handful of visibly meaningful paths.
    cu=bpy.data.curves.new(name,"CURVE");cu.dimensions="3D";cu.resolution_u=1;cu.bevel_depth=r;cu.bevel_resolution=0;cu.resolution_u=1;cu.use_fill_caps=True
    s=cu.splines.new("POLY");s.points.add(len(points)-1)
    for p,co in zip(s.points,points):p.co=(*co,1)
    ob=bpy.data.objects.new(name,cu);bpy.context.collection.objects.link(ob);ob.data.materials.append(material)
    bpy.ops.object.select_all(action="DESELECT");bpy.context.view_layer.objects.active=ob;ob.select_set(True);bpy.ops.object.convert(target="MESH");ob.select_set(False)
    return ob

def panel(name,x,y,z,w,h,tilt=0.40):
    # Thin framed cells with emissive hairlines. Local Y axis is incline.
    def loc(u,v,d):return (x+u,y+v*cos(tilt)-d*sin(tilt),z+v*sin(tilt)+d*cos(tilt))
    r=(tilt,0,0)
    box(name+" frame",loc(0,0,0),(w,h,.058),M["frame"],.012,r)
    box(name+" photovoltaic glass",loc(0,0,.04),(w-.09,h-.09,.025),M["solar"],.012,r)
    for i in [-.25,0,.25]:
        box(name+" busbar",loc(i*w,0,.058),(.014,h-.1,.009),M["blue"],0,r)
    for i in [-.25,0,.25]:
        box(name+" cell trim",loc(0,i*h,.058),(w-.1,.014,.009),M["blue"],0,r)

def reset(accent):
    bpy.ops.object.select_all(action="SELECT");bpy.ops.object.delete(use_global=False)
    for coll in list(bpy.data.collections):
        if coll.users==0:bpy.data.collections.remove(coll)
    for m in list(bpy.data.materials):
        if m.users==0:bpy.data.materials.remove(m)
    global M
    M={
      "dark":mat("Obsidian enclosure","152130",.62,.38),
      "base":mat("Graphite alloy","334255",.62,.34),
      "edge":mat("Anodized titanium","8498ac",.72,.29),
      "accent":mat("Energy signature",accent,.32,.28,1.4),
      "cyan":mat("Cyan signal","53e7f5",.24,.26,1.7),
      "blue":mat("Cell grid","467fbb",.35,.3,.45),
      "solar":mat("Photovoltaic glass","163d73",.68,.18),
      "frame":mat("Panel frame","c7d5df",.65,.25),
      "warm":mat("Warm signal","ffd384",.25,.3,1.3),
      "ivory":mat("Ceramic","d4e5eb",.15,.32),
      "green":mat("Living emerald","53f6a9",.27,.32,1.2),
      "rose":mat("Magenta energy","ec6ead",.32,.3,1.1),
      "violet":mat("Violet energy","a883fc",.32,.25,1.25)
    }

def plinth(radius=2.55):
    cyl("Machined display pedestal",(0,0,.12),radius,.24,M["dark"],48,bevel=.045)
    cyl("Upper platform",(0,0,.29),radius-.07,.12,M["base"],48,bevel=.025)
    ring("Inlaid energy signature",(0,0,.243),radius-.045,.025,M["accent"],ms=56)
    ring("Fine engraved edge",(0,0,.355),radius-.16,.012,M["edge"],ms=48)
def stanchion(x,y,z,h=.45):
    cyl("Support",(x,y,z+h/2),.048,h,M["edge"],8,bevel=0)

def development():
    reset("b68afb");plinth()
    # Layered computational sculpture rather than a representation of a real product.
    for z,w in [(.51,3.15),(.82,2.90),(1.21,2.50)]:
        box("Suspended compute layer",(0,0,z),(w,w,.135),M["dark"],.075)
        box("Brushed upper plate",(0,0,z+.082),(w-.10,w-.10,.040),M["base"],.04)
        for sx in [-1,1]:
            for sy in [-1,1]:
                cyl("Layer spacing post",(sx*(w/2-.22),sy*(w/2-.22),z+.17),.075,.22,M["edge"],12)
                box("Machined connector tab",(sx*(w/2-.23),sy*(w/2-.23),z+.12),(.18,.18,.055),M["accent"],.012)
    # Copper-like paths / I/O channels.
    for q in range(4):
        a=q*pi/2
        for j in range(5):
            v=(j-2)*.22
            def p(u,v,z):return (cos(a)*u-sin(a)*v,sin(a)*u+cos(a)*v,z)
            path("Signal trace",[p(.52,v,1.31),p(.85,v,1.31),p(1.02,v+.12,1.31),p(1.16,v+.12,1.31)],.016,M["cyan"] if j%2 else M["accent"])
            box("Input terminal",p(1.37,v,.65),(.14,.14,.15),M["edge"],.025)
    box("Processor socket",(0,0,1.40),(1.18,1.18,.17),M["edge"],.05)
    box("Compute core",(0,0,1.55),(.98,.98,.18),M["dark"],.04)
    ico("Encoded light",(0,0,2.05),.44,M["accent"],2,(.82,.82,1.12))
    ring("Core containment",(0,0,1.70),.67,.034,M["cyan"],ms=40)
    for a in [pi/4,3*pi/4,5*pi/4,7*pi/4]:
        x,y=1.80*cos(a),1.80*sin(a)
        box("Peripheral module",(x,y,.48),(.55,.35,.22),M["base"],.06,(0,0,a))
        box("Module light",(x,y,.605),(.34,.08,.02),M["accent"],.01,(0,0,a))
    return (6.8,-8,5.4),(0,0,1.17),6.1

def corporate():
    reset("60e5a8");plinth()
    ground=mat("Dry terrain","827866",.03,.94)
    box("Site miniature",(0,0,.42),(3.65,3.22,.14),ground,.09)
    box("Inspection corridor",(0,-.45,.501),(3.43,.28,.015),M["base"],.02)
    # Two arrays, each with three panels. Stylized, not a surveyed site.
    for y in [-1.04,.12,.98]:
        for x in [-1.06,-.02]:
            for dx in [-.30,.30]:stanchion(x+dx,y,.49,.30)
            panel("PV array",x,y,.89,.98,.68,.34)
    # Facility with a telemetry pole and cabinet.
    box("Equipment station",(1.17,.48,.78),(.80,.89,.56),M["ivory"],.06)
    box("Cabinet panel",(1.17,-.001,.77),(.52,.035,.39),M["dark"],.022)
    box("Cabinet indicator",(1.17,-.027,.86),(.27,.016,.05),M["green"],.004)
    for q in range(4):
        box("Vent seam",(1.17,-.026,.69-q*.045),(.32,.012,.018),M["base"],0)
    cyl("Observation mast",(1.35,-.91,1.02),.04,1.02,M["edge"],12)
    box("Observation sensor",(1.35,-.91,1.57),(.23,.17,.15),M["dark"],.03)
    ball("Sensor indicator",(1.35,-1.01,1.57),.06,M["green"],12,6)
    # Abstract evidence marker / network trace, not a live dashboard.
    path("Evidence route",[(-1.58,-1.37,.52),(-1.58,-.42,.52),(.57,-.42,.52),(1.17,-.42,.52)],.026,M["accent"])
    for xx in [-1.58,-.48,.57,1.17]:
        cyl("Inspection marker",(xx,-.42,.54),.07,.03,M["accent"],12,bevel=0)
    return (6.2,-8.2,6.9),(0,0,.75),6.2

def services():
    reset("ffcb70");plinth()
    ground=mat("Sandy courtyard","6a7067",.05,.91)
    wall=mat("Warm architectural concrete","b7b4ab",.05,.77)
    roof=mat("Slate roof","36475b",.26,.65)
    wood=mat("Timber","936d4f",.05,.75)
    box("Home site",(0,0,.42),(3.5,3.3,.14),ground,.08)
    # Modern home silhouette, single pitched roof.
    box("House front wing",(-.38,.28,1.06),(2.26,1.66,1.16),wall,.06)
    box("Inset facade",(-.38,-.58,1.09),(1.91,.1,.91),wood,.03)
    for i in [-.94,-.28,.38]:
        box("Recessed glazing",(i,-.651,1.08),(.48,.038,.75),M["solar"],.018)
        box("Interior ambient strip",(i,-.678,1.38),(.40,.014,.045),M["warm"],.003)
    # Slight pitched plane supported by raised mechanical roof.
    box("Roof overhang",(-.38,.29,1.72),(2.54,1.88,.15),roof,.04,(-.13,0,0))
    for x in [-1.0,-.37,.26]:
        panel("Roof module",x,.23,1.83,.59,1.03,-.13)
    box("Walkway",(-.38,-1.07,.51),(1.85,.65,.04),M["edge"],.03)
    # Freestanding generic energy cabinet, concept only.
    box("Storage enclosure",(1.13,-.34,.90),(.63,.59,.83),M["dark"],.065)
    box("Storage face",(1.13,-.65,.90),(.49,.038,.66),M["ivory"],.03)
    for i in range(4):
        box("State-of-charge design strip",(1.13,-.677,.71+i*.11),(.31,.015,.045),M["warm"],.005)
    box("Inverter enclosure",(1.13,.43,.72),(.60,.48,.43),M["base"],.055)
    box("Inverter display",(1.13,.18,.78),(.32,.018,.15),M["cyan"],.006)
    path("Conceptual connection",[(-.80,-.98,.55),(.62,-.98,.55),(1.13,-.82,.55),(1.13,-.66,.55)],.025,M["warm"])
    return (6.8,-8.5,5.8),(0,0,.95),6.2

def academy():
    reset("67ddeb");plinth()
    # A real-readable conceptual desk with miniature experiment, open book and terminal.
    tabletop=mat("Laboratory worktop","577183",.24,.45)
    paper=mat("Page","e6edf0",.0,.66)
    box("Experiment desk",(0,0,.58),(3.40,2.87,.25),tabletop,.08)
    for x in [-1.31,1.31]:
        for y in [-1.05,1.05]:
            box("Desk foot",(x,y,.42),(.18,.18,.16),M["dark"],.02)
    # tilted display and foot.
    box("Terminal foot",(-.8,.67,.75),(1.08,.67,.10),M["dark"],.05)
    box("Terminal stand",(-.8,.79,1.02),(.18,.18,.45),M["edge"],.025)
    box("Learning monitor",(-.8,.77,1.50),(1.57,.13,.97),M["dark"],.065,(.10,0,0))
    box("Display glass",(-.8,.689,1.50),(1.42,.020,.81),M["solar"],.03,(.10,0,0))
    for i,w in enumerate([.98,.76,1.1,.61]):
        box("Illustrative lesson line",(-.8-(1.1-w)/2,.67,1.77-i*.14),(w,.018,.036),M["cyan"] if i==0 else M["edge"],.008,(.10,0,0))
    # open book on front left.
    for side in [-1,1]:
        box("Open-book page",(-.8+side*.36,-.75,.76),(.70,.80,.09),paper,.03,(0,side*.11,0))
        for j in range(4):
            box("Printed line",(-.8+side*.36,-.48-j*.12,.82),(.46,.02,.008),M["blue"],0,(0,side*.11,0))
    # Mini panel and small circuit board.
    for x in [.42,1.09]:stanchion(x,.55,.70,.35)
    panel("Educational panel",.76,.55,1.10,1.03,.79,.62)
    box("Circuit experiment",(.72,-.66,.74),(1.17,.8,.09),M["dark"],.06)
    for x,y in [(.45,-.52),(.90,-.79),(.88,-.43)]:
        box("Experiment component",(x,y,.84),(.18,.17,.10),M["edge"],.025)
    path("Experiment path",[(.45,-.52,.85),(.45,-.99,.85),(.90,-.99,.85),(.90,-.79,.85)],.018,M["cyan"])
    path("Measurement path",[(.90,-.79,.85),(1.19,-.79,.85),(1.19,-.43,.85),(.88,-.43,.85)],.018,M["warm"])
    ball("Demonstration LED",(.88,-.43,.99),.07,M["cyan"],12,6)
    return (6.5,-8.3,6.5),(0,0,1),6.2

def sleep():
    reset("9aabff")
    # Art-only sculptural observatory, no biological or scientific claim.
    cyl("Deep space disc",(0,0,.13),2.42,.26,M["dark"],64,bevel=.04)
    ring("Horizon",(0,0,.27),2.33,.030,M["violet"],ms=64)
    ring("Outer orbit",(0,0,.28),1.88,.016,M["cyan"],ms=64)
    ring("Inner field",(0,0,.30),1.39,.016,M["edge"],ms=48)
    deep=mat("Midnight planet","292951",.48,.26)
    ball("Planet",(.0,.0,1.57),.88,deep,32,16,(1,1,.95))
    # Smooth elliptical arcs at different inclinations.
    ring("Equatorial drift",(0,0,1.57),1.29,.028,M["accent"],(.35,.22,.3),ms=64)
    ring("Luminous orbit",(0,0,1.57),1.46,.021,M["cyan"],(1.02,-.45,-.2),ms=64)
    ring("Far orbit",(0,0,1.57),1.70,.017,M["violet"],(.78,.86,.2),ms=64)
    # Crescent-like band hugging the planet, and scattered small celestial bodies.
    ring("Planet terminator",(0,0,1.57),.883,.016,M["warm"],(1.05,.18,0),ms=64)
    for a,r,h,s,matkey in [(0.1,1.48,1.86,.13,"cyan"),(2.1,1.54,1.30,.12,"accent"),(4.35,1.82,.80,.085,"warm")]:
        ball("Companion moon",(r*cos(a),r*sin(a),h),s,M[matkey],16,8)
    for i in range(14):
        a=i*2*pi/14+.14
        ball("Starlight",(2.04*cos(a),2.04*sin(a),.34),.026 if i%3 else .046,M["accent"],8,4)
    return (6.5,-8.6,5.6),(0,0,1.27),6.25

def games():
    reset("ef80cf");plinth(2.78)
    # Four artistic energy vignettes. Models do not represent actual game levels.
    b=mat("Portal alloy","27334c",.7,.3)
    # Main portal, oriented toward the front.
    ring("Multiverse portal",(0,.30,1.63),.92,.15,b,(pi/2,0,0),ms=56,ns=8)
    ring("Portal energy",(0,.27,1.63),.90,.044,M["cyan"],(pi/2,0,0),ms=56)
    ring("Inner energy boundary",(0,.25,1.63),.79,.021,M["violet"],(pi/2,0,0),ms=48)
    for x in [-.5,.5]:box("Portal stanchion",(x,.3,.60),(.25,.43,.48),M["edge"],.04)
    # Dash: race road and transiting energy runner.
    box("Dash micro-world",(-1.36,-1.10,.45),(1.5,1.48,.17),M["dark"],.08)
    box("Race strip",(-1.36,-1.10,.57),(.82,1.31,.08),M["base"],.03)
    for x in [-1.72,-1.0]:box("Road boundary",(x,-1.10,.62),(.045,1.26,.02),M["warm"],.01)
    for y in [-1.49,-1.07,-.65]: box("Course mark",(-1.36,y,.626),(.035,.18,.016),M["warm"],0)
    ball("Runner energy",(-1.36,-1.16,.88),.20,M["warm"],20,10)
    # Energy Swarm: a central energy orb plus a patterned group of satellites.
    cyl("Swarm micro-world",(1.35,-1.10,.46),.79,.20,M["dark"],24)
    ball("Swarm core",(1.35,-1.10,.98),.23,M["cyan"],20,10)
    for q in range(6):
        a=q*pi/3
        ball("Swarm satellite",(1.35+.50*cos(a),-1.10+.50*sin(a),.75),.10,M["cyan"],12,6)
        bar("Swarm link",(1.35,-1.10,.98),(1.35+.50*cos(a),-1.10+.50*sin(a),.75),.019,M["blue"])
    # Nexus Serpent: luminous segmented guardian motif, not a game asset.
    cyl("Serpent micro-world",(-1.38,1.12,.46),.80,.20,M["dark"],24)
    for q in range(9):
        a=(-.6+q*.60);rr=.45-q*.023
        ball("Serpent energy segment",(-1.38+rr*cos(a),1.12+rr*sin(a),.70+q*.026),.135+q*.008,M["green"],12,6)
    # Blocks Kids: an abstract geometric construction.
    box("Blocks micro-world",(1.38,1.12,.46),(1.51,1.45,.20),M["dark"],.08)
    for q,(x,y,z,k) in enumerate([(1.03,.85,.72,"rose"),(1.51,.85,.72,"cyan"),(1.03,1.32,.72,"warm"),(1.51,1.32,.72,"green"),(1.03,.85,1.10,"violet"),(1.51,.85,1.10,"warm")]):
        box("Construction block",(x,y,z),(.43,.43,.34),M[k],.045)
        cyl("Interlocking shape",(x,y,z+.19),.11,.08,M[k],12,bevel=.012)
    return (6.2,-8.9,6.8),(0,0,1.13),6.7

def export_render(name, camera, target, scale):
    # Export only original model, not render environment/camera.
    bpy.ops.object.select_all(action="DESELECT")
    for ob in bpy.context.scene.objects:
        if ob.type=="MESH":ob.select_set(True)
    bpy.ops.export_scene.gltf(filepath=str(OUT/(name+".glb")),export_format="GLB",use_selection=True,export_apply=True,export_normals=True,export_texcoords=False,export_materials="EXPORT",export_animations=False,export_cameras=False,export_lights=False)
    # Render poster from identical geometry in a small studio.
    scene=bpy.context.scene
    floor=mat("Studio surface","0d172b",.20,.62)
    box("Render-only studio floor",(0,0,-.055),(200,200,.10),floor,0)
    bpy.ops.object.camera_add(location=camera);cam=bpy.context.object
    cam.rotation_euler=(Vector(target)-cam.location).to_track_quat("-Z","Y").to_euler();cam.data.type="ORTHO";cam.data.ortho_scale=scale;scene.camera=cam
    def lamp(name,pos,energy,color,size,target=(0,0,1)):
        bpy.ops.object.light_add(type="AREA",location=pos);l=bpy.context.object;l.name=name;l.data.energy=energy;l.data.shape="DISK";l.data.size=size;l.data.color=rgb(color);l.rotation_euler=(Vector(target)-l.location).to_track_quat("-Z","Y").to_euler()
    lamp("Large studio key",(1,-5.5,8),1700,"dbeaff",5.5)
    lamp("Silhouette rim",(-4,3.7,6),1900,"96bfff",4.5)
    lamp("Warm fill",(5,2,4.3),950,"ffe9d8",4.2)
    scene.world.color=(.13,.13,.13)
    scene.render.engine="CYCLES";scene.cycles.samples=40;scene.cycles.use_denoising=False
    scene.render.resolution_x=940;scene.render.resolution_y=650;scene.render.resolution_percentage=100
    scene.render.image_settings.file_format="WEBP";scene.render.image_settings.quality=83
    scene.view_settings.view_transform="AgX"
    scene.render.filepath=str(OUT/(name+".webp"));bpy.ops.render.render(write_still=True)

for name,fn in [("development",development),("corporate",corporate),("academy",academy),("services",services),("sleep",sleep),("games",games)]:
    if ONLY and name not in ONLY:continue
    camera,target,scale=fn();export_render(name,camera,target,scale)
    print("ORBI MODEL COMPLETE",name,flush=True)
