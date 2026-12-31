/* Asteroid planner for Your Influence Command (Planners › Asteroid planner).
   Pick an asteroid + a building: shows the materials it needs, what you already hold on that asteroid,
   and the nearest of your other asteroids that has the rest.
   Building recipes from @influenceth/sdk 2.7.2 (Apache-2.0, (c) Unstoppable Games, Inc.). */
const BLDS={"1":["Warehouse",{"44":400000,"69":350000,"70":200000}],"2":["Extractor",{"44":250000,"69":300000,"125":3000,"237":1,"243":6}],"3":["Refinery",{"44":600000,"69":300000,"70":200000,"104":2,"237":12,"238":2,"240":2,"243":16,"244":4}],"4":["Bioreactor",{"24":1400000,"41":300000,"44":500000,"56":300000,"69":100000,"70":300000,"74":25000,"180":125000,"237":16,"238":12,"240":3,"243":8}],"5":["Factory",{"44":900000,"69":1100000,"70":700000,"237":4,"238":40,"240":8,"243":20,"244":6}],"6":["Shipyard",{"44":1500000,"69":2000000,"70":1000000,"237":8,"238":60,"240":10,"243":24,"244":6}],"7":["Spaceport",{"44":3000000,"69":1600000,"70":2500000,"101":200000,"237":50,"238":180,"240":40,"243":150,"244":60}],"8":["Marketplace",{"44":3000000,"69":2500000,"70":3000000,"101":500000,"133":6,"235":80,"240":160,"243":60,"244":40}],"9":["Habitat",{"24":300000,"44":5000000,"56":200000,"69":4000000,"70":5000000,"101":1000000,"133":12,"235":240,"240":200,"243":240,"244":320}],"10":["Tank Farm",{"44":200000,"69":50000,"70":50000,"171":200000,"237":2}]};
/* Every recipe that makes a product: [process name, process type, inputs, outputs] (SDK 2.7.2) */
const PROCS=[["Water Electrolysis",1,{"24":9},{"2":1,"23":8}],["Water Vacuum-evaporation Desalination",1,{"1":20},{"24":19,"25":1}],["Sabatier Process",1,{"2":8,"6":44},{"8":16,"24":36}],["Olivine Enhanced Weathering",1,{"6":1936,"13":4526},{"26":1322,"58":5140}],["Bitumen Hydro-cracking",1,{"2":7,"10":200},{"27":60}],["Taenite Electrolytic Refining",1,{"20":20},{"29":15,"30":1,"31":3}],["Calcite Calcination",1,{"11":100},{"6":44,"32":56}],["Huels Process",1,{"8":16},{"33":13}],["Ammonia Carbonation",1,{"3":34,"6":44,"24":18},{"34":96}],["Salt Sulfidization and Phosphorization",1,{"25":8,"29":2,"55":6,"83":4},{"36":17}],["Basic Food Cooking and Packaging",2,{"45":1,"64":120,"91":160,"92":160,"103":39},{"129":480}],["Troilite Centrifugal Froth Flotation",1,{"21":200,"55":193},{"37":160,"38":16,"39":4,"40":10}],["Silica Fusing",2,{"26":1},{"41":1}],["Silica Pultrusion",2,{"26":1},{"42":1}],["Copper Wire Drawing",2,{"30":1},{"43":1}],["Salty Cement Mixing",1,{"1":5,"32":3},{"44":7}],["Salt Selective Crystallization",1,{"25":100},{"45":46,"46":29,"47":2,"48":13,"49":6,"78":5}],["Naphtha Steam-cracking",1,{"24":4,"27":16},{"50":3}],["Steel Alloying",1,{"19":5,"29":994,"112":1},{"52":1000}],["Silica Carbothermic Reduction",1,{"19":24,"26":60},{"7":56,"53":28}],["Ostwald Process",1,{"3":17,"23":64,"24":24},{"54":87}],["Wet Sulfuric Acid Process",1,{"5":64,"23":16,"24":18},{"55":98}],["Fungal Soilbuilding",3,{"10":300000,"24":200000},{"56":500000}],["Iron Oxide and Silica Carbothermic Reduction",1,{"19":123,"26":320,"63":232},{"6":451,"57":224}],["Methane Steam Reforming and Water-gas Shift",1,{"8":16,"24":18},{"2":6,"7":28}],["Acetylene Oxalic Acid Production",1,{"33":39,"54":126},{"59":135}],["Lead Sulfide Smelting",1,{"7":1344,"23":2304,"38":11485},{"5":3072,"6":2112,"194":10049}],["Tin Sulfide Smelting",1,{"7":56,"11":6,"23":108,"39":270},{"5":128,"6":88,"62":238}],["Iron Sulfide Roasting",1,{"23":160,"37":264},{"5":192,"63":232}],["Haber-Bosch Process",1,{"2":6,"180":28},{"3":34}],["Molybdenum Disulfide Roasting",1,{"23":224,"40":320},{"5":256,"65":288}],["Silica Gas Atomization",2,{"26":1},{"66":1}],["Solder Manufacturing",2,{"30":1,"60":6,"62":143},{"67":150}],["Quartz Filament Drawing and Wrapping",2,{"41":1,"74":4},{"68":5}],["Steel Beam Rolling",2,{"52":1},{"69":1}],["Steel Sheet Rolling",2,{"52":1},{"70":1}],["Steel Pipe Rolling",2,{"52":1},{"71":1}],["Steel Wire Drawing",2,{"52":1},{"72":1}],["Propylene Ammoxidation",1,{"3":374,"23":960,"50":841,"55":98},{"24":1080,"73":796}],["Propylene Polymerization",1,{"50":1},{"74":1}],["Magnesium Chloride Molten Salt Electrolysis",1,{"49":95},{"75":24,"76":71}],["Solvay Process",1,{"11":100,"45":117},{"77":106,"78":111}],["Boria Hydration",1,{"24":54,"79":70},{"84":124}],["Pyroxene Acid Leaching, Digestion, and Ion Exchange",1,{"14":2200,"55":294,"89":40},{"80":294,"117":110}],["Apatite Acid Extraction",1,{"9":2051,"55":1960},{"81":73,"82":40,"83":1176}],["Hydrogen Combustion",1,{"2":2,"23":16},{"24":18}],["Carbon Monoxide Combustion",1,{"7":56,"23":32},{"6":88}],["Borax Acid Extraction",1,{"24":90,"47":201,"81":73},{"45":117,"84":247}],["Nitrogen Cryocooling and Fractional Distillation",1,{"4":1000,"112":2},{"180":950,"220":5}],["Olivine Acid Leaching and Calcining",1,{"55":12946,"58":15422},{"5":8456,"6":5809,"23":1984,"24":2378,"63":1852,"85":488,"86":448,"87":3869}],["Anorthite Feldspar Acid Leaching and Carbonation",1,{"12":1096,"34":96,"55":392,"82":80},{"24":144,"189":624,"217":69}],["Sodium Chloralkali Process",1,{"24":36,"45":117},{"2":2,"76":71,"89":80}],["Potassium Chloralkali Process",1,{"24":36,"46":149},{"2":2,"76":71,"90":112}],["Apatite Acid Re-extraction",1,{"9":2051,"83":2743},{"35":468,"81":73,"82":40}],["Ammonium Carbonate Oxalation",1,{"34":96,"59":90},{"6":44,"24":18,"93":124}],["Xenotime Hot Acid Leaching",1,{"17":1614,"55":1176},{"83":784,"94":2006}],["Merrillite Hot Acid Leaching",1,{"16":9314,"55":1177,"81":5542},{"2":8,"45":468,"78":7991,"83":5488,"94":2078}],["Ammonia Catalytic Cracking",1,{"3":40},{"2":6,"180":34}],["Uraninite Acid Leaching, Solvent Extraction, and Precipitation",1,{"3":204,"22":855,"23":32,"55":588},{"96":887}],["Coffinite Acid Leaching, Solvent Extraction, and Precipitation",1,{"3":408,"15":2544,"23":64,"55":1176},{"24":108,"26":180,"96":1774,"114":556}],["Alumina Forming and Sintering",2,{"88":1},{"97":1}],["Austenitic Nichrome Alloying",1,{"31":15,"95":4,"178":1},{"98":20}],["Copper Wire Insulating",2,{"43":17,"74":3},{"99":20}],["Silicon Czochralski Process and Wafer Slicing",2,{"53":720000,"83":1},{"100":432000}],["Steel Cable Laying",2,{"72":1},{"101":1}],["Acrylonitrile Polymerization",1,{"5":1,"73":50},{"102":50}],["Soybean Growing",3,{"3":2600,"6":52000,"24":2200,"35":640,"36":400,"46":840},{"91":26000}],["Boric Acid Thermal Decomposition",1,{"84":124},{"24":54,"79":70}],["Lithium Carbonate Chlorination",1,{"48":74,"81":73},{"6":44,"24":18,"105":85}],["Lithium Sulfate Carbonation",1,{"77":106,"80":110},{"48":74}],["Iron Oxide Direct Reduction",1,{"7":112,"63":232},{"6":176,"29":168}],["Zinc Oxide Direct Reduction",1,{"7":28,"85":81},{"6":44,"106":65}],["Nickel Oxide Direct Reduction",1,{"7":28,"86":75},{"6":44,"31":59}],["Pidgeon Process",1,{"57":28,"87":20},{"26":15,"29":21,"75":12}],["Polypropylene Chlorination and Basification",1,{"74":42,"76":142,"89":80},{"24":18,"45":117,"81":36,"107":93}],["Potato Growing",3,{"3":590,"6":22000,"24":60000,"35":290,"36":100,"46":830},{"92":75600}],["Rare Earth Sulfates Oxalation and Calcination",1,{"89":960,"93":1488,"94":2078},{"3":408,"6":528,"7":336,"24":432,"109":1118}],["Ammonia Chlorination",1,{"3":17,"81":36},{"110":53}],["Hall–Heroult Process",1,{"19":36,"88":102},{"7":84,"111":54}],["Calcium Chloride Molten Salt Electrolysis",1,{"78":111},{"76":71,"112":40}],["Cement Mixing",2,{"24":5,"32":3},{"44":8}],["Natural Flavorings Growing",3,{"3":580,"6":23000,"24":8100,"35":220,"36":350,"46":290},{"103":15500}],["Yellowcake Digestion, Solvent Extraction, and Precipitation",1,{"54":504,"96":887},{"24":72,"115":1182}],["Hydrofluoric Acid Cold Electrolysis",1,{"82":20,"195":58},{"2":1,"116":38}],["Rhabdite Roasting and Acid Extraction",1,{"18":21958,"23":12896,"24":4104},{"83":14890,"190":24068}],["Ferrite Sintering",1,{"23":32,"63":926,"85":244,"86":224},{"118":1426}],["Diode Doping and Assembly",2,{"74":70,"84":1,"100":350},{"119":420}],["Ball Valve Machining",2,{"111":1},{"121":1}],["Aluminium Beam Rolling",2,{"111":1},{"122":1}],["Aluminium Sheet Rolling",2,{"111":1},{"123":1}],["Aluminium Pipe Rolling",2,{"111":1},{"124":1}],["Polyacrylonitrile Weaving",2,{"102":1},{"125":1}],["Cold Gas Thruster Printing",2,{"111":3},{"126":1}],["Polyacrylonitrile Oxidation and Carbonization",1,{"23":224,"102":212},{"24":108,"128":144}],["Aluminium Small Propellant Tank Assembly",2,{"111":6},{"130":1}],["Borosilicate Glassmaking",1,{"26":15,"77":2,"79":2,"88":1},{"131":20}],["Ball Bearing Machining and Assembly",2,{"52":53,"102":2},{"132":55}],["Large Thrust Bearing Machining and Assembly",2,{"52":2000},{"133":1}],["Boria Magnesiothermic Reduction",1,{"75":73,"79":70},{"87":121,"134":22}],["Lithium Chloride Molten Salt Electrolysis",1,{"46":75,"105":42},{"76":71,"135":7}],["Diepoxy Step Growth Polymerization",1,{"89":120,"107":278,"108":456},{"24":54,"45":175,"197":625}],["Rare Earth Oxides Ion Exchange",1,{"109":1118},{"137":336,"138":452}],["Calcium Oxide Aluminothermic Reduction",1,{"32":168,"111":54},{"88":102,"112":120}],["Sodium Chromate Acidification and Crystallization",1,{"81":73,"113":324},{"24":18,"45":117,"139":262}],["Sulfuric Acid Hot Catalytic Reduction",1,{"55":98},{"5":64,"23":16,"24":18}],["Molybdenum Trioxide Aluminothermic Reduction and Alloying",1,{"29":2401,"65":7198,"111":2698},{"88":5098,"141":7199}],["Uranyl Nitrate Redox and Precipitation",1,{"3":324,"24":18,"115":5516},{"142":4369}],["Sodium Tungstate Ion Exchange, Precipitation, and Crystallization",1,{"3":170,"24":396,"117":3526},{"89":960,"143":3132}],["Stainless Steel Alloying",1,{"29":99,"31":16,"95":76,"141":9},{"151":200}],["Board Printing",2,{"30":20,"42":108,"61":1,"136":71},{"152":200}],["Ferrite-bead Inductor Winding",2,{"99":1,"118":8,"136":1},{"153":10}],["Core Drill Bit Milling",2,{"71":2},{"154":1}],["Core Drill Thruster Assembly",2,{"124":5,"127":5,"130":5,"132":1},{"155":5}],["Parabolic Dish Assembly",2,{"99":7,"122":20,"128":27,"136":18},{"156":1}],["Photovoltaic Panel Amorphization and Assembly",2,{"99":1,"100":4,"123":2,"131":1},{"157":5}],["LiPo Battery Assembly",2,{"30":1,"102":28,"111":1,"135":20},{"158":10}],["Neodymium Oxide Chlorination",1,{"110":321,"137":336},{"3":102,"24":54,"159":501}],["Sodium Dichromate Hot Sulfur Reduction",1,{"51":32,"139":262},{"161":152}],["Photoresist Epoxy Stoichiometry and Packaging",2,{"140":2},{"162":1}],["Ammonium Diuranate Calcination and Hydrogen Reduction",1,{"2":4,"142":624},{"3":34,"24":54,"163":540}],["Ammonium Paratungstate Calcination and Hydrogen Reduction",1,{"2":72,"143":3132},{"3":170,"24":828,"164":2206}],["Engine Bell Additive Manufacturing",4,{"98":300},{"144":1}],["Steel Truss Construction",4,{"69":750,"71":750},{"145":1}],["Aluminium Hull Plate Construction",4,{"123":600},{"146":1}],["Aluminium Truss Construction",4,{"122":1000},{"147":1}],["Cargo Module Construction",4,{"122":3000,"123":2000},{"148":1}],["Aluminium Pressure Vessel Construction",4,{"123":1850},{"149":1}],["Aluminium Propellant Tank Construction",4,{"123":3500},{"150":1}],["Shuttle Hull Construction",4,{"146":10,"147":4,"150":8,"235":3},{"165":1}],["Light Transport Hull Construction",4,{"145":6,"146":8,"150":16,"235":2},{"166":1}],["Cargo Ring Construction",4,{"122":8000,"133":1},{"167":1}],["Heavy Transport Hull Construction",4,{"145":32,"146":96,"150":96,"167":3,"235":4},{"168":1}],["Tungsten Gas Atomization",2,{"164":1},{"169":1}],["Hydrogen Cryocooling and Reactor Consumables Stoichiometry",1,{"2":97,"66":2,"169":1},{"170":100}],["Stainless Steel Sheet Rolling",2,{"151":1},{"171":1}],["Stainless Steel Pipe Rolling",2,{"151":1},{"172":1}],["Silicon Wafer CPU Photolithography, Ball Bonding, and Encapsulation",2,{"61":14000,"74":120000,"83":3,"84":2,"90":48000,"100":140000,"162":95000},{"174":101500}],["Core Drill Assembly",2,{"154":1,"155":1,"180":18},{"175":1}],["Neodymium Trichloride Vacuum Calciothermic Reduction",1,{"112":120,"159":501},{"78":333,"176":288}],["Neodymium Trichloride Molten Salt Electrolysis",1,{"45":58,"159":251},{"76":142,"176":144}],["Chromia Aluminothermic Reduction",1,{"111":54,"161":152},{"88":102,"178":104}],["Uranium Dioxide Oxidation",1,{"82":80,"163":270},{"24":36,"179":314}],["Leached Coffinite Froth Flotation, Solvent Extraction, and Precipitation",1,{"2":4,"54":252,"110":107,"114":424320},{"3":34,"24":72,"81":73,"104":195}],["Nd:YAG Czochralski Process",2,{"88":50981,"137":1009,"138":67066},{"181":119056}],["Nichrome Alloying",1,{"31":4,"178":1},{"182":5}],["Magnet Sintering and Magnetization",2,{"29":72,"134":1,"176":27},{"183":100}],["Uranium Tetrafluoride Oxidation",1,{"116":38,"179":314},{"184":352}],["Uranium Hexafluoride Centrifuge Cascade Enrichment",1,{"184":530694},{"185":2672}],["Nd:YAG Laser Assembly",2,{"99":1,"111":8,"120":1,"181":10},{"186":20}],["Thin-film Resistor Sputtering and Laser-trimming",2,{"74":2500,"97":12500,"182":1},{"187":15000}],["HEUF6 Magnesiothermic Reduction and Fine Division",1,{"75":73,"185":349},{"188":235}],["Spirulina and Chlorella Algae Growing",3,{"3":550,"6":5900,"24":1300,"28":150,"35":170,"36":70,"46":110},{"64":4000}],["PEDOT Bacteria Culturing",3,{"8":280,"23":320,"36":740},{"200":410}],["BPA Bacteria Culturing",3,{"8":430,"23":690},{"108":410}],["Potassium Hydroxide Carbonation",1,{"6":44,"90":112},{"24":18,"192":138}],["Novolak Bacteria Culturing",3,{"8":410,"23":670},{"140":410}],["Ferrochromium Alloying",1,{"29":1,"178":1},{"95":2}],["Potassium Carbonate Oxidation",1,{"82":40,"192":138},{"6":44,"24":18,"195":116}],["Rhabdite Slag Acid Leaching",1,{"82":520,"191":1416},{"24":180,"193":1048}],["Tantalate-Niobate Liquid-Liquid Extraction and Redox",1,{"193":544,"195":232},{"82":80,"196":392}],["Carbon Dioxide Ferrocatalysis",1,{"6":11},{"7":7,"23":4}],["Potassium Heptafluorotantalate Sodiothermic Reduction",1,{"45":292,"196":392},{"76":177,"195":116,"199":181}],["Rhabdite Carbothermic Reduction",1,{"19":2556,"190":24076},{"6":9372,"95":16153,"191":1107}],["Polymer Tantalum Capacitor Assembly",2,{"19":1,"55":2900,"60":19,"136":1000,"199":8000,"200":1000},{"201":10000}],["Surface Mount Device Reel Assembly",2,{"119":1,"153":2,"187":1,"201":1},{"202":1}],["Pick-and-place Board Population",2,{"67":8,"152":10,"202":2},{"203":20}],["Motor Stator Assembly",2,{"99":15,"111":5,"118":9,"203":1},{"204":10}],["Motor Rotor Assembly",2,{"111":5,"132":1,"183":9},{"205":5}],["Brushless Motor Assembly",2,{"204":1,"205":1},{"206":1}],["Landing Leg Assembly",4,{"67":4,"69":500,"70":296,"99":4,"206":2},{"207":1}],["Landing Auger Assembly",4,{"70":80,"71":40,"99":6,"206":3},{"208":1}],["Pump Assembly",2,{"111":9,"132":1,"206":5},{"209":5}],["Antenna Assembly",2,{"67":1,"99":29,"156":10,"203":1},{"210":10}],["Fiber Optic Gyroscope Assembly",2,{"68":17,"186":2,"203":1},{"211":10}],["Star Tracker Assembly",2,{"131":92,"173":1,"174":2,"203":5},{"212":50}],["Computer Assembly",2,{"111":36,"174":4,"203":10},{"213":50}],["Control Moment Gyroscope Assembly",2,{"111":1475,"132":4,"203":1,"206":20},{"214":10}],["Robotic Arm Assembly",2,{"67":1,"69":250,"74":19,"99":3,"206":5,"213":1},{"215":1}],["Feldspar Aluminium Hydroxide Calcination",1,{"189":156},{"24":54,"88":102}],["Ferrochromium Roasting and Hot Base Leaching",1,{"23":5280,"77":8267,"95":8076},{"6":3432,"63":5557,"113":12634}],["Beryllium Carbonate Calcination",1,{"217":69},{"6":44,"218":25}],["Beryllia Forming and Sintering",2,{"218":1},{"219":1}],["Silicon Wafer CCD Photolithography, Ball Bonding, and Packaging",2,{"61":2250,"74":37000,"83":1,"84":2,"90":31000,"100":90000,"162":61000},{"173":62500}],["Heat Exchanger Assembly",4,{"151":10,"172":30},{"221":1}],["Turbopump Assembly",4,{"97":400,"121":5,"132":2,"151":2000,"172":500},{"222":10}],["Laser Diode Doping, Amorphization, and Assembly",2,{"61":308,"83":7,"84":22,"100":3080,"111":61600},{"120":65000}],["Separator Centrifuge Assembly",4,{"99":2,"134":140,"151":32,"172":14,"182":2},{"224":1}],["Fuel Make-up Tank Assembly",4,{"121":3,"134":140,"171":20,"172":4,"188":33},{"225":2}],["Neon Make-up Tank Assembly",4,{"121":1,"171":10,"172":2,"220":487},{"226":2}],["Lightbulb End Moderators Assembly",4,{"19":54,"172":2,"219":74},{"227":1}],["Cold Gas Torque Thruster Printing",2,{"111":3},{"127":1}],["Fused Quartz Lightbulb Additive/Subtractive Assembly",4,{"41":50},{"229":1}],["Reactor Plumbing Assembly Squared",4,{"67":4,"99":46,"121":35,"209":7,"213":1,"221":8,"222":1,"224":1,"225":3,"226":3},{"230":1}],["Flow Divider Moderator Assembly",4,{"19":12000,"151":200,"219":6500},{"231":1}],["Nuclear Lightbulb Assembly",4,{"227":1,"229":1},{"232":1}],["Reactor Shell Assembly",4,{"42":1000,"69":1000,"128":2000,"136":1500,"171":450,"172":50},{"233":1}],["Closed-cycle Gas Core Nuclear Reactor Engine Assembly",4,{"144":7,"230":1,"231":1,"232":7,"233":1},{"234":1}],["Habitation Module Assembly",4,{"23":63,"41":50,"149":1,"180":237},{"235":1}],["Mobility Module Assembly",4,{"121":10,"126":12,"130":74,"172":30,"180":1480},{"236":1}],["Fluids Automation Module Assembly",4,{"67":2,"99":9,"121":20,"171":2490,"172":1000,"209":10,"213":1},{"237":1}],["Solids Automation Module Assembly",4,{"67":2,"69":2000,"70":910,"99":10,"132":20,"206":10,"215":2},{"238":1}],["Terrain Interface Module Assembly",4,{"207":1,"208":1},{"239":1}],["Avionics Module Assembly",4,{"67":10,"99":404,"210":1,"211":3,"212":1,"213":3},{"240":1}],["Escape Module Assembly",4,{"24":124,"129":1800,"157":2,"158":5,"235":1,"236":1,"240":1},{"241":1}],["Attitude Control Module Assembly",4,{"67":1,"99":3,"122":16,"213":1,"214":4},{"242":1}],["Power Module Assembly",4,{"67":4,"99":70,"157":250,"158":585,"203":1},{"243":5}],["Thermal Module Assembly",4,{"3":500,"121":10,"172":474,"209":2},{"244":1}],["Propulsion Module Assembly",4,{"69":1500,"99":5,"124":495,"234":1},{"245":1}],["Sulfur Dioxide Plasma Catalysis",1,{"2":4,"5":64},{"24":36,"51":32}],["Parkes Process",1,{"106":189,"194":10049},{"60":99,"61":1}],["Bicarbonate Solvay Process",1,{"6":44,"11":100,"24":18,"45":117},{"28":168,"78":111}],["Solvay-Hou Process",1,{"3":34,"6":44,"24":18,"45":117},{"77":106,"110":107}],["Bicarbonate Solvay-Hou Process",1,{"3":34,"6":88,"24":36,"45":117},{"28":168,"110":107}],["Sodium Bicarbonate Calcination",1,{"28":168},{"6":44,"24":18,"77":106}],["Epoxy Stoichiometry and Packaging",2,{"197":2},{"136":1}],["PEDOT Algae Growing",3,{"6":740,"24":150,"36":720},{"200":400}],["BPA Algae Growing",3,{"6":1150,"24":250},{"108":400}],["Novolak Algae Growing",3,{"6":1100,"24":250},{"140":400}],["Hydrochloric Redox",1,{"2":2,"76":71},{"81":73}],["Hydrofluoric Redox",1,{"2":2,"116":38},{"82":40}],["Methane Combustion",1,{"8":16,"23":64},{"6":44,"24":36}],["Carbon Monoxide Arc Decomposition",1,{"7":112},{"6":44,"23":32}],["Hydrogen Propellant Unbundling",1,{"170":100},{"2":97,"66":2,"169":1}],["Sulfur Combustion",1,{"23":32,"51":32},{"5":64}],["Triple Superphosphate Acid Extraction",1,{"24":36,"35":234,"55":98},{"83":64}]];
const MK={};PROCS.forEach(([pn,pt,inp,out])=>{for(const k in out)(MK[k]=MK[k]||[]).push([pn,pt,inp,out[k],out])});
const FBT={1:3,2:5,3:4,4:6,5:6};
window.YICREC={MK,FBT};window.YICPROCS=PROCS; /* every process, for the Captain's log ⚙ process boxes (Mark, 10 Nov) */
/* Ships as tiles too: inputs = the ship's integration step in a Shipyard's dry dock */
const SHP={"s4":["Shuttle",{"165":1,"240":1,"241":3,"242":1,"243":2,"244":1,"245":1}],"s2":["Light Transport",{"148":6,"166":1,"239":4,"240":1,"241":1,"242":2,"243":4,"244":1,"245":2}],"s3":["Heavy Transport",{"148":36,"168":1,"240":3,"241":1,"242":6,"243":6,"244":3,"245":9}]}; /* the ship Integration recipes (SDK 2.7.2, as in chain.js) */
const BL=Object.assign({},BLDS,SHP),isShip=k=>/^s\d$/.test(k); window.YICBL=BL; /* building + ship recipes for the hub's Production screen ("What's it for?", Mark 9 Nov) */ /* recipes for other pages (Travel: can a rock make its own propellant?) */
const PTYPE={1:'Refinery',2:'Factory',3:'Bioreactor',4:'Shipyard',5:'Dry dock'};
/* flight time in weeks / days / hours (1 game day = 1 real hour) */
const HW=h=>{;h=Math.round(h);const w=Math.floor(h/168),d=Math.floor(h%168/24),r=h%24;return[w?w+(w>1?' weeks':' week'):'',d?d+(d>1?' days':' day'):'',r?r+(r>1?' hours':' hour'):''].filter(Boolean).join(' ')||'0 hours'}; /* TEST: only the 'First send' line at the top of Fewest flights, no summary box */
const S={ast:null,bld:9,n:1,cnt:{},fuel:'full',mode:'bld',ptab:1,prod:null,rec:0,amt:10,unit:'t',rawAny:false};
/* Production planner (Mark, 29 Oct): same planner, but for one product made in a Refinery / Factory / Bioreactor */
const PPCSS='#bpw .bp-pp{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px;font-size:15px}#bpw .bp-tabs{display:flex;gap:6px;width:100%}#bpw .bp-tab{padding:7px 14px;border-radius:8px;border:1px solid #2a3646;background:#121a24;color:#c4cdd9;font-weight:700;cursor:pointer}#bpw .bp-tab.on{background:#e8645a;border-color:#e8645a;color:#fff;box-shadow:0 0 12px -2px #e8645a}#bpw .bp-pp select{font-size:15px;padding:5px 8px;min-width:0!important;max-width:100%}#bpw .bp-pp input{width:110px!important;min-width:0!important;flex:none!important;font-size:15px;padding:5px 8px}';
const TALCSS='#bpw .bp-pk .bp-cb{white-space:nowrap;font-size:10px;padding:1px 4px;letter-spacing:-.1px}#bpw .bp-pk input{margin-top:auto!important}';
/* can this asteroid make product prod (same rule as the Travel page) */
function canMk(Y,D,ast,prod,seen){if(+prod<=22){const c=ast.Celestial||{};const ok=(c.scanStatus||0)>=4&&c.abundances&&Y.astAbund?(Y.astAbund(c.abundances)[prod]||0)>0:!!((Y.SPEC||{})[c.celestialType]&&Y.SPEC[c.celestialType][1].includes(+prod));
  /* a raw not mined here can still be made here (Hydrogen from Water – Mark, 29 Oct) */if(ok)return true}
  if(seen[prod])return false;seen=Object.assign({},seen,{[prod]:1});
  const has=t=>(D.allB||[]).some(b=>b.Building&&b.Building.buildingType===FBT[t]&&b.Building.status===3&&(((b.Location||{}).locations||[]).find(x=>x.label===3)||{}).id===ast.id);
  return(MK[prod]||[]).some(([,pt,inp,,out])=>has(pt)&&Object.keys(inp).every(k=>(out&&out[k])||canMk(Y,D,ast,k,seen)))}
/* Shipyard tab (LIVE 31 Oct 2026, tested on ?beta=1 first) – ship parts such as Habitation Modules; whole ships stay in the Construction planner (they are built in the dry dock, type 5) */
const PTABS=[1,2,3,4];
/* HLP (7 Nov 2026, Mark): another rock counts if it can make an item with only some ingredients flown in from your other rocks (e.g. Lead: Troilite there, Sulfur Dioxide from elsewhere) */
let run=0;

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tkg=n=>window.YICwt(n); // ⚖ the site's one weight rule (vendor/numfmt.js)
const CSS=`#bpw .bp-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:4px 0 12px}
#bpw .bp-bar select{font-size:15px;padding:5px 8px}
#bpw .bp-sum{font-size:16px;margin:0 0 12px}
#bpw td img{width:30px;height:30px;object-fit:contain;vertical-align:middle;margin-right:8px}
#bpw .ok{color:#5fd38d;font-weight:600}#bpw .part{color:#ffb547;font-weight:600}#bpw .none{color:#ff6b6b;font-weight:600}
#bpw .a{color:#8b9ab0;font-size:12px}#bpw .bp-hd{display:flex;align-items:center;gap:12px;margin:0 0 10px}
#bpw .bp-hd img{width:64px;height:48px;object-fit:contain}
#bpw .bp-src{font-size:15px;line-height:1.5;margin:2px 0 4px 10px;padding-left:8px;border-left:3px solid #2f5a7a}#bpw .bp-mn{color:#8fe3ff;font-weight:600}#bpw .bp-fl{color:#ffb547;font-weight:600}#bpw .bp-it{margin-top:6px;font-size:15px}#bpw .bp-it>summary{cursor:pointer}#bpw .bp-it[open]>summary{margin-bottom:2px}#bpw .bp-shb{color:#c9b8ff;font-weight:600}#bpw .bp-w{display:inline-block;min-width:78px;text-align:right;margin:0 10px 0 4px;font-weight:700;color:#8fe3ff;font-variant-numeric:tabular-nums}#bpw .bp-nm{display:inline-block;min-width:150px;margin-right:6px}#bpw .bp-it{padding:3px 0}#bpw .bp-pick{display:flex;flex-wrap:wrap;gap:8px;align-items:stretch;margin:0 0 14px}#bpw .bp-pk{display:flex;flex-direction:column;align-items:center;gap:3px;width:104px;padding:6px 4px;background:#121a26;border:1px solid #2a3648;border-radius:8px;cursor:pointer;font-size:13px;text-align:center}#bpw .bp-pk.on{border-color:#3fd68a;box-shadow:0 0 8px rgba(63,214,138,.35)}#bpw .bp-pk img{width:56px;height:40px;object-fit:contain}#bpw .bp-pk input{width:64px!important;min-width:0!important;max-width:64px!important;flex:none!important;box-sizing:border-box;font-size:15px;text-align:center;padding:3px 2px;margin-top:2px}#bpw .bp-pk span{line-height:1.2;min-height:16px}#bpw .bp-pk:hover{border-color:#3a7fb0}#bpw .bp-mh{white-space:normal!important;min-width:200px;max-width:340px}#bpw .bp-l td,#bpw .bp-l th{padding:7px 8px}#bpw .bp-r,#bpw .bp-r *{white-space:normal;overflow-wrap:anywhere}#bpw .bp-r{overflow:hidden}#bpw .bp-l .wrap{overflow-x:auto}#bpw #bpCalc{align-self:center;font-size:14px;font-weight:700;padding:7px 14px;color:#8b9ab0}#bpw #bpCalc.due{color:#0b1018;background:#3fd68a;border-color:#3fd68a;box-shadow:0 0 10px rgba(63,214,138,.6)}#bpw .bp-stale{margin:-6px 0 12px;padding:6px 10px;border:1px solid #3fd68a;border-radius:6px;color:#bff5d8;background:rgba(63,214,138,.08)}#bpw #bpClr{align-self:center;font-size:13px;padding:6px 10px}#bpw .bp-mh{font-size:14px;line-height:1.35;min-width:220px}#bpw .bp-mh .a{font-size:12px}#bpw .bp-two{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;margin-bottom:16px}#bpw .bp-l{flex:3 1 600px;min-width:0}#bpw .bp-r{flex:2 1 380px;min-width:0}#bpw .bp-plan{background:#121a26;border:1px solid #2f5a7a;border-radius:10px;padding:10px 14px;margin:0 0 12px}#bpw .bp-plan h3{margin:0 0 4px;color:#8fe3ff}#bpw .bp-ps{font-size:18px;font-weight:600;margin:0 0 8px;padding:8px 12px;background:#0f2233;border:1px solid #3a7fb0;border-radius:8px;box-shadow:0 0 10px rgba(80,170,255,.25)}#bpw .bp-ps b{color:#ffd24a;font-size:20px}#bpw .bp-first{display:block;margin:6px 0 2px;padding:6px 10px;font-size:16px;font-weight:700;color:#ffd24a;background:rgba(255,210,74,.08);border:1px solid #b8932a;border-radius:6px}#bpw .bp-first b{color:#fff}#bpFirst .bp-first,#bpThen .bp-first{color:#d9cfb4;background:rgba(255,210,74,.04);border-color:#6e5a26;font-weight:600}#bpThen .bp-first{margin-top:8px}#bpThen .bp-first b{color:#d8b860}#bpThen b.bp-dst{color:#8fe3ff!important;text-shadow:0 0 6px rgba(80,170,255,.5)}#bpThen .bp-ft{color:#3fd68a}#bpThen .bp-tdet{font-size:14px;font-weight:500;color:#c9c1aa;margin-top:4px;padding-left:24px}#bpThen .bp-tdet b{color:#e8dcb8}#bpFirst .bp-first b{color:#d8b860}#bpFirst .bp-first b.bp-dst{color:#8fe3ff;text-shadow:0 0 6px rgba(80,170,255,.5)}#bpFirst .bp-ft{color:#3fd68a}#bpFirst .bp-shsel{color:#d8b860!important;background:#1d1709!important;border-color:#6e5a26!important}#bpw .bp-shsel{font-size:15px;font-weight:600;padding:3px 6px;margin:0 2px;color:#fff;background:#1a1408;border:1px solid #b8932a;border-radius:5px}#bpw .bp-sh{color:#c9b8ff;font-weight:600;margin-left:22px}#bpw .bp-fl.to{color:#5fd38d}#bpw .bp-src b{color:#fff}#bpw .bp-cb{font-style:normal;font-size:11px;font-weight:700;line-height:1.2;padding:1px 5px;border-radius:4px;border:1px solid}#bpw .bp-cb.ok{color:#3fd68a;border-color:#2c7a52;background:rgba(63,214,138,.1)}#bpw .bp-go{cursor:pointer}#bpw .bp-go:hover{background:rgba(80,170,255,.28);box-shadow:0 0 8px rgba(80,170,255,.6)}#bpw .bp-cb.mk{color:#8fe3ff;border-color:#2f5a7a;background:rgba(80,170,255,.1)}#bpw .bp-cb.pt{color:#ffd24a;border-color:#6e5a26;background:rgba(255,210,74,.08)}#bpw .bp-cb.fl{color:#ffab3d;border-color:#7a4f1c;background:rgba(255,171,61,.08)}`;

function asteroids(){
  const Y=window.YIC,D=Y.D||{},out=[],seen={};
  (Y.asts||[]).forEach((a,i)=>{if(a.id&&!seen[a.id]){seen[a.id]=1;out.push({id:a.id,name:a.name,i})}});
  (D.owned||[]).forEach(a=>{if(!seen[a.id]){seen[a.id]=1;out.push({id:a.id,name:(a.Name&&a.Name.name)||('Asteroid #'+a.id),i:null})}});
  return out.sort((x,y)=>x.name.localeCompare(y.name));
}

export function drawBuildPlan(m){
  const Y=window.YIC;if(!Y)return;
  const D=Y.D||{},PX=D.products||{},A=asteroids(),me=++run;
  if(!A.length){m.innerHTML='<div class="note">No asteroids found for this wallet.</div>';return}
  /* Mark, 29 Oct: pick a rock first – nothing is planned until one is chosen (a rock in the top box counts) */
  {const s=document.getElementById('ast'),v=s&&s.value!==''?(Y.asts[+s.value]||{}).id:null;if(v&&A.find(a=>a.id===v)){S.ast=v;S.picked=true}else if(!(S.picked&&A.find(a=>a.id===S.ast&&a.i===null)))S.picked=false}
  if(!S.picked){const PM0=S.mode==='prod';
    m.innerHTML='<style>'+CSS+'#bpw .bp-need{flex-direction:column;align-items:center;text-align:center;gap:10px;padding:18px 4px}#bpw .bp-need select{font-size:17px;padding:8px 12px;border:2px solid #ffd24a;box-shadow:0 0 16px -2px #ffd24a;border-radius:8px;min-width:0!important}#bpw .bp-need b{font-size:18px;color:#ffd24a}</style><div id="bpw"><div class="bp-bar bp-need"><b>👉 First, pick the rock you want to '+(PM0?'make things on':'build on')+'</b><select id="bpA"><option value="">– Pick a rock –</option>'+A.map(a=>'<option value="'+a.id+'">'+esc(a.name)+'</option>').join('')+'</select><span class="a">Everything below is worked out for that rock: its stock, what it can mine and the buildings on it.</span></div></div>';
    m.querySelector('#bpA').onchange=e=>{if(!e.target.value)return;const a=A.find(x=>x.id===+e.target.value),box=document.getElementById('ast');S.ast=a.id;S.picked=true;
      /* rock is in the top box: set that one (its change redraws the planner) – only one rock picker on screen (Mark) */
      if(a.i!==null&&box){box.value=String(a.i);box.dispatchEvent(new Event('change',{bubbles:true}))}else drawBuildPlan(m)};return}
  if(S.ast===null||!A.find(a=>a.id===S.ast)){const s=document.getElementById('ast'),v=s&&s.value!==''?(Y.asts[+s.value]||{}).id:null;S.ast=v||A[0].id}
  const here=A.find(a=>a.id===S.ast),stk=here.i===null?{}:(Y.tot[here.i]||{});
  const isCnt=id=>!!(PX[id]&&PX[id][3]),kgOf=(id,n)=>n*((PX[id]&&PX[id][2])||1000)/1000;
  const amt=(id,n)=>isCnt(id)?Math.round(n).toLocaleString():tkg(kgOf(id,n));
  const nm=id=>(PX[id]&&PX[id][0])||('Product '+id);
  const plur=(n,b)=>n>1?n+' '+(/y$/.test(b)?b.slice(0,-1)+'ies':b+'s'):(n+' '+b);
  let [bName,inp]=BL[S.bld],N=Math.max(1,Math.min(999,Math.round(S.n)||1)),bLab=N>1?N+' '+(/y$/.test(bName)?bName.slice(0,-1)+'ies':bName+'s'):bName;
  /* build order: what you usually need first */
  const BORD=[2,1,10,3,5,7,9,6,4,8],bKeys=Object.keys(BL).sort((x,y)=>{const i=BORD.indexOf(+x),j=BORD.indexOf(+y);return(i<0?99:i)-(j<0?99:j)});
  {const sel=bKeys.filter(k=>(S.cnt[k]||0)>0);inp={};sel.forEach(k=>{const c=S.cnt[k];for(const id in BL[k][1])inp[id]=(inp[id]||0)+BL[k][1][id]*c});N=1;
    bName=sel.length===1?BL[sel[0]][0]:(sel.some(isShip)?'things':'buildings');bLab=sel.map(k=>plur(S.cnt[k],BL[k][0])).join(', ')||'nothing yet'}
  window.YICBPNOW=Object.keys(inp).length?{ast:S.ast,inp:Object.assign({},inp),lab:bLab}:null; /* 🛒 Shopping list (test, 5 Dec 2026): what the Construction planner has picked right now */
  /* 🏗️ My planned sites (LIVE 5 Dec 2026, tested on ?beta=1 – Mark; built 2 Dec): every planned site on this rock – what its building needs,
     less what's already been delivered to the site – added up into one list (then the planner works as normal) */
  const PSB=true;let PSL=null;
  if(PSB&&S.ps&&S.mode!=="prod"){const now=Date.now()/1000;
    PSL=(D.allB||[]).filter(b=>{const B=b.Building;return B&&B.status===1&&BLDS[B.buildingType]&&(((b.Location||{}).locations||[]).find(x=>x.label===3)||{}).id===S.ast}).map(b=>{
      const bt=b.Building.buildingType,req=BLDS[bt][1],got={},left={};let tn=0,td=0;
      (b.Inventories||[]).forEach(i=>(i.contents||[]).forEach(c=>{if(c.amount)got[c.product]=(got[c.product]||0)+c.amount}));
      for(const id in req){const l=Math.max(0,req[id]-(got[id]||0));if(l>0)left[id]=l;tn+=kgOf(id,req[id]);td+=kgOf(id,Math.min(req[id],got[id]||0))}
      const lt=(((b.Location||{}).locations||[]).find(x=>x.label===4)||{}).id,pa=b.Building.plannedAt||0;
      return{b,bt,name:(b.Name&&b.Name.name)||(BLDS[bt][0]+' #'+b.id),lot:lt?Math.floor(lt/4294967296):0,left,pct:tn?td/tn:1,exp:pa?pa+172800:0,now}})
      .sort((x,y)=>BLDS[x.bt][0].localeCompare(BLDS[y.bt][0])||x.lot-y.lot);
    inp={};PSL.forEach(s=>{for(const id in s.left)inp[id]=(inp[id]||0)+s.left[id]});N=1;bName='planned sites';
    bLab=PSL.length+' planned site'+(PSL.length!==1?'s':'')}
  const PM=S.mode==='prod';let ppHTML='',PR=null;
  if(PM){if(!PTABS.includes(S.ptab))S.ptab=1;const PL=Object.keys(MK).filter(id=>PX[id]&&MK[id].some(r=>r[1]===S.ptab)).sort((a,b)=>nm(a).localeCompare(nm(b)));
    if(!PL.includes(String(S.prod)))S.prod=PL[0];const RS=MK[S.prod].filter(r=>r[1]===S.ptab);if(!(S.rec<RS.length))S.rec=0;PR=RS[S.rec];
    const cnt=isCnt(S.prod),g=(PX[S.prod]&&PX[S.prod][2])||1000,UF={kg:0.001,t:1,kt:1000},want=cnt?Math.max(1,Math.round(S.amt)||1):Math.max(1e-6,(+S.amt||0)*(UF[S.unit]||1))*1e6/g,runs=want/PR[3];
    inp={};for(const id in PR[2]){const back=(PR[4]&&PR[4][id])||0,q=Math.max(PR[2][id],(PR[2][id]-back)*runs);inp[id]=back?q:PR[2][id]*runs}N=1;
    bName=nm(S.prod);bLab=(cnt?Math.round(want).toLocaleString()+' × ':tkg(want*g/1000)+' ')+nm(S.prod);
    ppHTML='<div class="bp-pp"><div class="bp-tabs">'+PTABS.map(t=>'<button type="button" class="bp-tab'+(t===S.ptab?' on':'')+'" data-pt="'+t+'">'+PTYPE[t]+'</button>').join('')+'</div>'+
      'Make <input id="ppA" type="number" min="0" step="any" value="'+esc(S.amt)+'"> '+(cnt?'×':'<select id="ppU">'+['kg','t','kt'].map(u=>'<option'+(u===S.unit?' selected':'')+'>'+u+'</option>').join('')+'</select> of')+' <select id="ppP">'+PL.map(id=>'<option value="'+id+'"'+(id===String(S.prod)?' selected':'')+'>'+esc(nm(id))+'</option>').join('')+'</select>'+
      (RS.length>1?' using <select id="ppR">'+RS.map((r,i)=>'<option value="'+i+'"'+(i===S.rec?' selected':'')+'>'+esc(r[0])+'</option>').join('')+'</select>':' <span class="a">('+esc(PR[0])+')</span>')+'</div>'}
  if(window.YICSTKCSS)window.YICSTKCSS(); // 🗒️ Sticky button – LIVE 29 Nov 2026 (tested on ?beta=1 – Mark)
  const pickHTML=PM?ppHTML:'<div class="bp-pick">'+bKeys.map(k=>{const c=S.cnt[k]||0;return'<label class="bp-pk'+(c?' on':'')+'"><img src="'+(isShip(k)?'shipimg.php?t='+k.slice(1)+'&v=1&s=1':'bimg.php?t='+k)+'" alt="" data-hide><span>'+esc(BL[k][0])+'</span>'+('<!--bpb'+k+'-->')+'<input type="number" min="0" max="999" value="'+c+'" data-b="'+k+'"></label>'}).join('')+'<button id="bpCalc" type="button">Calculate</button>'+'<button id="bpClr" type="button">Clear all</button>'+(PSB?'<button id="bpPS" type="button" title="Add up what all your planned sites on this rock still need" style="'+(S.ps?'border:2px solid #ffd24a;color:#ffd24a':'')+'">🏗️ My planned sites'+(S.ps?' ✓':'')+'</button>':'')+(('<button id="bpStk" class="yic-stkl" type="button" title="Put this plan on Skippys Sticky Wall (Captain\'s log on the Bridge)">🗒️ Sticky</button>'))+'</div>';
  const rows=Object.keys(inp).map(id=>{const need=inp[id]*N,have=stk[id]||0,short=Math.max(0,need-have);
    const others=A.filter(a=>a.id!==S.ast&&a.i!==null&&(Y.tot[a.i]||{})[id]>0).map(a=>({a,have:Y.tot[a.i][id]}));
    return{id,need,have,short,others}}).sort((x,y)=>(y.short>0)-(x.short>0)||nm(x.id).localeCompare(nm(y.id)));
  /* FIX (Mark 30 Nov – LIVE 30 Nov 2026): the plan used this rock's stock twice – once in "Still needed", then again to cover it
     (10 kt Steel on TRCS CMS: 5.8 t Calcium on hand 'covered' the 4.2 t still needed, so Make it here? said No and Fly in said Nothing).
     stkR = what's left once the table's own materials have taken their share. */
  const DBLFIX=true,stkR=DBLFIX?{...stk}:stk;if(DBLFIX)rows.forEach(r=>{stkR[r.id]=Math.max(0,(stkR[r.id]||0)-Math.min(r.have,r.need))});
  /* None of your asteroids has it: look one step back in the chain, at what makes it, on the asteroid you're building on */
  
  /* Full chain: make the missing materials on this asteroid as far as possible, down to raw resources */
  const own=(D.owned||[]).find(a=>a.id===S.ast),cel=own&&own.Celestial||{},spec=(Y.SPEC||{})[cel.celestialType],
    scanned=(cel.scanStatus||0)>=4&&cel.abundances,ab=scanned&&Y.astAbund?Y.astAbund(cel.abundances):null;
  const canMine=r=>ab?(ab[r]||0)>0:spec?spec[1].includes(+r):false;
  /* Expand items down the chain on one asteroid: its stock first, then make (recipe needing least flown in), raws mined if it can */
  const expand=(stk0,canMine,items,ucost={},away0=null)=>{
  const busy={};let hit=false,calls=0;
  const awayOK=id=>away0&&+id<=22&&!canMine(id)&&!!away0[id];
  const cost=(id,dep)=>{ /* fly-in kg per unit, if made here the cheapest way; results that ran into a loop aren't remembered */
    if(id in ucost)return ucost[id];if(awayOK(id))return ucost[id]=kgOf(id,1)*1e-5;if(+id<=22)return ucost[id]=canMine(id)?kgOf(id,1)*1e-4:kgOf(id,1);
    if(busy[id]){hit=true;return kgOf(id,1)*1e3}
    if(dep>14||!MK[id]||++calls>200000)return kgOf(id,1)*1e3;
    const outer=hit;hit=false;busy[id]=1;
    let best=Infinity,pick=null;for(const R of MK[id]){let c=0;for(const k in R[2])c+=R[2][k]/R[3]*cost(k,dep+1);if(c<best){best=c;pick=R}}
    busy[id]=0;const v=pick?best:kgOf(id,1)*1e3;if(!hit){ucost[id]=v}hit=outer||hit;return v};
  const pickR=(id,stack)=>{let best=Infinity,pick=null;for(const R of MK[id]||[]){if(Object.keys(R[2]).some(k=>k===String(id)||stack.includes(k)))continue;
    let c=0;for(const k in R[2])c+=R[2][k]/R[3]*cost(k,0);if(c<best){best=c;pick=R}}return pick};
  const USED={},pool={...stk0},fly={},mine={},fac={},made={};
  const want=(id,q,dep,stack)=>{id=String(id);const t=Math.min(pool[id]||0,q);if(t>0){pool[id]-=t;q-=t}if(q<=1e-9)return;
    if(+id<=22){(canMine(id)?mine:fly)[id]=((canMine(id)?mine:fly)[id]||0)+q;return}
    const R=pickR(id,stack);
    if(!R||dep>14){fly[id]=(fly[id]||0)+q;return}
    made[id]=(made[id]||0)+q;USED[id]=R;fac[R[1]]=1;
    for(const k in R[4])if(k!==String(id))pool[k]=(pool[k]||0)+R[4][k]*q/R[3]; /* by-products (e.g. a catalyst coming back) go into the pool first */
    for(const k in R[2])want(k,R[2][k]*q/R[3],dep+1,[...stack,id])};
  items.forEach(([id,q])=>want(id,q,0,[]));
  return{USED,pool,fly,mine,fac,made}};
  const myFac=(t,aid=S.ast)=>(D.allB||[]).filter(b=>b.Building&&b.Building.buildingType===FBT[t]&&b.Building.status===3&&(((b.Location||{}).locations||[]).find(x=>x.label===3)||{}).id===aid).length;
  /* materials your other asteroids hold but that can be made fully here (own stock + mining, facilities you already have) are made here instead of flown in */
  const AWAY={};{A.forEach(a=>{if(a.id===S.ast||a.i===null)return;const t=Y.tot[a.i]||{};for(let k=1;k<=22;k++)if((t[k]||0)>=1000)AWAY[k]=1});
    (D.owned||[]).forEach(a=>{if(a.id===S.ast)return;const c=a.Celestial||{},ab2=(c.scanStatus||0)>=4&&c.abundances&&Y.astAbund?Y.astAbund(c.abundances):null,sp=(Y.SPEC||{})[c.celestialType];for(let k=1;k<=22;k++)if(ab2?(ab2[k]||0)>0:sp&&sp[1].includes(k))AWAY[k]=1})}
  const UC1={},AW=AWAY;
  const ucOK=UC1,vis=(o,k)=>isCnt(k)?o[k]>=0.5:kgOf(k,o[k])>=0.5;
  /* LIVE 14 Nov 2026 (Mark): a raw this rock can mine is mined here, not flown in because another rock holds some (SO2 on TRCS Leisure Potato) */
  const makeOK=r=>{if(+r.id<=22&&canMine(r.id))return true;const E=expand(stkR,canMine,[[r.id,r.short]],ucOK,AW);return!!E.USED[r.id]&&!Object.keys(E.fly).some(k=>vis(E.fly,k))&&Object.keys(E.fac).every(t=>myFac(t))};
  /* what each building needs for ONE of it on this asteroid */
  const ucB={},canBadge=k=>{const need=BL[k][1],dd=isShip(k)&&!myFac(5);const sh=Object.keys(need).map(id=>[id,Math.max(0,need[id]-(stk[id]||0))]).filter(x=>x[1]>0);
    if(!sh.length&&!dd){const n=Math.min(...Object.keys(need).map(id=>Math.floor((stk[id]||0)/need[id])));return'<em class="bp-cb ok">✓ Stock for '+n.toLocaleString()+'</em>'}
    const E=expand(stk,canMine,sh,ucB),fl=Object.keys(E.fly).filter(x=>vis(E.fly,x)),nf=Object.keys(E.fac).filter(t=>!myFac(t));if(dd&&!nf.includes('5'))nf.push('5');
    if(fl.length)return'<em class="bp-cb fl" title="Fly in: '+esc(fl.map(k=>{const t=window.YICSRCTXT?window.YICSRCTXT(k,E.fly[k],S.ast):'';return nm(k)+(t?' ('+t.replace(/&#(\d+);/g,(x,n)=>String.fromCharCode(n))+')':'')}).join(', '))+'">✈ Fly some in</em>';
    if(nf.length)return'<em class="bp-cb pt" title="Needs '+esc(nf.map(t=>PTYPE[t]).join(' and '))+' here">⚒ Needs '+esc(nf.map(t=>PTYPE[t]).join(' + '))+'</em>';
    return'<em class="bp-cb mk bp-go" role="button" tabindex="0" data-go="'+k+'" title="Open in The SkippyChain (new tab)">⚒ Make it here ↗</em>'};
  /* NFC (community idea, Mark 15 Nov 2026 – now live): something none of your rocks has is only followed down to
     raw materials if this rock has the buildings to make it (Habitation Modules on Zolex with no Shipyard were turned into
     raws to fly in). Otherwise it's flagged as missing – buy it, or make it on a rock that can. */
  const facNeed=r=>{const E=expand(stkR,canMine,[[r.id,r.short]],UC1,AW);return E.USED[r.id]?Object.keys(E.fac).filter(t=>!myFac(t)):null};
  /* Mark (21:32): keep the option to fly in the raw materials anyway (S.rawAny – a button in the Missing box) */
  const chainRows=rows.filter(r=>r.short&&(!S.rawAny?((!r.others.length&&(facNeed(r)||[1]).length===0)||makeOK(r)):(!r.others.length||makeOK(r))));
  const missRows=rows.filter(r=>r.short&&!r.others.length&&(!chainRows.includes(r)||(S.rawAny&&(facNeed(r)||[1]).length)));
  const EX=expand(stkR,canMine,chainRows.map(r=>[r.id,r.short]),UC1,AW),{USED,pool,fly,mine,fac,made}=EX;if(PM)fac[PR[1]]=1;else if(Object.keys(S.cnt).some(k=>isShip(k)&&S.cnt[k]>0))fac[5]=1;
  /* materials your other asteroids hold: fly those in as they are */
  const shortRows=rows.filter(r=>r.short);
    shortRows.filter(r=>r.others.length&&!chainRows.includes(r)).forEach(r=>{const t=Math.min(pool[r.id]||0,r.short);pool[r.id]=(pool[r.id]||0)-t;if(r.short-t>0)fly[r.id]=(fly[r.id]||0)+r.short-t});
  /* Make it here? – can a missing material be made on this asteroid from its own stock + mining (TEST) */
  /* 🏭 Make it in the Hub › link on a ✓ Yes (Mark 30 Nov – LIVE 30 Nov 2026) – ?dock=1&mk=&q=(kg)&rock= opens Production filled in (dock.js start) */
  const ucMH=UC1;
  const makeHere=r=>{if(!r.short)return'';const E=expand(stkR,canMine,[[r.id,r.short]],ucMH,AW),R=E.USED[r.id];
    if(!R)return'<span class="none">✗ No</span> <span class="a">– no way to make it here</span>';
    const fl=Object.keys(E.fly).filter(k=>isCnt(k)?E.fly[k]>=0.5:kgOf(k,E.fly[k])>=0.5).sort((x,y)=>kgOf(y,E.fly[y])-kgOf(x,E.fly[x]));
    const fc=Object.keys(E.fac).map(t=>'<span class="'+(myFac(t)?'ok':'none')+'">'+(myFac(t)?'✓ ':'✗ ')+esc(PTYPE[t])+'</span>').join(', ');
    const mn=Object.keys(E.mine).sort((x,y)=>kgOf(y,E.mine[y])-kgOf(x,E.mine[x]));
    const how='<div class="a">'+esc(R[0])+' · '+fc+(mn.length?' · mine '+mn.slice(0,3).map(k=>esc(nm(k))).join(', ')+(mn.length>3?' …':''):'')+'</div>';
    return fl.length?'<span class="part">◐ Partly</span> – fly in '+fl.slice(0,3).map(k=>{const t=window.YICSRCTXT?window.YICSRCTXT(k,E.fly[k],S.ast):'';return'<b>'+esc(nm(k))+'</b>'+(t?' <span class="a">('+t+')</span>':'')}).join(', ')+(fl.length>3?' +'+(fl.length-3)+' more':'')+how
      :'<span class="ok">✓ Yes</span>'+(DBLFIX&&!Object.keys(E.fac).some(t=>!myFac(t))?' <a class="bp-hub" href="'+esc(location.pathname+(/[?&]beta=1\b/.test(location.search)?'?beta=1&':'?')+'dock=1&mk='+(+r.id)+'&q='+Math.ceil(isCnt(r.id)?r.short:kgOf(r.id,r.short))+'&rock='+encodeURIComponent(here.name))+'" title="Opens Production in the Logistics Hub with this filled in – nothing is sent to the game until you approve" style="margin-left:6px;color:#ffb547;font-weight:bold;text-decoration:none;white-space:nowrap">🏭 Make it in the Hub ›</a>':'')+(Object.keys(E.fac).some(t=>!myFac(t))?' <span class="part">– once you have a '+Object.keys(E.fac).filter(t=>!myFac(t)).map(t=>esc(PTYPE[t])).join(' and ')+' here</span>':'')+how};
  const mineOn=(a,r)=>{const c=a.Celestial||{},sc=(c.scanStatus||0)>=4&&c.abundances;if(sc&&Y.astAbund)return (Y.astAbund(c.abundances)[r]||0)>0;const sp=(Y.SPEC||{})[c.celestialType];return!!(sp&&sp[1].includes(+r))};
  /* HLP: can rock c make q of k – fully (own stock + mining), or with the missing ingredients flown in from your other rocks? */
  const RK=A.filter(a=>a.id!==S.ast).map(a=>({id:a.id,name:a.name,i:a.i,o:(D.owned||[]).find(x=>x.id===a.id)}));
  const stkOf=c=>c.i===null?{}:(Y.tot[c.i]||{}),mnF=c=>r=>c.o?mineOn(c.o,r):false;
  const awFor=c=>{if(c.aw)return c.aw;const w={};RK.forEach(d=>{if(d.id===c.id)return;const t=stkOf(d);for(let k=1;k<=22;k++)if((t[k]||0)>=1000||(d.o&&mineOn(d.o,k)))w[k]=1});return c.aw=w};
  const supFrom=(f,q,c)=>{let d=RK.find(x=>x.id!==c.id&&(stkOf(x)[f]||0)>=q*0.999);if(d)return{d,h:'stock'};
    if(+f<=22){d=RK.find(x=>x.id!==c.id&&x.o&&mineOn(x.o,f));if(d)return{d,h:'mine'}}return null};
  const HC={},canOn=(c,k,q)=>{const key=c.id+'|'+k+'|'+q;if(key in HC)return HC[key];const stk0=stkOf(c),kg=kgOf(k,q);
    const visF=E=>Object.keys(E.fly).filter(f=>isCnt(f)?E.fly[f]>=0.5:kgOf(f,E.fly[f])>=0.5);
    const E=expand(stk0,mnF(c),[[k,q]],c.uc||(c.uc={}));let left=0;for(const f in E.fly)left+=kgOf(f,E.fly[f]);
    if(left<=Math.max(0.5,kg*0.001))return HC[key]={how:(stk0[k]||0)>=q-1e-9?'stock':+k<=22?'mine':'make',R:E.USED[k],fac:Object.keys(E.fac)};
    
    const tryE=X=>{if(!X.USED[k])return null;const need=[];for(const f of visF(X)){const s2=supFrom(f,X.fly[f],c);if(!s2)return null;need.push({k:f,q:X.fly[f],d:s2.d,h:s2.h})}
      return{how:'help',R:X.USED[k],fac:Object.keys(X.fac),need:need.sort((x,y)=>kgOf(y.k,y.q)-kgOf(x.k,x.q)),hk:need.reduce((t,n)=>t+kgOf(n.k,n.q),0)}};
    /* the plain way first; if that needs something none of your rocks has, try again favouring raws your other rocks hold or mine */
    return HC[key]=tryE(E)||tryE(expand(stk0,mnF(c),[[k,q]],c.ucA||(c.ucA={}),awFor(c)))};
  const helpTxt=h=>'fly in '+h.need.map(n=>amt(n.k,n.q)+' <b>'+esc(nm(n.k))+'</b> from <b>'+esc(n.d.name)+'</b> ('+(n.h==='stock'?'in stock':'mine it')+')').join(', ');
  const near=(id,q)=>{const tkT=g=>window.YICwt(g/1000);
    const shipsAt=aid=>(D.ships||[]).filter(sh=>!sh.fl&&sh.dId===aid&&sh.capM>0).sort((x,y)=>(y.prop>0)-(x.prop>0)||(y.capM-y.useM)-(x.capM-x.useM));
    const shipTxt=sh=>'<b>'+esc(sh.name)+'</b>'+(window.GL?window.GL('/ship/'+sh.id,'Open this ship in the game'):'')+' ('+esc(sh.type)+', '+tkT(Math.max(0,sh.capM-sh.useM))+' free, '+(sh.prop>0?Math.round(sh.prop).toLocaleString()+' t propellant':'<span class="none">no propellant</span>')+')';
    const srcs=A.filter(a=>a.id!==S.ast&&a.i!==null&&(Y.tot[a.i]||{})[id]>0).map(a=>({a,have:Y.tot[a.i][id],sp:shipsAt(a.id)}));
    srcs.forEach(x=>{x.ready=x.sp.filter(sh=>sh.prop>0)});
    srcs.sort((x,y)=>(y.have>=q)-(x.have>=q)||(y.ready.length>0)-(x.ready.length>0)||y.have-x.have);
    const st=srcs.map(x=>'<b>'+esc(x.a.name)+'</b>'+(x.a.id?(window.GL?window.GL('/asteroids/'+x.a.id,'Open this asteroid in the game'):''):'')+' '+amt(id,x.have)+'<div class="bp-sh">'+(x.sp.length?'🚀 Ships there: '+x.sp.map(shipTxt).join(' · '):'<span class="a">🚀 No cargo ship of yours there right now</span>')+'</div>');
    const mnA=+id<=22?(D.owned||[]).filter(a=>a.id!==S.ast&&mineOn(a,id)).map(a=>(a.Name&&a.Name.name)||('Asteroid #'+a.id)):[];
    const mn=mnA.map(n=>'<b>'+esc(n)+'</b>');
    const now=Date.now()/1000,when=t=>t?(t<=now?'arriving now':'arrives '+new Date(t*1000).toLocaleString('en-GB',{weekday:'short',day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})):'';
    const fls=(D.ships||[]).filter(sh=>sh.fl&&sh.cg&&sh.cg[id]>0).sort((x,y)=>(y.dId===S.ast)-(x.dId===S.ast)||x.arrT-y.arrT);
    const flH=fls.map(sh=>sh.dId===S.ast?'<div class="bp-fl to">✈ On its way here: <b>'+esc(sh.name)+'</b>'+(window.GL?window.GL('/ship/'+sh.id,'Open this ship in the game'):'')+' carrying '+amt(id,sh.cg[id])+' – '+when(sh.arrT)+'</div>':
      '<div class="bp-fl">✈ In flight: <b>'+esc(sh.name)+'</b>'+(window.GL?window.GL('/ship/'+sh.id,'Open this ship in the game'):'')+' carrying '+amt(id,sh.cg[id])+' to <b>'+esc(sh.ast||'?')+'</b> – '+when(sh.arrT)+'</div>').join('');
    /* the one best option, shown on the closed line */
    let mk=null;if(!(srcs[0]&&srcs[0].have>=q)){for(const c of RK){const r=canOn(c,id,q);if(r&&r.how!=='help'){mk={c,r};break}if(r&&(!mk||r.hk<mk.r.hk))mk={c,r}}} /* a rock that can do it alone, else the one needing least flown in */
    const mkTxt=mk?'⚒ make it on <b>'+esc(mk.c.name)+'</b>'+(mk.r.how==='help'?' – '+helpTxt(mk.r):''):'';
    const here2=fls.find(sh=>sh.dId===S.ast),b=srcs[0];let best;
    if(here2)best='<span class="ok">✈ on its way here on <b>'+esc(here2.name)+'</b>, '+when(here2.arrT)+'</span>';
    else if(b&&b.have>=q)best='<span class="ok">from <b>'+esc(b.a.name)+'</b></span>'+(b.ready.length?' <span class="bp-shb">· 🚀 '+esc(b.ready[0].name)+' ready</span>':' <span class="a">· no ship ready there</span>');
    else if(mnA.length)best='<span class="bp-mn">⛏ mine it on <b>'+esc(mnA[0])+'</b></span>';
    else if(mk)best='<span class="part">'+mkTxt+'</span>';
    else if(b)best='<span class="'+(b.have>=q?'ok':'part')+'">from <b>'+esc(b.a.name)+'</b>'+(b.have>=q?'':' (has '+amt(id,b.have)+')')+'</span>'+(b.ready.length?' <span class="bp-shb">· 🚀 '+esc(b.ready[0].name)+' ready</span>':' <span class="a">· no ship ready there</span>');
    else if(mnA.length)best='<span class="bp-mn">⛏ mine it on <b>'+esc(mnA[0])+'</b></span>';
    else best='<span class="none">none of your asteroids has it</span>';
    const more=fls.length+srcs.length+(mn.length?1:0)+(mk?1:0);
    return{best,more,detail:'<div class="bp-src">'+flH+st.map(x=>'<div class="ok">📦 In stock on '+x+'</div>').join('')+(mn.length?'<div class="bp-mn">⛏ Can be mined on '+mn.join(', ')+'</div>':'')+(mk?'<div class="part">'+mkTxt+' <span class="a">('+esc(mk.r.R?mk.r.R[0]:'')+')</span></div>':'')+'</div>'}};
  const flyList=o=>Object.keys(o).filter(k=>isCnt(k)?o[k]>=0.5:kgOf(k,o[k])>=0.5).sort((x,y)=>kgOf(y,o[y])-kgOf(x,o[x])).map(k=>{const n=near(k,o[k]);
    const w='<span class="bp-w">'+amt(k,o[k])+'</span><b class="bp-nm">'+esc(nm(k))+'</b> ';
    return n.more?'<details class="bp-it"><summary>'+w+n.best+'</summary>'+n.detail+'</details>':'<div class="bp-it">'+w+n.best+'</div>'}).join('');
  const lst=(o,f)=>Object.keys(o).filter(k=>isCnt(k)?o[k]>=0.5:kgOf(k,o[k])>=0.5).sort((x,y)=>kgOf(y,o[y])-kgOf(x,o[x])).map(k=>'<div style="margin-top:6px">'+amt(k,o[k])+' <b>'+esc(nm(k))+'</b>'+(f?f(k):'')+'</div>').join('');
  /* Fewest flights: which of your asteroids could supply each fly-in item – from stock, by mining, or by making it there – then the fewest asteroids that cover the most */
  const planCalc=()=>{
    const its=Object.keys(fly).filter(k=>isCnt(k)?fly[k]>=0.5:kgOf(k,fly[k])>=0.5).map(k=>({k,q:fly[k],kg:kgOf(k,fly[k])}));if(!its.length)return'';
    const seen={},C=[];A.forEach(a=>{if(a.id===S.ast)return;seen[a.id]=1;C.push({id:a.id,name:a.name,i:a.i,o:(D.owned||[]).find(x=>x.id===a.id)})});
    C.forEach(c=>{const rk=RK.find(x=>x.id===c.id)||c;c.can={};its.forEach(it=>{const r=canOn(rk,it.k,it.q);if(r)c.can[it.k]=r})});
    let left=its.slice();const pick=[];
    /* first only rocks that can do it on their own; then (HLP) rocks that need some ingredients flown in */
    for(const ph of [0,1])while(left.length){const ok=(c,it)=>c.can[it.k]&&(ph||c.can[it.k].how!=='help');let b=null,bn=0,bkg=0,bhk=Infinity;C.forEach(c=>{if(pick.includes(c)&&!ph)return;const got=left.filter(it=>ok(c,it));const hk=got.reduce((t,it)=>t+(c.can[it.k].hk||0),0);const n=got.length,kg=got.reduce((s,it)=>s+it.kg,0);if(n>bn||(n===bn&&n&&(hk<bhk||(hk===bhk&&kg>bkg)))){b=c;bn=n;bkg=kg;bhk=hk}});
      if(!b)break;const tk=left.filter(it=>ok(b,it));b.take=(b.take||[]).concat(tk);left=left.filter(it=>!ok(b,it));if(!pick.includes(b))pick.push(b)}
    /* HLP: flights to bring the helper ingredients to the rock that makes it */
    const legs={};pick.forEach(c=>c.take.forEach(it=>{const h=c.can[it.k];if(h.how!=='help')return;h.need.forEach(n=>{const key=n.d.id+'>'+c.id;legs[key]=(legs[key]||0)+kgOf(n.k,n.q)})}));
    const trips=kg=>Math.max(1,Math.ceil(kg/2e6)),htr=kg=>Math.max(1,Math.ceil(kg/12e6));
    const totLT=pick.reduce((s,c)=>s+trips(c.take.reduce((x,it)=>x+it.kg,0)),0)+Object.values(legs).reduce((s,kg)=>s+trips(kg),0),totHT=pick.reduce((s,c)=>s+htr(c.take.reduce((x,it)=>x+it.kg,0)),0)+Object.values(legs).reduce((s,kg)=>s+htr(kg),0);
    const ready=aid=>(D.ships||[]).filter(sh=>!sh.fl&&sh.dId===aid&&sh.capM>0&&sh.prop>0).sort((x,y)=>(y.capM-y.useM)-(x.capM-x.useM));
    const howTxt=(c,it)=>{const h=c.can[it.k];if(h.how==='help')return'<span class="part">make it there</span> <span class="a">('+esc(h.R?h.R[0]:'')+' · '+h.fac.map(t=>(myFac(t,c.id)?'✓ ':'✗ ')+esc(PTYPE[t])).join(', ')+')</span><div class="a">– '+helpTxt(h)+'</div>';if(h.how==='stock')return'<span class="ok">in stock</span>';if(h.how==='mine')return'<span class="bp-mn">mine it there</span>';
      return'<span class="part">make it there</span> <span class="a">('+esc(h.R?h.R[0]:'')+' · '+h.fac.map(t=>(myFac(t,c.id)?'✓ ':'✗ ')+esc(PTYPE[t])).join(', ')+')</span>'};
    const posN=pick.filter(c=>!ready(c.id).length).length;
    /* Fleet (community idea, Mark 15 Nov – now live): tick several of the ships parked at a pick-up rock; the load is
       shared so each ship carries about the same weight (a ship with less room takes what fits, the others share the rest) */
    const fleetHTML=(c,kg)=>{const rd=ready(c.id);if(rd.length<2)return'';
      S.fleet=S.fleet||{};let sel=(S.fleet[c.id]||[rd[0].id]).filter(id=>rd.some(sh=>sh.id===id));if(!sel.length)sel=[rd[0].id];S.fleet[c.id]=sel;
      const fl=rd.filter(sh=>sel.includes(sh.id)).map(sh=>({sh,g:Math.max(0,(sh.capM-sh.useM)*0.995)/1000,t:0}));
      const cap=fl.reduce((t,f)=>t+f.g,0),tr=cap>0?Math.max(1,Math.ceil(kg/cap)):0,per=tr?kg/tr:0;
      let rest=per,open=fl.slice();while(rest>1e-6&&open.length){const each=rest/open.length,sm=open.filter(f=>f.g-f.t<=each);if(sm.length){sm.forEach(f=>{rest-=f.g-f.t;f.t=f.g});open=open.filter(f=>!sm.includes(f))}else{open.forEach(f=>{f.t+=each});rest=0}}
      return'<div class="bp-fleet" style="margin:8px 0 4px;padding:8px 10px;border:1px solid #2a3648;border-radius:8px"><div class="a" style="margin-bottom:4px">🚀 Ships parked at '+esc(c.name)+' – tick several to share the load (about the same weight each):</div>'+
        rd.map(sh=>{const f=fl.find(x=>x.sh.id===sh.id),pc=Math.round(Math.max(sh.useM/sh.capM,sh.useV/sh.capV)*100);return'<label style="display:flex;gap:8px;align-items:center;padding:2px 0;cursor:pointer"><input type="checkbox" data-bpfl="'+c.id+':'+sh.id+'"'+(f?' checked':'')+'><b>'+esc(sh.name)+'</b> <span class="a">'+esc(sh.type||'')+(pc?' · '+pc+'% loaded':'')+' · '+tkg(Math.max(0,sh.capM-sh.useM)/1000)+' free</span>'+(f?' <span class="ok" style="margin-left:auto">'+tkg(f.t)+(tr>1?' per trip':'')+'</span>':'')+'</label>'}).join('')+
        (tr?'<div class="a" style="margin-top:4px">'+(tr>1?'<b>'+tr+' trips</b> with these ships – ':'One trip – ')+tkg(per)+' a trip in all.</div>':'<div class="none">The ticked ships are full.</div>')+'</div>'};
    return'<div class="bp-plan">'+'<div id="bpFirst"></div>'+'<div class="bp-ps"'+' style="display:none"'+'>'+(pick.length?'Fly from <b>'+pick.length+'</b> asteroid'+(pick.length>1?'s':'')+' · about <b>'+totLT+'</b> Light Transport trip'+(totLT>1?'s':'')+' (or '+totHT+' by Heavy Transport)'+(posN?' + <b>'+posN+'</b> flight'+(posN>1?'s':'')+' first to get a ship there':''):'None of your asteroids can supply these')+'</div>'+
      pick.map(c=>{const kg=c.take.reduce((x,it)=>x+it.kg,0),rd=ready(c.id);
        return'<details class="bp-it" open><summary><b>'+esc(c.name)+'</b> – '+c.take.length+' item'+(c.take.length>1?'s':'')+', '+tkg(kg)+' · '+trips(kg)+' LT trip'+(trips(kg)>1?'s':'')+(rd.length?' <span class="bp-shb">· 🚀 '+esc(rd[0].name)+' ready</span>':' <span class="a bp-pos" data-to="'+c.id+'" data-kg="'+kg+'">· no ship there – finding your nearest…</span>')+'</summary><div class="bp-src">'+
          c.take.map(it=>'<div>'+amt(it.k,it.q)+' <b>'+esc(nm(it.k))+'</b> – '+howTxt(c,it)+'</div>').join('')+fleetHTML(c,kg)+'</div></details>'}).join('')+
      (left.length?'<div class="none" style="margin-top:6px">Not available from any of your asteroids: '+left.map(it=>esc(nm(it.k))).join(', ')+'</div>':'')+
      (pick.length?'<div id="bpThen">'+pick.map(c=>{const kg=c.take.reduce((x,it)=>x+it.kg,0),rd=ready(c.id);return'<div class="bp-first bp-then" data-from="'+c.id+'" data-kg="'+kg+'" data-ship="'+(rd[0]?rd[0].id:'')+'">📦 Then send it from <b>'+esc(c.name)+'</b> to <b class="bp-dst">'+esc(here.name)+'</b> <span class="bp-ft">(working out…)</span></div>'}).join('')+'</div>':'')+
      '<div class="a" style="margin-top:6px">Trips = weight ÷ 2,000 t per Light Transport (12,000 t Heavy). "Make it there" means it can be made from that asteroid\'s own stock and mining; ✗ = you\'d need that facility there.</div></div>'};
  const planHTML=Object.keys(fly).length?'<div id="bpPlan" class="bp-plan"><span class="a">Working it out…</span></div>':'';
  const facList=Object.keys(fac).map(t=>{const n=myFac(t);return'<div class="'+(n?'ok':'none')+'">'+(n?'✓ ':'✗ ')+esc(PTYPE[t])+(n?' – you have '+n:' – none on '+esc(here.name))+'</div>'}).join('')||'<span class="a">None needed</span>';
  /* facilities you don't have here that would let you make a fly-in item on site instead (e.g. Bioreactor for Soil) */
  const could={};Object.keys(fly).forEach(k=>{if(+k<=22||!vis(fly,k))return;const E=expand(stkR,canMine,[[k,fly[k]]],ucOK);
    if(!E.USED[k]||Object.keys(E.fly).some(f=>vis(E.fly,f)))return;Object.keys(E.fac).filter(t=>!myFac(t)).forEach(t=>{(could[t]=could[t]||[]).push(nm(k))})});
  const facAll=facList+(Object.keys(could).length?'<div class="a" style="margin-top:6px">To make more here instead of flying it in:</div>'+Object.keys(could).map(t=>'<div class="part">✗ '+esc(PTYPE[t])+' – none on '+esc(here.name)+' <span class="a">· would let you make '+could[t].map(esc).join(', ')+' here</span></div>').join(''):'');
  /* 🗒️ WARNSTK (?beta=1 only, 31 Dec 2026 – Mark): the Fly in and Missing boxes as a tick list on Skippys Sticky Wall */
  const stkFly=l=>window.YICSTKFLY&&(window.__YICBETA||/[?&]beta=1/.test(location.search))?'<div style="margin-top:8px">'+window.YICSTKFLY(bLab,here.id,Object.fromEntries(l))+'</div>':'';
  const flyInner=Object.keys(fly).length?'<span class="none">Not on '+esc(here.name)+' and can\'t be mined or made there</span>'+flyList(fly)+stkFly(Object.keys(fly).filter(k=>vis(fly,k)).map(k=>[k,fly[k]])):'<span class="ok">✓ Nothing – it can all be mined or made here</span>';
  const flyBox='<div class="bp-plan">'+flyInner+'</div>';
  const chainHTML=!shortRows.length?'':'<h2 style="margin-top:4px">What you need for it on '+esc(here.name)+'</h2>'+
    '<div class="note" style="padding:0 0 8px">Uses your stock on '+esc(here.name)+' first. Materials your other asteroids hold are listed to fly in as they are. '+(chainRows.length?'For '+chainRows.map(r=>esc(nm(r.id))).join(', ')+' ('+'can\'t be had elsewhere, or can be made here with what you have'+') the chain is followed down to raw resources, picking the recipe that needs the least flown in.':'')+(own?(scanned?'':' This asteroid isn\'t resource-scanned yet, so "can mine" means its type can hold the resource.'):' This asteroid isn\'t yours, so its resources are unknown – all raws are listed as fly in.')+'</div>'+
    ('<div style="display:flex;flex-wrap:wrap;gap:16px"><div style="flex:1 1 320px;min-width:0">'+'<h2 style="margin-top:14px">🏭 Facilities you\'ll use</h2><div class="bp-plan">'+facAll+'</div>'+'</div><div style="flex:1 1 320px;min-width:0">'+'<h2 style="margin-top:14px">⛏ Mine here</h2><div class="bp-plan">'+(Object.keys(mine).length?lst(mine):'<span class="a">Nothing to mine here</span>')+'</div>'+'</div></div>')+
    ''+
    '<details style="margin:8px 0 6px"><summary class="a" style="cursor:pointer">Things you\'d make along the way ('+Object.keys(made).length+')</summary>'+lst(made,k=>' <span class="a">– '+esc(USED[k][0])+' ('+esc(PTYPE[USED[k][1]])+')</span>')+'</details>';
  const psHTML=()=>{if(!PSL||!PSL.length)return'';const tl=s=>!s.exp?'–':s.exp<=s.now?'<span class="none">expired</span>':Y.tLeft?esc(Y.tLeft(s.exp,s.now))+' left':'reserved';
    /* folded by default (Mark 5 Dec: 127 sites on one rock is very long); open/closed remembered while the page is open */
    if(!window.__bpPSL){window.__bpPSL=1;document.addEventListener('toggle',e=>{if(e.target&&e.target.id==='bpPSL')window.__bpPSO=e.target.open},true)}
    const rdy=PSL.filter(s=>!Object.keys(s.left).length).length,exl=PSL.filter(s=>s.exp&&s.exp<=s.now).length;
    return'<details id="bpPSL"'+(window.__bpPSO?' open':'')+' style="margin:4px 0 8px"><summary style="cursor:pointer"><h2 style="display:inline;margin:0">🏗️ Planned sites on '+esc(here.name)+' ('+PSL.length+')</h2> <span class="a">– '+rdy+' ready to build'+(exl?', <span class="none">'+exl+' expired</span>':'')+' · click to show or hide the list</span></summary><div class="wrap"><table><thead><tr><th>Site</th><th class="num">Lot</th><th class="num">Delivered</th><th>Reservation</th><th>Still to deliver</th></tr></thead><tbody>'+
    PSL.map(s=>{const L=Object.keys(s.left).sort((x,y)=>kgOf(y,s.left[y])-kgOf(x,s.left[x]));return'<tr><td><img src="bimg.php?t='+s.bt+'" alt="" data-hide>'+esc(s.name)+(window.GL?window.GL('/building/'+s.b.id,'Open this site in the game'):'')+(s.b.Name&&s.b.Name.name?' <span class="a">'+esc(BLDS[s.bt][0])+'</span>':'')+'</td><td class="num">'+(s.lot||'?')+'</td>'+
      '<td class="num"><span class="'+(s.pct>=0.9999?'ok':s.pct>0?'part':'none')+'">'+Math.floor(s.pct*100)+'%</span></td><td>'+tl(s)+'</td>'+
      '<td>'+(L.length?'<details><summary class="a" style="cursor:pointer">'+L.length+' material'+(L.length>1?'s':'')+'</summary>'+L.map(id=>'<div>'+amt(id,s.left[id])+' '+esc(nm(id))+'</div>').join('')+'</details>':'<span class="ok">✓ Ready to build</span>')+'</td></tr>'}).join('')+'</tbody></table></div></details>'};
  const done=rows.filter(r=>!r.short).length;
  let h='<style>'+CSS+TALCSS+PPCSS+'</style><div id="bpw">'+(here.i!==null?'':'<div class="bp-bar">'+(PM?'Make on':'Build on')+' <select id="bpA">'+A.map(a=>'<option value="'+a.id+'"'+(a.id===S.ast?' selected':'')+'>'+esc(a.name)+'</option>').join('')+'</select></div>')+pickHTML.replace(/<!--bpb(s?\d+)-->/g,(_,k)=>canBadge(k))+'<div id="bpStale" class="bp-stale" style="display:none">Counts changed – press <b>Calculate</b> to update the plan.</div>'+(PSL?psHTML():'')+((!Object.keys(inp).length)?'<div class="note" style="padding:6px 0">'+(PSL?(PSL.length?'<span class="ok">✓ All '+PSL.length+' planned site'+(PSL.length>1?'s':'')+' on '+esc(here.name)+' have everything delivered – ready to build.</span>':'No planned sites on '+esc(here.name)+'.'):PM?'Pick a product and how much you want.':'Set how many of each building you want to plan – everything is added up in one go.')+'</div></div>':
    
    '<div class="bp-hd">'+''+'<div class="bp-sum"><b>'+esc(bLab)+'</b> on <b>'+esc(here.name)+'</b>: '+
    (done===rows.length?'<span class="ok">✓ you have everything on this asteroid</span>':'<span class="'+(done?'part':'none')+'">'+done+' of '+rows.length+' materials covered here</span>')+'</div></div>');
  const MAT='<h2 style="margin-top:4px">Materials for '+esc(bLab)+'</h2><div class="wrap"><table><thead><tr><th>Material</th><th class="num">Needed</th><th class="num">On '+esc(here.name)+'</th><th class="num">Still needed</th>'+'<th>Make it here?</th>'+'</tr></thead><tbody>'+
    rows.map(r=>'<tr><td><img src="rimg.php?p='+r.id+'" alt="" data-hide>'+esc(nm(r.id))+'</td><td class="num">'+amt(r.id,r.need)+'</td>'+
      '<td class="num"><span class="'+(r.have>=r.need?'ok':r.have>0?'part':'none')+'">'+(r.have>0?amt(r.id,r.have):'None')+'</span></td>'+
      '<td class="num">'+(r.short?'<b>'+amt(r.id,r.short)+'</b>':'<span class="ok">✓</span>')+'</td>'+('<td class="bp-mh">'+makeHere(r)+'</td>')+'</tr>').join('')+'</tbody></table></div>';
  const FEW=(shortRows.length?(planHTML?'<div class="bp-r"><h2 style="margin-top:4px">🚀 Fewest flights</h2>'+planHTML+'</div>':''):'');
  /* NFC: what's needed first, then what's missing and can't be made here, then what to fly in */
  const MISS=missRows.length?'<div class="bp-miss" style="margin:14px 0;padding:10px 12px;border:1px solid #ffb54766;border-radius:8px;background:rgba(255,181,71,.06)"><h2 style="margin:0 0 6px;color:#ffb547">⚠ Missing – none of your rocks has it</h2>'+
    missRows.map(r=>{const nf=facNeed(r);return'<div style="margin:5px 0"><b>'+esc(nm(r.id))+'</b> '+amt(r.id,r.short)+' <span class="a">– '+(nf===null?'no way to make it here':'can\'t be made on '+esc(here.name)+': needs a '+nf.map(t=>esc(PTYPE[t])).join(' and ')+' here')+'. Buy it (Trade Deck › Where to buy), or make it on a rock that has '+(nf&&nf.length?'a '+nf.map(t=>esc(PTYPE[t])).join(' and '):'what it needs')+'.</span></div>'}).join('')+
    '<div style="margin-top:8px"><button type="button" class="bp-rawany" style="padding:5px 12px;border-radius:6px;border:1px solid #ffb547;background:#1d1709;color:#ffd28a;cursor:pointer;font-weight:bold">'+
    (S.rawAny?'✕ Don\'t fly in the raw materials':'✈ Fly in the raw materials anyway')+'</button> <span class="a">'+(S.rawAny?'Showing the raw materials to fly in below – you\'ll still need the building(s) above on '+esc(here.name)+' to make it.':'Adds the raw materials to the Fly in list, for when you\'ll build the missing building first.')+'</span></div>'+stkFly(missRows.map(r=>[r.id,r.short]))+'</div>':'';
  if(Object.keys(inp).length)h+=MAT+MISS+(shortRows.length?'<div class="bp-two" style="margin-top:14px"><div class="bp-l"><h2 style="margin-top:4px">✈ Fly in</h2>'+flyBox+'</div>'+FEW+'</div>':'')+chainHTML+'</div>';
  else if(Object.keys(inp).length)h+=(shortRows.length?'<div class="bp-two"><div class="bp-l"><h2 style="margin-top:4px">✈ Fly in</h2>'+flyBox+'</div>'+FEW+'</div><div style="margin-top:14px">'+MAT+'</div>'
    :'<div class="bp-two"><div class="bp-l">'+MAT+'</div>'+FEW+'</div>'+(shortRows.length?'<h2 style="margin-top:14px">✈ Fly in</h2>'+flyBox:''))+chainHTML+'</div>';
  m.innerHTML=h;
  {const rb=m.querySelector('.bp-rawany');if(rb)rb.onclick=()=>{S.rawAny=!S.rawAny;drawBuildPlan(m)}}
  if(planHTML)setTimeout(()=>{if(me!==run)return;const el=m.querySelector('#bpPlan');if(!el)return;let x='';try{x=planCalc()}catch(e){x='<div class="bp-plan a">Couldn\'t work out the flights</div>'}if(me===run&&el.isConnected){el.outerHTML=x;fillPos();
    m.querySelectorAll('[data-bpfl]').forEach(cb=>cb.onchange=()=>{const[c,sh]=cb.dataset.bpfl.split(':').map(Number);S.fleet=S.fleet||{};let a=(S.fleet[c]||[]).filter(x=>x!==sh);if(cb.checked)a.push(sh);S.fleet[c]=a;drawBuildPlan(m)})}},60);
  /* No ship at a source asteroid: find your nearest ready cargo ship and the flight to get it there first */
  const fillPos=()=>{const sp=[...m.querySelectorAll('.bp-pos')],th=[...m.querySelectorAll('.bp-then')];if(!sp.length&&!th.length)return;
    const cand=kg=>(D.ships||[]).filter(sh=>(sh.prop>0)&&sh.capM>0&&sh.dId&&(kg*1000<=sh.capM||sh.capM>5e7));
    const ids=[...new Set([S.ast,...sp.map(x=>+x.dataset.to),...th.map(x=>+x.dataset.from),...(D.ships||[]).filter(sh=>sh.dId).map(sh=>sh.dId)])].slice(0,200);
    Promise.all([fetch('orbits.php?ids='+ids.join(',')).then(r=>r.json()).catch(()=>({})),import('./travel.js?v='+(Y.VER||1))]).then(async([j,T])=>{
      const O=j.orbits||{},now=(Date.now()/1000-1609459200)/3600,AU=1.495978707e11;
      /* "Then send it": loaded flight from the source asteroid to the build asteroid with the chosen ship */
      /* crew engine bonus (exhaust velocity): crew aboard the ship, else the crew that controls it */
      const crewOf=sh=>{const cs=D.crewsRaw||[];return cs.find(c=>{const l=(c.Location&&c.Location.location)||{};return l.label===6&&l.id===sh.id&&((c.Crew&&c.Crew.roster)||[]).length})||cs.find(c=>c.id===sh.crewId)};
      const bon=sh=>{if(!T.exhaustBonus)return 1;const cr=crewOf(sh),mates=((cr&&cr.Crew&&cr.Crew.roster)||[]).map(id=>(D.crewmates||{})[id]).filter(Boolean);try{return mates.length?T.exhaustBonus(mates)||1:1}catch(e){return 1}};
      const bonTxt=sh=>{const b=bon(sh),cr=crewOf(sh);return ' · crew engine bonus <b>×'+b.toFixed(2)+'</b>'+(cr&&cr.Name&&cr.Name.name?' ('+esc(cr.Name.name)+')':'')};
      const thenOne=async ln=>{const ft=ln.querySelector('.bp-ft'),sh=(D.ships||[]).find(z=>String(z.id)===ln.dataset.ship),a=O[ln.dataset.from],b=O[S.ast];
        if(!sh){ft.textContent='(no ship chosen yet)';return}if(!a||!b){ft.textContent='(distance unknown)';return}
        const load=Math.min(+ln.dataset.kg,sh.capM/1000);let f=null;ft.textContent='(working out…)';
        /* NFC (Mark 15 Nov – now live): fuel slider (S.fuel 'pct' = S.fpc % of the tank) and the new refuel rule from Navigation:
           the build rock also counts as a refuel stop if it holds 1 t+ of propellant, sells it on the belt, or is Adalia Prime */
        const SH0=(T.SHIPS||{})[sh.st],pct=(S.fuel==='pct')&&SH0,full=(S.fuel==='full')&&SH0,P=full?SH0[2]/1000:pct?SH0[2]/1000*(S.fpc||100)/100:sh.prop*1000,dAst=(D.owned||[]).find(x=>x.id===S.ast)||{};
        const refHere=()=>{if(S.ast===1)return true;const a=A.find(x=>x.id===S.ast),n=a&&a.i!==null?((Y.tot[a.i]||{})[170]||0):0;if((Y.kg?Y.kg(170,n):n)>=1000)return true;
          const B=window.BELTDATA&&window.BELTDATA.data;return!!(B&&!B.err&&(B.orders||[]).some(o=>String(o[0])==='170'&&o[1]===2&&o[5]===S.ast&&o[2]>0))};
        const FIB=true,mk0=canMk(Y,D,dAst,'170',{}),/* fly-in check: the shared one in vendor/flyin.js (Mark 4 Dec 2026 – LIVE, tested on ?beta=1) */
          fly=FIB&&!mk0&&window.YICFLYIN?window.YICFLYIN(S.ast,'170',{skip:['170']}).fly:null,mk=mk0||!!(fly&&!fly.length),half=!mk&&!(refHere()),flyNm=fly&&fly.length?fly.map(nm).join(', '):'';
        try{f=await T.fastest(a.o,b.o,now,half?T.maxDeltaV(sh.st,sh.sv||1,bon(sh),load+P/2,P/2):T.maxDeltaV(sh.st,sh.sv||1,bon(sh),load,P),2000)}catch(e){}
        if(me!==run||!ln.isConnected)return;
        ln.querySelector('.bp-shn')||ft.insertAdjacentHTML('beforebegin','<span class="bp-shn"></span>');ln.querySelector('.bp-shn').innerHTML='on <b>'+esc(sh.name)+'</b>'+(window.GL?window.GL('/ship/'+sh.id,'Open this ship in the game'):'')+' ';
        {ft.innerHTML='('+(f?HW(f.tof):'out of range')+', carrying '+tkg(load)+', <select class="bp-fuel"><option value="full"'+(full?' selected':'')+'>full tank</option>'+('<option value="pct"'+(pct?' selected':'')+'>choose how much</option>')+'<option value="now"'+(full||pct?'':' selected')+'>propellant as it is now</option></select>'+
          (pct?' <input type="range" class="bp-fpc" min="5" max="100" step="5" value="'+(S.fpc||100)+'" style="vertical-align:middle;width:140px"> <b class="bp-fpcl">'+(S.fpc||100)+'% ('+tkg(P)+')</b>':'')+(half?', <b>½ fuel</b>':'')+')';
          const redo=()=>m.querySelectorAll('.bp-then').forEach(x=>{if(x.dataset.ship)thenOne(x)});
          ft.querySelector('.bp-fuel').onchange=e=>{S.fuel=e.target.value;if(S.fuel==='pct'&&!S.fpc)S.fpc=100;redo()};
          const rg=ft.querySelector('.bp-fpc');if(rg){rg.oninput=()=>{const l=ft.querySelector('.bp-fpcl');if(l)l.textContent=rg.value+'% ('+tkg(SH0[2]/1000*rg.value/100)+')'};rg.onchange=()=>{S.fpc=+rg.value;redo()}}}
        /* more detail: propellant this trip uses, or what it would take */
        let dl=ln.querySelector('.bp-tdet');if(!dl){dl=document.createElement('div');dl.className='bp-tdet';ln.appendChild(dl)}
        const SH=(T.SHIPS||{})[sh.st];if(!SH){dl.textContent='';return}
        const ve=3e4*bon(sh)*(1+((T.VARIANT_BONUS||{})[sh.sv]||0)),dry=SH[1]/1000+load,tank=SH[2]/1000,has=P,t=x=>tkg(x);
        if(f){const used=(dry+has)*(1-Math.exp(-f.dv/ve));dl.innerHTML='⛽ Uses about <b>'+t(used)+'</b> of its '+t(has)+(full?' (full tank)':'')+' propellant · leaves '+t(Math.max(0,has-used))+bonTxt(sh)+(!half&&!mk?'<br>⛽ <b>'+esc(dAst.Name&&dAst.Name.name||(S.ast===1?'Adalia Prime':'This rock'))+'</b> has propellant to refuel (in storage or for sale) – the ship can fill up there for the way back.':'')+(FIB&&!mk0&&mk?'<br>⛽ <b>'+esc(dAst.Name&&dAst.Name.name||'This rock')+'</b> can make propellant using what you have in stock there.':'')+(half?'<br>⛽ <b>'+esc(dAst.Name&&dAst.Name.name||'This rock')+'</b> can\'t make propellant'+(flyNm?' until you fly in <b>'+esc(flyNm)+'</b> (none in stock there)':'')+' – only half the tank is used getting there, so it can fly back.':'');return}
        dl.innerHTML='<span class="a">working out what it would take…</span>';
        let best=null;for(let h=6;h<=2000;h+=h<200?6:24){let dv;try{dv=await T.deltaV(a.o,b.o,now,h)}catch(e){continue}if(!best||dv<best.dv)best={h,dv}}
        if(me!==run||!ln.isConnected)return;
        if(!best){dl.textContent='';return}
        const need=dry*(Math.exp(best.dv/ve)-1);let ff=null;try{ff=await T.fastest(a.o,b.o,now,T.maxDeltaV(sh.st,sh.sv||1,bon(sh),load,tank),2000)}catch(e){}
        const maxLoad=Math.max(0,has/(Math.exp(best.dv/ve)-1)-SH[1]/1000);
        dl.innerHTML='⛽ It has <b>'+t(has)+'</b> propellant. The cheapest route right now needs about <b>'+t(need)+'</b> ('+HW(best.h)+' flight).'+
          (need<=tank?' With a full tank ('+t(tank)+') '+(ff?'it takes <b>'+HW(ff.tof)+'</b>.':'it can make the slow route.'):' That\'s more than a full tank ('+t(tank)+') – too far right now with this load.')+
          (maxLoad<load?(maxLoad>=1000?' With its propellant as it is, it could carry about <b>'+t(maxLoad)+'</b>.':' <b>Refuel it first</b> – even empty it hasn\'t enough propellant.'):'')+bonTxt(sh)};
      const thenFor=(from,shipId)=>{const ln=m.querySelector('.bp-then[data-from="'+from+'"]');if(ln){ln.dataset.ship=shipId;thenOne(ln)}};
      for(const x of sp){if(me!==run||!x.isConnected)return;const to=O[x.dataset.to];
        const t0=sh=>sh.fl&&sh.arrT?Math.max(now,(sh.arrT-1609459200)/3600):now;
        const L=cand(+x.dataset.kg).filter(sh=>O[sh.dId]&&to).map(sh=>({sh,w:t0(sh)-now,d:T.distance(O[sh.dId].o,to.o,t0(sh))/AU})).sort((a,b)=>a.d-b.d);
        if(!L.length){x.innerHTML='· <span class="none">no ship of yours with propellant to send</span>';continue}
        const anOf=sh=>(A.find(a=>a.id===sh.dId)||{}).name||sh.ast||('Asteroid #'+sh.dId),toN=(A.find(a=>a.id===+x.dataset.to)||{}).name||'';
        const show=async k=>{const it=L[k],b=it.sh;let f=null;
          try{f=await T.fastest(O[b.dId].o,to.o,t0(b),T.maxDeltaV(b.st,b.sv||1,bon(b),0,b.prop*1000),2000)}catch(e){}
          if(me!==run||!x.isConnected)return;
          x.className='bp-first';const top=m.querySelector('#bpFirst');if(top&&x.parentNode!==top)top.appendChild(x);
          const pickB=top&&L.length>1?'<select class="bp-shsel">'+L.map((o,n)=>'<option value="'+n+'"'+(n===k?' selected':'')+'>'+esc(o.sh.name)+' – '+(o.sh.fl?'✈ landing on '+esc(anOf(o.sh))+(o.w>0?' in '+HW(o.w):''):esc(anOf(o.sh)))+' ('+o.d.toFixed(2)+' AU)</option>').join('')+'</select>'+(window.GL?window.GL('/ship/'+b.id,'Open this ship in the game'):''):'<b>'+esc(b.name)+'</b>'+(window.GL?window.GL('/ship/'+b.id,'Open this ship in the game'):'')+' from <b>'+esc(anOf(b))+'</b>';
          x.innerHTML='🚀 First send '+pickB+(top?' to <b class="bp-dst">'+esc(toN)+'</b>':'')+' <span class="bp-ft">('+(b.fl&&it.w>0?'in flight – leaves when it lands in '+HW(it.w)+', then ':'')+(f?HW(f.tof)+', empty':it.d.toFixed(2)+' AU away – may be out of range')+')</span>';
          thenFor(x.dataset.to,b.id);
          const sel=x.querySelector('.bp-shsel');if(sel)sel.onchange=e=>{x.querySelector('.bp-ft').textContent='(working out…)';show(+e.target.value)}};
        await show(0)}
      for(const ln of th)if(ln.dataset.ship)await thenOne(ln);else if(!m.querySelector('.bp-pos[data-to="'+ln.dataset.from+'"]'))ln.querySelector('.bp-ft').textContent='(no ship found)';
    }).catch(()=>{sp.forEach(x=>{x.textContent='· no ship ready there'})})};
  {const ba=m.querySelector('#bpA');if(ba)ba.onchange=e=>{S.ast=+e.target.value;drawBuildPlan(m)}}
  if(PM){m.querySelectorAll('.bp-tab').forEach(b=>b.onclick=()=>{S.ptab=+b.dataset.pt;S.prod=null;S.rec=0;drawBuildPlan(m)});
    const pp=m.querySelector('#ppP'),pr=m.querySelector('#ppR'),pa=m.querySelector('#ppA');
    if(pp)pp.onchange=e=>{S.prod=e.target.value;S.rec=0;drawBuildPlan(m)};if(pr)pr.onchange=e=>{S.rec=+e.target.value;drawBuildPlan(m)};
    const pu=m.querySelector('#ppU');if(pu)pu.onchange=e=>{S.unit=e.target.value;drawBuildPlan(m)};
    if(pa)pa.onchange=e=>{const v=+e.target.value;if(v>0){S.amt=v;drawBuildPlan(m)}}}
  {const calc=m.querySelector('#bpCalc'),nSel=()=>Object.keys(S.cnt).filter(k=>S.cnt[k]>0).length;
    m.querySelectorAll('.bp-pick input').forEach(x=>{const set=e=>{const v=Math.max(0,Math.min(999,Math.round(+e.target.value)||0));if(S.cnt[e.target.dataset.b]===v||(!v&&!S.cnt[e.target.dataset.b]))return;S.cnt[e.target.dataset.b]=v;if(S.ps){S.ps=false;drawBuildPlan(m);return}
        e.target.closest('.bp-pk').classList.toggle('on',v>0);
        if(nSel()<=1){drawBuildPlan(m);return}
        calc.classList.add('due');calc.textContent='Calculate ▸';const w=m.querySelector('#bpStale');if(w)w.style.display=''};
      x.onchange=set});
    if(calc){calc.onclick=()=>drawBuildPlan(m)}
    const cl=m.querySelector('#bpClr');if(cl)cl.onclick=()=>{S.cnt={};S.ps=false;drawBuildPlan(m)}
    const ps=m.querySelector('#bpPS');if(ps){const busy=()=>{ps.textContent=S.ps?'⏳ Clearing…':'⏳ Adding up your planned sites…';ps.style.color='#ffd24a'};ps.onpointerdown=busy;ps.onclick=()=>{busy();ps.disabled=true;S.ps=!S.ps;requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(()=>drawBuildPlan(m),0)))}} /* show it's working straight away (Mark 5 Dec: ~1 s delay with 127 sites) */
    /* 🗒️ Sticky – the plan onto Skippys Sticky Wall: a note for the rock plus a 📦 box per building (shared helper in captainslog.js). LIVE 29 Nov 2026 (tested on ?beta=1 – Mark) */
    const st=m.querySelector('#bpStk');if(st)st.onclick=()=>{const ks=bKeys.filter(k=>(S.cnt[k]||0)>0),say=t=>window.YICSTKSAY&&window.YICSTKSAY(st,t);
      if(!ks.length)return say('Pick a building first');if(!window.YICSTKADD)return say('Couldn’t save');
      const bx=[];ks.forEach(k=>{for(let c=0;c<Math.min(20,S.cnt[k]);c++)bx.push({kind:'needs',bld:k})});
      say(window.YICSTKADD('Build '+ks.map(k=>plur(S.cnt[k],BL[k][0])).join(', '),S.ast,bx)?'✓ On the Sticky Wall':'Couldn’t save')}}
  /* "Make it here" badge opens The SkippyChain on that building in a NEW TAB, using this asteroid's stock */
  m.querySelectorAll('.bp-go').forEach(g=>{const go=e=>{e.preventDefault();e.stopPropagation();
      const q=new URLSearchParams(location.search);q.set('pcp',String(isShip(g.dataset.go)?2000+(+g.dataset.go.slice(1)):1000+(+g.dataset.go)));q.set('pca',here.name);
      window.open(location.pathname+'?'+q.toString()+'#vH','_blank')};
    g.onclick=go;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')go(e)}});

}

/* Adds "Asteroid planner" to the Planners menu, after Travel */
{
  const hookP=()=>{
    const vu=document.getElementById('vU'),main=document.getElementById('main');
    if(!vu||!main||!window.YIC||document.getElementById('vD'))return;
    const b=document.createElement('button');b.id='vD';b.textContent='Production planner';vu.after(b);
    b.addEventListener('click',()=>{
      document.querySelectorAll('button.on').forEach(x=>x.classList.remove('on'));try{window.YIC.view='M'}catch(e){}
      b.className='on';S.mode='prod';drawBuildPlan(main)});
  };
  setInterval(hookP,700);
  /* the rock box at the top of the screen also picks the rock for the planners */
  document.addEventListener('change',e=>{if(!e.target||e.target.id!=='ast'||e.target.value==='')return;
    const on=[...document.querySelectorAll('#vU.on,#vD.on')][0],main=document.getElementById('main'),Y=window.YIC;if(!on||!main||!Y)return;
    const v=(Y.asts[+e.target.value]||{}).id;if(!v)return;S.ast=v;S.picked=true;setTimeout(()=>drawBuildPlan(main),0)});
  document.addEventListener('click',e=>{const b=document.getElementById('vD'),t=e.target.closest&&e.target.closest('button[id^="v"]');if(b&&t&&t!==b)b.className=''},true);
  const hook=()=>{
    const vr=document.getElementById('vR'),main=document.getElementById('main');
    if(!vr||!main||!window.YIC||document.getElementById('vU'))return;
    const b=document.createElement('button');b.id='vU';b.textContent='Construction planner';vr.after(b);
    b.addEventListener('click',()=>{
      document.querySelectorAll('button.on').forEach(x=>x.classList.remove('on'));try{window.YIC.view='M'}catch(e){}
      b.className='on';S.mode='bld';drawBuildPlan(main)});
  };
  document.addEventListener('click',e=>{const b=document.getElementById('vU'),t=e.target.closest&&e.target.closest('button[id^="v"]');if(b&&t&&t!==b)b.className=''},true);
  setInterval(hook,700);
}
