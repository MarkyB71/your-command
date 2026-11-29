/* Production chain for Your Influence Command.
   Recipe data from @influenceth/sdk 2.7.2 (Apache-2.0, (c) Unstoppable Games, Inc.) */
const DATA={"prods":{"1":"Water","2":"Hydrogen","3":"Ammonia","4":"Nitrogen","5":"Sulfur Dioxide","6":"Carbon Dioxide","7":"Carbon Monoxide","8":"Methane","9":"Apatite","10":"Bitumen","11":"Calcite","12":"Feldspar","13":"Olivine","14":"Pyroxene","15":"Coffinite","16":"Merrillite","17":"Xenotime","18":"Rhabdite","19":"Graphite","20":"Taenite","21":"Troilite","22":"Uraninite","23":"Oxygen","24":"Deionized Water","25":"Raw Salts","26":"Silica","27":"Naphtha","28":"Sodium Bicarbonate","29":"Iron","30":"Copper","31":"Nickel","32":"Quicklime","33":"Acetylene","34":"Ammonium Carbonate","35":"Triple Superphosphate","36":"Phosphate and Sulfate Salts","37":"Iron Sulfide","38":"Lead Sulfide","39":"Tin Sulfide","40":"Molybdenum Disulfide","41":"Fused Quartz","42":"Fiberglass","43":"Bare Copper Wire","44":"Cement","45":"Sodium Chloride","46":"Potassium Chloride","47":"Borax","48":"Lithium Carbonate","49":"Magnesium Chloride","50":"Propylene","51":"Sulfur","52":"Steel","53":"Silicon","54":"Nitric Acid","55":"Sulfuric Acid","56":"Soil","57":"Ferrosilicon","58":"Weathered Olivine","59":"Oxalic Acid","60":"Silver","61":"Gold","62":"Tin","63":"Iron Oxide","64":"Spirulina and Chlorella Algae","65":"Molybdenum Trioxide","66":"Silica Powder","67":"Solder","68":"Fiber Optic Cable","69":"Steel Beam","70":"Steel Sheet","71":"Steel Pipe","72":"Steel Wire","73":"Acrylonitrile","74":"Polypropylene","75":"Magnesium","76":"Chlorine","77":"Sodium Carbonate","78":"Calcium Chloride","79":"Boria","80":"Lithium Sulfate","81":"Hydrochloric Acid","82":"Hydrofluoric Acid","83":"Phosphoric Acid","84":"Boric Acid","85":"Zinc Oxide","86":"Nickel Oxide","87":"Magnesia","88":"Alumina","89":"Sodium Hydroxide","90":"Potassium Hydroxide","91":"Soybeans","92":"Potatoes","93":"Ammonium Oxalate","94":"Rare Earth Sulfates","95":"Ferrochromium","96":"Yellowcake","97":"Alumina Ceramic","98":"Austenitic Nichrome","99":"Copper Wire","100":"Silicon Wafer","101":"Steel Cable","102":"Polyacrylonitrile","103":"Natural Flavorings","104":"Platinum","105":"Lithium Chloride","106":"Zinc","107":"Epichlorohydrin","108":"Bisphenol A","109":"Rare Earth Oxides","110":"Ammonium Chloride","111":"Aluminium","112":"Calcium","113":"Sodium Chromate","114":"Leached Coffinite","115":"Uranyl Nitrate","116":"Fluorine","117":"Sodium Tungstate","118":"Ferrite","119":"Diode","120":"Laser Diode","121":"Ball Valve","122":"Aluminium Beam","123":"Aluminium Sheet","124":"Aluminium Pipe","125":"Polyacrylonitrile Fabric","126":"Cold Gas Thruster","127":"Cold Gas Torque Thruster","128":"Carbon Fiber","129":"Food","130":"Small Propellant Tank","131":"Borosilicate Glass","132":"Ball Bearing","133":"Large Thrust Bearing","134":"Boron","135":"Lithium","136":"Epoxy","137":"Neodymium Oxide","138":"Yttria","139":"Sodium Dichromate","140":"Novolak Prepolymer Resin","141":"Ferromolybdenum","142":"Ammonium Diuranate","143":"Ammonium Paratungstate","144":"Engine Bell","145":"Steel Truss","146":"Aluminium Hull Plate","147":"Aluminium Truss","148":"Cargo Module","149":"Pressure Vessel","150":"Propellant Tank","151":"Stainless Steel","152":"Bare Circuit Board","153":"Ferrite-bead Inductor","154":"Core Drill Bit","155":"Core Drill Thruster","156":"Parabolic Dish","157":"Photovoltaic Panel","158":"LiPo Battery","159":"Neodymium Trichloride","161":"Chromia","162":"Photoresist Epoxy","163":"Uranium Dioxide","164":"Tungsten","165":"Shuttle Hull","166":"Light Transport Hull","167":"Cargo Ring","168":"Heavy Transport Hull","169":"Tungsten Powder","170":"Hydrogen Propellant","171":"Stainless Steel Sheet","172":"Stainless Steel Pipe","173":"CCD","174":"Computer Chip","175":"Core Drill","176":"Neodymium","178":"Chromium","179":"Uranium Tetrafluoride","180":"Pure Nitrogen","181":"Nd:YAG Laser Rod","182":"Nichrome","183":"Neodymium Magnet","184":"Unenriched Uranium Hexafluoride","185":"Highly Enriched Uranium Hexafluoride","186":"Nd:YAG Laser","187":"Thin-film Resistor","188":"Highly Enriched Uranium Powder","189":"Leached Feldspar","190":"Roasted Rhabdite","191":"Rhabdite Slag","192":"Potassium Carbonate","193":"Hydrogen Heptafluorotantalate and Niobate","194":"Lead","195":"Potassium Fluoride","196":"Potassium Heptafluorotantalate","197":"Diepoxy Prepolymer Resin","199":"Tantalum","200":"PEDOT","201":"Polymer Tantalum Capacitor","202":"Surface Mount Device Reel","203":"Circuit Board","204":"Brushless Motor Stator","205":"Brushless Motor Rotor","206":"Brushless Motor","207":"Landing Leg","208":"Landing Auger","209":"Pump","210":"Radio Antenna","211":"Fiber Optic Gyroscope","212":"Star Tracker","213":"Computer","214":"Control Moment Gyroscope","215":"Robotic Arm","217":"Beryllium Carbonate","218":"Beryllia","219":"Beryllia Ceramic","220":"Neon","221":"Heat Exchanger","222":"Turbopump","224":"Neon/Fuel Separator Centrifuge","225":"Fuel Make-up Tank","226":"Neon Make-up Tank","227":"Lightbulb End Moderators","229":"Fused Quartz Lightbulb Tube","230":"Reactor Plumbing Assembly","231":"Flow Divider Moderator","232":"Nuclear Lightbulb","233":"Composite-overwrapped Reactor Shell","234":"Closed-cycle Gas Core Nuclear Reactor Engine","235":"Habitation Module","236":"Mobility Module","237":"Fluids Automation Module","238":"Solids Automation Module","239":"Terrain Interface Module","240":"Avionics Module","241":"Escape Module","242":"Attitude Control Module","243":"Power Module","244":"Thermal Module","245":"Propulsion Module"},"procs":[["Water Electrolysis",1,{"24":9},{"2":1,"23":8}],["Water Vacuum-evaporation Desalination",1,{"1":20},{"24":19,"25":1}],["Sabatier Process",1,{"2":8,"6":44},{"8":16,"24":36}],["Olivine Enhanced Weathering",1,{"6":1936,"13":4526},{"26":1322,"58":5140}],["Bitumen Hydro-cracking",1,{"2":7,"10":200},{"27":60}],["Taenite Electrolytic Refining",1,{"20":20},{"29":15,"30":1,"31":3}],["Calcite Calcination",1,{"11":100},{"6":44,"32":56}],["Huels Process",1,{"8":16},{"33":13}],["Ammonia Carbonation",1,{"3":34,"6":44,"24":18},{"34":96}],["Salt Sulfidization and Phosphorization",1,{"25":8,"29":2,"55":6,"83":4},{"36":17}],["Basic Food Cooking and Packaging",2,{"45":1,"64":120,"91":160,"92":160,"103":39},{"129":480}],["Troilite Centrifugal Froth Flotation",1,{"21":200,"55":193},{"37":160,"38":16,"39":4,"40":10}],["Silica Fusing",2,{"26":1},{"41":1}],["Silica Pultrusion",2,{"26":1},{"42":1}],["Copper Wire Drawing",2,{"30":1},{"43":1}],["Salty Cement Mixing",1,{"1":5,"32":3},{"44":7}],["Salt Selective Crystallization",1,{"25":100},{"45":46,"46":29,"47":2,"48":13,"49":6,"78":5}],["Naphtha Steam-cracking",1,{"24":4,"27":16},{"50":3}],["Steel Alloying",1,{"19":5,"29":994,"112":1},{"52":1000}],["Silica Carbothermic Reduction",1,{"19":24,"26":60},{"7":56,"53":28}],["Ostwald Process",1,{"3":17,"23":64,"24":24},{"54":87}],["Wet Sulfuric Acid Process",1,{"5":64,"23":16,"24":18},{"55":98}],["Fungal Soilbuilding",3,{"10":300000,"24":200000},{"56":500000}],["Iron Oxide and Silica Carbothermic Reduction",1,{"19":123,"26":320,"63":232},{"6":451,"57":224}],["Methane Steam Reforming and Water-gas Shift",1,{"8":16,"24":18},{"2":6,"7":28}],["Acetylene Oxalic Acid Production",1,{"33":39,"54":126},{"59":135}],["Lead Sulfide Smelting",1,{"7":1344,"23":2304,"38":11485},{"5":3072,"6":2112,"194":10049}],["Tin Sulfide Smelting",1,{"7":56,"11":6,"23":108,"39":270},{"5":128,"6":88,"62":238}],["Iron Sulfide Roasting",1,{"23":160,"37":264},{"5":192,"63":232}],["Haber-Bosch Process",1,{"2":6,"180":28},{"3":34}],["Molybdenum Disulfide Roasting",1,{"23":224,"40":320},{"5":256,"65":288}],["Silica Gas Atomization",2,{"26":1},{"66":1}],["Solder Manufacturing",2,{"30":1,"60":6,"62":143},{"67":150}],["Quartz Filament Drawing and Wrapping",2,{"41":1,"74":4},{"68":5}],["Steel Beam Rolling",2,{"52":1},{"69":1}],["Steel Sheet Rolling",2,{"52":1},{"70":1}],["Steel Pipe Rolling",2,{"52":1},{"71":1}],["Steel Wire Drawing",2,{"52":1},{"72":1}],["Propylene Ammoxidation",1,{"3":374,"23":960,"50":841,"55":98},{"24":1080,"73":796}],["Propylene Polymerization",1,{"50":1},{"74":1}],["Magnesium Chloride Molten Salt Electrolysis",1,{"49":95},{"75":24,"76":71}],["Solvay Process",1,{"11":100,"45":117},{"77":106,"78":111}],["Boria Hydration",1,{"24":54,"79":70},{"84":124}],["Pyroxene Acid Leaching, Digestion, and Ion Exchange",1,{"14":2200,"55":294,"89":40},{"80":294,"117":110}],["Apatite Acid Extraction",1,{"9":2051,"55":1960},{"81":73,"82":40,"83":1176}],["Hydrogen Combustion",1,{"2":2,"23":16},{"24":18}],["Carbon Monoxide Combustion",1,{"7":56,"23":32},{"6":88}],["Borax Acid Extraction",1,{"24":90,"47":201,"81":73},{"45":117,"84":247}],["Nitrogen Cryocooling and Fractional Distillation",1,{"4":1000,"112":2},{"180":950,"220":5}],["Olivine Acid Leaching and Calcining",1,{"55":12946,"58":15422},{"5":8456,"6":5809,"23":1984,"24":2378,"63":1852,"85":488,"86":448,"87":3869}],["Anorthite Feldspar Acid Leaching and Carbonation",1,{"12":1096,"34":96,"55":392,"82":80},{"24":144,"189":624,"217":69}],["Sodium Chloralkali Process",1,{"24":36,"45":117},{"2":2,"76":71,"89":80}],["Potassium Chloralkali Process",1,{"24":36,"46":149},{"2":2,"76":71,"90":112}],["Apatite Acid Re-extraction",1,{"9":2051,"83":2743},{"35":468,"81":73,"82":40}],["Ammonium Carbonate Oxalation",1,{"34":96,"59":90},{"6":44,"24":18,"93":124}],["Xenotime Hot Acid Leaching",1,{"17":1614,"55":1176},{"83":784,"94":2006}],["Merrillite Hot Acid Leaching",1,{"16":9314,"55":1177,"81":5542},{"2":8,"45":468,"78":7991,"83":5488,"94":2078}],["Ammonia Catalytic Cracking",1,{"3":40},{"2":6,"180":34}],["Uraninite Acid Leaching, Solvent Extraction, and Precipitation",1,{"3":204,"22":855,"23":32,"55":588},{"96":887}],["Coffinite Acid Leaching, Solvent Extraction, and Precipitation",1,{"3":408,"15":2544,"23":64,"55":1176},{"24":108,"26":180,"96":1774,"114":556}],["Alumina Forming and Sintering",2,{"88":1},{"97":1}],["Austenitic Nichrome Alloying",1,{"31":15,"95":4,"178":1},{"98":20}],["Copper Wire Insulating",2,{"43":17,"74":3},{"99":20}],["Silicon Czochralski Process and Wafer Slicing",2,{"53":720000,"83":1},{"100":432000}],["Steel Cable Laying",2,{"72":1},{"101":1}],["Acrylonitrile Polymerization",1,{"5":1,"73":50},{"102":50}],["Soybean Growing",3,{"3":2600,"6":52000,"24":2200,"35":640,"36":400,"46":840},{"91":26000}],["Boric Acid Thermal Decomposition",1,{"84":124},{"24":54,"79":70}],["Lithium Carbonate Chlorination",1,{"48":74,"81":73},{"6":44,"24":18,"105":85}],["Lithium Sulfate Carbonation",1,{"77":106,"80":110},{"48":74}],["Iron Oxide Direct Reduction",1,{"7":112,"63":232},{"6":176,"29":168}],["Zinc Oxide Direct Reduction",1,{"7":28,"85":81},{"6":44,"106":65}],["Nickel Oxide Direct Reduction",1,{"7":28,"86":75},{"6":44,"31":59}],["Pidgeon Process",1,{"57":28,"87":20},{"26":15,"29":21,"75":12}],["Polypropylene Chlorination and Basification",1,{"74":42,"76":142,"89":80},{"24":18,"45":117,"81":36,"107":93}],["Potato Growing",3,{"3":590,"6":22000,"24":60000,"35":290,"36":100,"46":830},{"92":75600}],["Rare Earth Sulfates Oxalation and Calcination",1,{"89":960,"93":1488,"94":2078},{"3":408,"6":528,"7":336,"24":432,"109":1118}],["Ammonia Chlorination",1,{"3":17,"81":36},{"110":53}],["Hall–Heroult Process",1,{"19":36,"88":102},{"7":84,"111":54}],["Calcium Chloride Molten Salt Electrolysis",1,{"78":111},{"76":71,"112":40}],["Cement Mixing",2,{"24":5,"32":3},{"44":8}],["Natural Flavorings Growing",3,{"3":580,"6":23000,"24":8100,"35":220,"36":350,"46":290},{"103":15500}],["Yellowcake Digestion, Solvent Extraction, and Precipitation",1,{"54":504,"96":887},{"24":72,"115":1182}],["Hydrofluoric Acid Cold Electrolysis",1,{"82":20,"195":58},{"2":1,"116":38}],["Rhabdite Roasting and Acid Extraction",1,{"18":21958,"23":12896,"24":4104},{"83":14890,"190":24068}],["Ferrite Sintering",1,{"23":32,"63":926,"85":244,"86":224},{"118":1426}],["Diode Doping and Assembly",2,{"74":70,"84":1,"100":350},{"119":420}],["Ball Valve Machining",2,{"111":1},{"121":1}],["Aluminium Beam Rolling",2,{"111":1},{"122":1}],["Aluminium Sheet Rolling",2,{"111":1},{"123":1}],["Aluminium Pipe Rolling",2,{"111":1},{"124":1}],["Polyacrylonitrile Weaving",2,{"102":1},{"125":1}],["Cold Gas Thruster Printing",2,{"111":3},{"126":1}],["Polyacrylonitrile Oxidation and Carbonization",1,{"23":224,"102":212},{"24":108,"128":144}],["Aluminium Small Propellant Tank Assembly",2,{"111":6},{"130":1}],["Borosilicate Glassmaking",1,{"26":15,"77":2,"79":2,"88":1},{"131":20}],["Ball Bearing Machining and Assembly",2,{"52":53,"102":2},{"132":55}],["Large Thrust Bearing Machining and Assembly",2,{"52":2000},{"133":1}],["Boria Magnesiothermic Reduction",1,{"75":73,"79":70},{"87":121,"134":22}],["Lithium Chloride Molten Salt Electrolysis",1,{"46":75,"105":42},{"76":71,"135":7}],["Diepoxy Step Growth Polymerization",1,{"89":120,"107":278,"108":456},{"24":54,"45":175,"197":625}],["Rare Earth Oxides Ion Exchange",1,{"109":1118},{"137":336,"138":452}],["Calcium Oxide Aluminothermic Reduction",1,{"32":168,"111":54},{"88":102,"112":120}],["Sodium Chromate Acidification and Crystallization",1,{"81":73,"113":324},{"24":18,"45":117,"139":262}],["Sulfuric Acid Hot Catalytic Reduction",1,{"55":98},{"5":64,"23":16,"24":18}],["Molybdenum Trioxide Aluminothermic Reduction and Alloying",1,{"29":2401,"65":7198,"111":2698},{"88":5098,"141":7199}],["Uranyl Nitrate Redox and Precipitation",1,{"3":324,"24":18,"115":5516},{"142":4369}],["Sodium Tungstate Ion Exchange, Precipitation, and Crystallization",1,{"3":170,"24":396,"117":3526},{"89":960,"143":3132}],["Stainless Steel Alloying",1,{"29":99,"31":16,"95":76,"141":9},{"151":200}],["Board Printing",2,{"30":20,"42":108,"61":1,"136":71},{"152":200}],["Ferrite-bead Inductor Winding",2,{"99":1,"118":8,"136":1},{"153":10}],["Core Drill Bit Milling",2,{"71":2},{"154":1}],["Core Drill Thruster Assembly",2,{"124":5,"127":5,"130":5,"132":1},{"155":5}],["Parabolic Dish Assembly",2,{"99":7,"122":20,"128":27,"136":18},{"156":1}],["Photovoltaic Panel Amorphization and Assembly",2,{"99":1,"100":4,"123":2,"131":1},{"157":5}],["LiPo Battery Assembly",2,{"30":1,"102":28,"111":1,"135":20},{"158":10}],["Neodymium Oxide Chlorination",1,{"110":321,"137":336},{"3":102,"24":54,"159":501}],["Sodium Dichromate Hot Sulfur Reduction",1,{"51":32,"139":262},{"161":152}],["Photoresist Epoxy Stoichiometry and Packaging",2,{"140":2},{"162":1}],["Ammonium Diuranate Calcination and Hydrogen Reduction",1,{"2":4,"142":624},{"3":34,"24":54,"163":540}],["Ammonium Paratungstate Calcination and Hydrogen Reduction",1,{"2":72,"143":3132},{"3":170,"24":828,"164":2206}],["Engine Bell Additive Manufacturing",4,{"98":300},{"144":1}],["Steel Truss Construction",4,{"69":750,"71":750},{"145":1}],["Aluminium Hull Plate Construction",4,{"123":600},{"146":1}],["Aluminium Truss Construction",4,{"122":1000},{"147":1}],["Cargo Module Construction",4,{"122":3000,"123":2000},{"148":1}],["Aluminium Pressure Vessel Construction",4,{"123":1850},{"149":1}],["Aluminium Propellant Tank Construction",4,{"123":3500},{"150":1}],["Shuttle Hull Construction",4,{"146":10,"147":4,"150":8,"235":3},{"165":1}],["Light Transport Hull Construction",4,{"145":6,"146":8,"150":16,"235":2},{"166":1}],["Cargo Ring Construction",4,{"122":8000,"133":1},{"167":1}],["Heavy Transport Hull Construction",4,{"145":32,"146":96,"150":96,"167":3,"235":4},{"168":1}],["Tungsten Gas Atomization",2,{"164":1},{"169":1}],["Hydrogen Cryocooling and Reactor Consumables Stoichiometry",1,{"2":97,"66":2,"169":1},{"170":100}],["Stainless Steel Sheet Rolling",2,{"151":1},{"171":1}],["Stainless Steel Pipe Rolling",2,{"151":1},{"172":1}],["Silicon Wafer CPU Photolithography, Ball Bonding, and Encapsulation",2,{"61":14000,"74":120000,"83":3,"84":2,"90":48000,"100":140000,"162":95000},{"174":101500}],["Core Drill Assembly",2,{"154":1,"155":1,"180":18},{"175":1}],["Neodymium Trichloride Vacuum Calciothermic Reduction",1,{"112":120,"159":501},{"78":333,"176":288}],["Neodymium Trichloride Molten Salt Electrolysis",1,{"45":58,"159":251},{"76":142,"176":144}],["Chromia Aluminothermic Reduction",1,{"111":54,"161":152},{"88":102,"178":104}],["Uranium Dioxide Oxidation",1,{"82":80,"163":270},{"24":36,"179":314}],["Leached Coffinite Froth Flotation, Solvent Extraction, and Precipitation",1,{"2":4,"54":252,"110":107,"114":424320},{"3":34,"24":72,"81":73,"104":195}],["Nd:YAG Czochralski Process",2,{"88":50981,"137":1009,"138":67066},{"181":119056}],["Nichrome Alloying",1,{"31":4,"178":1},{"182":5}],["Magnet Sintering and Magnetization",2,{"29":72,"134":1,"176":27},{"183":100}],["Uranium Tetrafluoride Oxidation",1,{"116":38,"179":314},{"184":352}],["Uranium Hexafluoride Centrifuge Cascade Enrichment",1,{"184":530694},{"185":2672}],["Nd:YAG Laser Assembly",2,{"99":1,"111":8,"120":1,"181":10},{"186":20}],["Thin-film Resistor Sputtering and Laser-trimming",2,{"74":2500,"97":12500,"182":1},{"187":15000}],["HEUF6 Magnesiothermic Reduction and Fine Division",1,{"75":73,"185":349},{"188":235}],["Spirulina and Chlorella Algae Growing",3,{"3":550,"6":5900,"24":1300,"28":150,"35":170,"36":70,"46":110},{"64":4000}],["PEDOT Bacteria Culturing",3,{"8":280,"23":320,"36":740},{"200":410}],["BPA Bacteria Culturing",3,{"8":430,"23":690},{"108":410}],["Potassium Hydroxide Carbonation",1,{"6":44,"90":112},{"24":18,"192":138}],["Novolak Bacteria Culturing",3,{"8":410,"23":670},{"140":410}],["Ferrochromium Alloying",1,{"29":1,"178":1},{"95":2}],["Potassium Carbonate Oxidation",1,{"82":40,"192":138},{"6":44,"24":18,"195":116}],["Rhabdite Slag Acid Leaching",1,{"82":520,"191":1416},{"24":180,"193":1048}],["Tantalate-Niobate Liquid-Liquid Extraction and Redox",1,{"193":544,"195":232},{"82":80,"196":392}],["Carbon Dioxide Ferrocatalysis",1,{"6":11},{"7":7,"23":4}],["Potassium Heptafluorotantalate Sodiothermic Reduction",1,{"45":292,"196":392},{"76":177,"195":116,"199":181}],["Rhabdite Carbothermic Reduction",1,{"19":2556,"190":24076},{"6":9372,"95":16153,"191":1107}],["Polymer Tantalum Capacitor Assembly",2,{"19":1,"55":2900,"60":19,"136":1000,"199":8000,"200":1000},{"201":10000}],["Surface Mount Device Reel Assembly",2,{"119":1,"153":2,"187":1,"201":1},{"202":1}],["Pick-and-place Board Population",2,{"67":8,"152":10,"202":2},{"203":20}],["Motor Stator Assembly",2,{"99":15,"111":5,"118":9,"203":1},{"204":10}],["Motor Rotor Assembly",2,{"111":5,"132":1,"183":9},{"205":5}],["Brushless Motor Assembly",2,{"204":1,"205":1},{"206":1}],["Landing Leg Assembly",4,{"67":4,"69":500,"70":296,"99":4,"206":2},{"207":1}],["Landing Auger Assembly",4,{"70":80,"71":40,"99":6,"206":3},{"208":1}],["Pump Assembly",2,{"111":9,"132":1,"206":5},{"209":5}],["Antenna Assembly",2,{"67":1,"99":29,"156":10,"203":1},{"210":10}],["Fiber Optic Gyroscope Assembly",2,{"68":17,"186":2,"203":1},{"211":10}],["Star Tracker Assembly",2,{"131":92,"173":1,"174":2,"203":5},{"212":50}],["Computer Assembly",2,{"111":36,"174":4,"203":10},{"213":50}],["Control Moment Gyroscope Assembly",2,{"111":1475,"132":4,"203":1,"206":20},{"214":10}],["Robotic Arm Assembly",2,{"67":1,"69":250,"74":19,"99":3,"206":5,"213":1},{"215":1}],["Feldspar Aluminium Hydroxide Calcination",1,{"189":156},{"24":54,"88":102}],["Ferrochromium Roasting and Hot Base Leaching",1,{"23":5280,"77":8267,"95":8076},{"6":3432,"63":5557,"113":12634}],["Beryllium Carbonate Calcination",1,{"217":69},{"6":44,"218":25}],["Beryllia Forming and Sintering",2,{"218":1},{"219":1}],["Silicon Wafer CCD Photolithography, Ball Bonding, and Packaging",2,{"61":2250,"74":37000,"83":1,"84":2,"90":31000,"100":90000,"162":61000},{"173":62500}],["Heat Exchanger Assembly",4,{"151":10,"172":30},{"221":1}],["Turbopump Assembly",4,{"97":400,"121":5,"132":2,"151":2000,"172":500},{"222":10}],["Laser Diode Doping, Amorphization, and Assembly",2,{"61":308,"83":7,"84":22,"100":3080,"111":61600},{"120":65000}],["Separator Centrifuge Assembly",4,{"99":2,"134":140,"151":32,"172":14,"182":2},{"224":1}],["Fuel Make-up Tank Assembly",4,{"121":3,"134":140,"171":20,"172":4,"188":33},{"225":2}],["Neon Make-up Tank Assembly",4,{"121":1,"171":10,"172":2,"220":487},{"226":2}],["Lightbulb End Moderators Assembly",4,{"19":54,"172":2,"219":74},{"227":1}],["Cold Gas Torque Thruster Printing",2,{"111":3},{"127":1}],["Fused Quartz Lightbulb Additive/Subtractive Assembly",4,{"41":50},{"229":1}],["Reactor Plumbing Assembly Squared",4,{"67":4,"99":46,"121":35,"209":7,"213":1,"221":8,"222":1,"224":1,"225":3,"226":3},{"230":1}],["Flow Divider Moderator Assembly",4,{"19":12000,"151":200,"219":6500},{"231":1}],["Nuclear Lightbulb Assembly",4,{"227":1,"229":1},{"232":1}],["Reactor Shell Assembly",4,{"42":1000,"69":1000,"128":2000,"136":1500,"171":450,"172":50},{"233":1}],["Closed-cycle Gas Core Nuclear Reactor Engine Assembly",4,{"144":7,"230":1,"231":1,"232":7,"233":1},{"234":1}],["Habitation Module Assembly",4,{"23":63,"41":50,"149":1,"180":237},{"235":1}],["Mobility Module Assembly",4,{"121":10,"126":12,"130":74,"172":30,"180":1480},{"236":1}],["Fluids Automation Module Assembly",4,{"67":2,"99":9,"121":20,"171":2490,"172":1000,"209":10,"213":1},{"237":1}],["Solids Automation Module Assembly",4,{"67":2,"69":2000,"70":910,"99":10,"132":20,"206":10,"215":2},{"238":1}],["Terrain Interface Module Assembly",4,{"207":1,"208":1},{"239":1}],["Avionics Module Assembly",4,{"67":10,"99":404,"210":1,"211":3,"212":1,"213":3},{"240":1}],["Escape Module Assembly",4,{"24":124,"129":1800,"157":2,"158":5,"235":1,"236":1,"240":1},{"241":1}],["Attitude Control Module Assembly",4,{"67":1,"99":3,"122":16,"213":1,"214":4},{"242":1}],["Power Module Assembly",4,{"67":4,"99":70,"157":250,"158":585,"203":1},{"243":5}],["Thermal Module Assembly",4,{"3":500,"121":10,"172":474,"209":2},{"244":1}],["Propulsion Module Assembly",4,{"69":1500,"99":5,"124":495,"234":1},{"245":1}],["Sulfur Dioxide Plasma Catalysis",1,{"2":4,"5":64},{"24":36,"51":32}],["Parkes Process",1,{"106":189,"194":10049},{"60":99,"61":1}],["Bicarbonate Solvay Process",1,{"6":44,"11":100,"24":18,"45":117},{"28":168,"78":111}],["Solvay-Hou Process",1,{"3":34,"6":44,"24":18,"45":117},{"77":106,"110":107}],["Bicarbonate Solvay-Hou Process",1,{"3":34,"6":88,"24":36,"45":117},{"28":168,"110":107}],["Sodium Bicarbonate Calcination",1,{"28":168},{"6":44,"24":18,"77":106}],["Epoxy Stoichiometry and Packaging",2,{"197":2},{"136":1}],["PEDOT Algae Growing",3,{"6":740,"24":150,"36":720},{"200":400}],["BPA Algae Growing",3,{"6":1150,"24":250},{"108":400}],["Novolak Algae Growing",3,{"6":1100,"24":250},{"140":400}],["Hydrochloric Redox",1,{"2":2,"76":71},{"81":73}],["Hydrofluoric Redox",1,{"2":2,"116":38},{"82":40}],["Methane Combustion",1,{"8":16,"23":64},{"6":44,"24":36}],["Carbon Monoxide Arc Decomposition",1,{"7":112},{"6":44,"23":32}],["Hydrogen Propellant Unbundling",1,{"170":100},{"2":97,"66":2,"169":1}],["Sulfur Combustion",1,{"23":32,"51":32},{"5":64}],["Triple Superphosphate Acid Extraction",1,{"24":36,"35":234,"55":98},{"83":64}],["Shuttle Integration",5,{"165":1,"240":1,"241":3,"242":1,"243":2,"244":1,"245":1},{}],["Light Transport Integration",5,{"148":6,"166":1,"239":4,"240":1,"241":1,"242":2,"243":4,"244":1,"245":2},{}],["Heavy Transport Integration",5,{"148":36,"168":1,"240":3,"241":1,"242":6,"243":6,"244":3,"245":9},{}],["Warehouse Construction",0,{"44":400000,"69":350000,"70":200000},{}],["Extractor Construction",0,{"44":250000,"69":300000,"125":3000,"237":1,"243":6},{}],["Refinery Construction",0,{"44":600000,"69":300000,"70":200000,"104":2,"237":12,"238":2,"240":2,"243":16,"244":4},{}],["Bioreactor Construction",0,{"24":1400000,"41":300000,"44":500000,"56":300000,"69":100000,"70":300000,"74":25000,"180":125000,"237":16,"238":12,"240":3,"243":8},{}],["Factory Construction",0,{"44":900000,"69":1100000,"70":700000,"237":4,"238":40,"240":8,"243":20,"244":6},{}],["Shipyard Construction",0,{"44":1500000,"69":2000000,"70":1000000,"237":8,"238":60,"240":10,"243":24,"244":6},{}],["Spaceport Construction",0,{"44":3000000,"69":1600000,"70":2500000,"101":200000,"237":50,"238":180,"240":40,"243":150,"244":60},{}],["Marketplace Construction",0,{"44":3000000,"69":2500000,"70":3000000,"101":500000,"133":6,"235":80,"240":160,"243":60,"244":40},{}],["Habitat Construction",0,{"24":300000,"44":5000000,"56":200000,"69":4000000,"70":5000000,"101":1000000,"133":12,"235":240,"240":200,"243":240,"244":320},{}],["Tank Farm Construction",0,{"44":200000,"69":50000,"70":50000,"171":200000,"237":2},{}]]};
const N=DATA.prods,P=DATA.procs.map((p,i)=>({i,name:p[0],type:p[1],inp:p[2],out:p[3]}));
const TYPE={0:'Construction site',1:'Refinery',2:'Factory',3:'Bioreactor',4:'Shipyard',5:'Dry dock'};
const BLD={Warehouse:1,Extractor:2,Refinery:3,Bioreactor:4,Factory:5,Shipyard:6,Spaceport:7,Marketplace:8,Habitat:9,'Tank Farm':10},SHP={Shuttle:4,'Light Transport':2,'Heavy Transport':3};
P.forEach(p=>{if(Object.keys(p.out).length)return;const m=p.name.match(/^(.*) (Construction|Integration)$/);if(!m)return;
  const id=m[2]==='Construction'?1000+BLD[m[1]]:2000+SHP[m[1]];if(!id||isNaN(id))return;N[id]=m[1];p.out={[id]:1}});
const img=id=>id>=2000?'shipimg.php?t='+(id-2000)+'&v=1&s=1':id>=1000?'bimg.php?t='+(id-1000):'rimg.php?p='+id;
const makers={};P.forEach(p=>{for(const k in p.out)(makers[k]=makers[k]||[]).push(p)});
const users={};P.forEach(p=>{if(/Unbundling/.test(p.name))return;for(const k in p.inp)(users[k]=users[k]||[]).push(p)});
const CSS=`.pc-bar{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin:4px 0 14px}
.pc-wrap{overflow:auto;padding:6px 0 18px}
.pc-hs{position:sticky;bottom:0;z-index:5;overflow-x:auto;overflow-y:hidden;height:18px;background:#0b111bcc;border-top:1px solid #2a3648;scrollbar-color:#8fe3ff #121a26;scrollbar-width:auto}.pc-hs-in{height:1px}.pc-hs::-webkit-scrollbar{height:14px}.pc-hs::-webkit-scrollbar-thumb{background:#4f90ff;border-radius:7px}.pc-hs::-webkit-scrollbar-track{background:#121a26}
.pc-br{display:flex;align-items:center}
.pc-kids{display:flex;flex-direction:column;padding-left:34px;position:relative}
.pc-kids::before{content:'';position:absolute;left:0;top:50%;width:17px;border-top:2px solid #2a3648}
.pc-kids>.pc-br{position:relative;padding:5px 0}
.pc-kids>.pc-br::before{content:'';position:absolute;left:-17px;top:50%;width:17px;border-top:2px solid #2a3648}
.pc-kids>.pc-br::after{content:'';position:absolute;left:-17px;top:0;bottom:0;border-left:2px solid #2a3648}
.pc-kids>.pc-br:first-child::after{top:50%}.pc-kids>.pc-br:last-child::after{bottom:50%}.pc-kids>.pc-br:only-child::after{display:none}
.pc-n{display:flex;flex-direction:column;gap:3px;background:#121a26;border:1px solid #2a3648;border-radius:10px;padding:8px 12px;width:210px;flex:none}
.pc-n.raw{border-color:#6b5a1c}.pc-n.loop{border-color:#6b2c2c}
.pc-top{display:flex;gap:8px;align-items:center}
.pc-top img{width:38px;height:38px;object-fit:contain;flex:none}
.pc-nm{font-weight:600;font-size:15px;line-height:1.25}
.pc-q{color:#8fe3ff;font-weight:600;font-size:14px}
.pc-t{font-size:12px;color:#8b9ab0}.pc-raw{color:#ffd24a}.pc-lp{color:#ff8f8f}
.pc-n select{font-size:12px;padding:3px 4px;width:100%}
.pc-have.none{color:#ff6b6b!important;font-weight:600}
.pc-proc{font-size:12px;padding:3px 6px;border:1px solid #2a3442;border-radius:4px;color:#8b9ab0;background:#0f1622;white-space:nowrap;overflow:hidden;line-height:1.3;margin-top:2px}.pc-proc>span{display:inline-block}.pc-fac{font-size:12px;font-weight:700;color:#9fb3cc;margin-top:3px;line-height:1.3}.pc-fac.ok{color:#3fd68a}.pc-fac.no{color:#ff6b6b}.pc-proc.mv>span{animation:pcmq var(--t,6s) ease-in-out infinite}@keyframes pcmq{0%,15%{transform:translateX(0)}50%,65%{transform:translateX(var(--dx))}100%{transform:translateX(0)}}@media (prefers-reduced-motion:reduce){.pc-proc{white-space:normal}.pc-proc.mv>span{animation:none}}.pc-big .pc-proc{font-size:14px}
.pc-also{font-size:11px;color:#8b9ab0}
.pc-tog{cursor:pointer;color:#8fe3ff;font-size:12px;user-select:none;margin-top:2px}
.pc-raws{margin-top:14px;background:#121a26;border:1px solid #2a3648;border-radius:8px;padding:10px 14px}
.pc-have{font-size:12px;color:#8b9ab0}.pc-have.click{cursor:pointer;text-decoration:underline dotted}
.pc-where{font-size:11px;color:#b7c3d4;background:#0b1018;border:1px solid #2a3648;border-radius:6px;padding:4px 6px;line-height:1.45}
.pc-where b{color:#e6ebf2;font-weight:600}.pc-have.ok{color:#5fd38d}.pc-have.part{color:#ffb547}
.pc-wd>summary{list-style:none}.pc-wd>summary::-webkit-details-marker{display:none}
.pc-usesel{color:#5fd38d!important;font-weight:600;border-color:#2f7a4c!important}
.pc-use{font-size:13px;color:#5fd38d}.pc-use.part{color:#ffb547}.pc-n.cov{border-color:#2f7a4c}
.pc-big .pc-use{font-size:14px}
.pc-mode{display:inline-flex;border:1px solid #2a3648;border-radius:8px;overflow:hidden}.pc-bar .pc-mode button{border:0;border-radius:0;background:#121a26;color:#8b9ab0}.pc-bar .pc-mode button.on{background:#1d3a52;color:#8fe3ff;font-weight:600}
.pc-n.use{border-color:#2f5a7a}.pc-ndl{font-size:12px;color:#b7c3d4}.pc-big .pc-ndl{font-size:13px}
.pc-n.sm{width:220px!important;position:relative}.pc-tip{position:fixed!important;z-index:99999!important;max-width:340px;background:#0b1018;border:1px solid #2f5a7a;border-radius:8px;padding:8px 11px;font-size:14px;line-height:1.45;color:#e6ebf2;box-shadow:0 4px 18px rgba(0,0,0,.6);pointer-events:none;display:none}.pc-tip>*{display:block}.pc-tip .pc-need{color:#8fe3ff;font-weight:600;margin:2px 0}.pc-tip .pc-t,.pc-tip .pc-ndl,.pc-tip .pc-have,.pc-tip .pc-also{font-size:14px}.pc-tip .pc-where{margin-top:4px;font-size:13px}
.pc-wrap.rtl>.pc-in{width:max-content;min-width:100%;display:flex;justify-content:flex-end}
.rtl .pc-br{flex-direction:row-reverse}
.rtl .pc-kids{padding-left:0;padding-right:34px}.pc-big .rtl .pc-kids{padding-left:0;padding-right:44px}
.rtl .pc-kids::before{left:auto;right:0}
.rtl .pc-kids>.pc-br::before,.rtl .pc-kids>.pc-br::after{left:auto;right:-17px}
.pc-big .rtl .pc-kids>.pc-br::before,.pc-big .rtl .pc-kids>.pc-br::after{left:auto;right:-22px}
.rtl .pc-tog{text-align:right}
.pc-wrap.dn>.pc-in{width:max-content;min-width:100%;display:flex;justify-content:center}
.pc-big .dn .pc-br{flex-direction:column;align-items:center}
.pc-big .dn .pc-kids{flex-direction:row;align-items:flex-start;padding:22px 0 0}
.pc-big .dn .pc-kids::before{left:50%;top:0;width:0;height:22px;border-top:0;border-left:2px solid #2a3648}
.pc-big .dn .pc-kids>.pc-br{padding:22px 7px 0}
.pc-big .dn .pc-kids>.pc-br::before{left:50%;top:0;width:0;height:22px;border-top:0;border-left:2px solid #2a3648}
.pc-big .dn .pc-kids>.pc-br::after{left:0;right:0;top:0;bottom:auto;height:0;border-left:0;border-top:2px solid #2a3648}
.pc-big .dn .pc-kids>.pc-br:first-child::after{top:0;left:50%}.pc-big .dn .pc-kids>.pc-br:last-child::after{bottom:auto;right:50%}
.pc-big .dn .pc-tog{text-align:center}
.pc-foc{cursor:pointer;color:#ffd24a;font-size:14px;text-align:center;user-select:none;margin-top:2px}.pc-foc:hover{text-decoration:underline}
.pc-trail{display:flex;flex-wrap:wrap;align-items:center;gap:4px;font-size:17px;margin:0 0 10px;padding:8px 12px;background:#121a26;border:1px solid #6b5a1c;border-radius:8px}
.pc-trail .pc-up{margin-left:auto;font-size:15px}.pc-trail .pc-up+.pc-full{margin-left:6px}.pc-back{color:#ffd24a;border-color:#6b5a1c}.pc-back:disabled{opacity:.4;cursor:default}.pc-nav{display:inline-flex;gap:6px}.pc-navtop{display:flex;justify-content:center;margin:0 0 10px}.pc-navtop .pc-back.big{width:130px;text-align:center;justify-content:center;padding-left:0;padding-right:0}.pc-back.big{background:#ffd24a;color:#1a1300;border:2px solid #ffe58a;font-weight:700;font-size:17px;padding:7px 16px;box-shadow:0 0 12px rgba(255,210,74,.6)}.pc-back.big:hover{box-shadow:0 0 18px rgba(255,210,74,.9)}.pc-back.big:disabled{background:#3a3320;color:#9a8a50;border-color:#6b5a1c;box-shadow:none}.pc-trail a{color:#8fe3ff}.pc-trail .pc-cur{color:#ffd24a}.pc-trail .pc-tl,.pc-trail .pc-sep{color:#8b9ab0}.pc-trail .pc-full{margin-left:auto;font-size:15px}
.pc-bar.stick{position:sticky!important;z-index:50;background:#0b1018;padding:8px 0;margin-top:0;box-shadow:0 6px 10px -6px rgba(0,0,0,.8)}
.pc-raws h3{font-size:15px;margin:0 0 6px;color:#ffd24a}
.pc-ptp summary{cursor:pointer;list-style:none}.pc-ptp summary::-webkit-details-marker{display:none}.pc-ptp summary h3{display:inline}.pc-ptp summary h3:after{content:' ▾';color:#8b9ab0}.pc-ptp:not([open]) summary h3:after{content:' ▸'}.pc-ptp h4{margin:12px 0 4px;color:#8bb8ff;font-size:15px}.pc-ptt{border-collapse:collapse;width:100%;max-width:720px}.pc-ptt th,.pc-ptt td{text-align:left;padding:3px 10px 3px 0;border-bottom:1px solid #1f2a3a}.pc-ptt th{color:#8b9ab0;font-weight:600}.pc-ptt td:not(:first-child),.pc-ptt th:not(:first-child){text-align:right}.pc-ptt a{color:#e6edf6;text-decoration:none;border-bottom:1px dotted #5a6a80}.pc-ptt a:hover{color:#ffd24a}
.pc-title{font-size:22px;margin:4px 0 6px;color:#8fe3ff}.pc-big{font-size:16px}.pc-big .note{font-size:16px}
.pc-big .pc-bar select,.pc-big .pc-bar input,.pc-big .pc-bar button{font-size:16px;padding:7px 10px}
.pc-big .pc-n{width:280px;padding:11px 14px;gap:5px}
.pc-big .pc-top img{width:52px;height:52px}
.pc-big .pc-nm{font-size:18px}.pc-big .pc-q{font-size:17px}
.pc-big .pc-t,.pc-big .pc-have,.pc-big .pc-tog,.pc-big .pc-n select{font-size:14px}
.pc-big .pc-also,.pc-big .pc-where{font-size:13px}
.pc-big .pc-kids{padding-left:44px}.pc-big .pc-kids::before,.pc-big .pc-kids>.pc-br::before{width:22px}
.pc-big .pc-kids>.pc-br::before,.pc-big .pc-kids>.pc-br::after{left:-22px}
.pc-big .pc-kids>.pc-br{padding:7px 0}
.pc-big .pc-raws{font-size:16px}.pc-big .pc-raws h3{font-size:18px}
.pc-sw{display:flex;justify-content:space-between;gap:6px;font-size:12px;margin:2px 0}.pc-sw a{color:#8fe3ff;text-decoration:none;border:1px solid #2f5a7a;border-radius:6px;padding:1px 7px;position:relative}.pc-sw a:hover{background:#16314a;text-decoration:underline}.pc-big .pc-sw{font-size:13px}
.pc-sw a[data-m=from]{color:#ffd24a;border-color:#6b5a1c}.pc-sw a[data-m=from]:hover{background:#2a2410}
.pc-wrap.ls{overflow:visible}.pc-wrap.ls>.pc-in{width:auto;display:block}.pc-wrap.ls .pc-navtop{justify-content:flex-start}
.pc-wrap.ls .pc-br{display:block;padding:0}
.pc-wrap.ls .pc-kids{display:block;padding:0 0 0 30px;margin-left:26px;position:relative}.pc-wrap.ls .pc-kids::before{display:none}
.pc-wrap.ls .pc-kids>.pc-br{position:relative;padding:8px 0 0}
.pc-wrap.ls .pc-kids>.pc-br::before{content:'';position:absolute;left:-30px;top:43px;width:28px;height:0;border-top:2px solid #2a3648;border-left:0}
.pc-wrap.ls .pc-kids>.pc-br::after{content:'';display:block;position:absolute;left:-30px;right:auto;top:0;bottom:0;height:auto;border-top:0;border-left:2px solid #2a3648}
.pc-wrap.ls .pc-kids>.pc-br:last-child::after{bottom:auto;height:44px}
.pc-wrap.ls .pc-n{display:inline-flex;flex-direction:row;flex-wrap:nowrap;align-items:center;width:auto!important;max-width:none;gap:6px 18px;padding:8px 14px}
.pc-wrap.ls .pc-n .pc-top{min-width:240px}.pc-wrap.ls .pc-n select,.pc-wrap.ls .pc-proc{width:auto;max-width:280px;margin:0}
.pc-wrap.ls .pc-tog,.pc-wrap.ls .pc-foc{margin:0;text-align:left}
.pc-view{color:#8fe3ff}.pc-zl{color:#8b9ab0;min-width:44px;align-self:center}.pc-zrow{display:flex;justify-content:center;margin:0 0 8px}.pc-zrow .pc-nav{gap:6px;align-items:center}.pc-zrow button{font-size:16px;padding:6px 12px}
.pc-wrap.sc .pc-n{width:170px!important;padding:6px 9px;gap:2px}.pc-wrap.sc .pc-top img{width:30px;height:30px}.pc-wrap.sc .pc-nm{font-size:14px}.pc-wrap.sc .pc-q{font-size:13px}
.pc-wrap.sc .pc-sw,.pc-wrap.sc .pc-fac,.pc-wrap.sc .pc-proc,.pc-wrap.sc .pc-foc,.pc-wrap.sc .pc-use,.pc-wrap.sc .pc-have{display:none}.pc-wrap.sc .pc-n select{font-size:12px;padding:2px}.pc-wrap.sc .pc-tog{font-size:12px}
.pc-big .pc-wrap.sc .pc-kids>.pc-br{padding:16px 4px 0}.pc-big .pc-wrap.sc .pc-kids{padding-top:16px}.pc-big .pc-wrap.sc .pc-kids::before,.pc-big .pc-wrap.sc .pc-kids>.pc-br::before{height:16px}
.pc-wrap.zm{cursor:grab}.pc-wrap.zm.drag{cursor:grabbing;user-select:none}`;
const CNT=new Set([126,127,130,133,144,145,146,147,148,149,150,154,155,156,157,158,165,166,167,168,175,202,204,205,206,207,208,209,210,211,212,214,215,221,222,224,225,226,227,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245]),UF={units:1,kg:1,t:1e3,kt:1e6};/* units for a bulk item = 1 kg each (Mark, 21 Nov) */
/* LST (Mark 24 Nov 2026): SkippyChain as an indented list (top to bottom, like folders) instead of the wide tree – fits long chains on screen. A "Wide tree"/"List" button swaps between them. */
/* Other ways to fit long chains (Mark 24 Nov 2026) – picked from the View drop-down */
const VIEWS=[['tree','Wide tree','dn'],['small','Small cards','dn sc'],['level','One level','dn'],['list','List','ls']];/* Mark 24 Nov: Wrap rows dropped; zoom is on every view */
try{const v=localStorage.getItem('pcView');if(v&&VIEWS.some(x=>x[0]===v))S.view=v}catch(e){}
const vw=()=>S.view||'tree',vcls=()=>(VIEWS.find(v=>v[0]===vw())||VIEWS[1])[2];
let CMV=null,REDRAW=null;/* LIVE 21 Nov 2026 (tested on ?beta=1 – Mark) *//* grams per unit of counted items (modules etc.), from tidy.js – for kg/t/kt on them (Mark, 21 Nov) */
fetch('vendor/tidy.js',{cache:'force-cache'}).then(r=>r.text()).then(t=>{const m=/const MV = (\{.*?\});/.exec(t);if(m){CMV=JSON.parse(m[1]);try{REDRAW&&REDRAW()}catch(e){}}}).catch(()=>{});
/* LIVE v59: "Made from" / "Used in" links on every box, and Used in opens 1 level by default */

 /* ONE = show the process on single-recipe boxes (test) */
const FBT={1:3,2:5,3:4,4:6,5:6},FBN={3:'Refinery',4:'Bioreactor',5:'Factory',6:'Shipyard'}
const facHTML=(t,ai)=>{const bt=FBT[t];if(!bt)return '<div class="pc-fac">🏗 Built on a construction site</div>';const nm=FBN[bt]+(t===5?' (dry dock)':'');
  if(ai===null)return '<div class="pc-fac">🏭 Needs a '+nm+'</div>';
  const Y=window.YIC||{},a=(Y.asts||[])[ai]||{},an=a.name||'',D=Y.D||{};let ok=0,bld=0,pl=0;
  (D.allB||[]).forEach(b=>{const B=b.Building||{};if(B.buildingType!==bt)return;const l=((b.Location&&b.Location.locations)||[]).find(x=>x.label===3);const n=(b.meta&&b.meta.asteroid&&b.meta.asteroid.name)||(l?'Asteroid #'+l.id:'');if(n!==an)return;if(B.status===3)ok++;else if(B.status===2)bld++;else if(B.status===1)pl++});
  if(ok)return '<div class="pc-fac ok">✓ '+nm+' – you have '+ok+'</div>';
  return '<div class="pc-fac no">✗ '+nm+' – none on '+String(an).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';')+(bld?' (1 being built)'.replace('1',bld):pl?' (planned only)':'')+'</div>'}
/* Still to produce → "Start it" (LIVE 2 Nov 2026, tested on ?beta=1 – Mark): an in-game link to a FREE building of the right kind
   (finished, nothing running), on the rock in use if one is picked. If every one is busy, the link shows a box saying so. */
const freeB=(t,an)=>{const bt=FBT[t];if(!bt)return null;const Y=window.YIC||{},D=Y.D||{},now=Date.now()/1000;let free=null,n=0,soon=0;
  (D.allB||[]).forEach(b=>{const B=b.Building||{};if(B.buildingType!==bt||B.status!==3)return;
    const l=((b.Location&&b.Location.locations)||[]).find(x=>x.label===3),nm=(b.meta&&b.meta.asteroid&&b.meta.asteroid.name)||(l?'Asteroid #'+l.id:'');
    if(an&&nm!==an)return;n++;
    const jobs=[].concat(b.Processors||[],b.DryDocks||[]).filter(x=>x.status===1);
    if(!jobs.length){if(!free)free=b;return}
    const f=Math.max.apply(null,jobs.map(x=>x.finishTime||0));if(!soon||f<soon)soon=f});
  return {free,n,soon:soon&&soon>now?soon-now:soon?0:null,nm:FBN[bt]}};
const busyBox=(msg)=>{let n=document.getElementById('pc-busy');if(n)n.remove();n=document.createElement('div');n.id='pc-busy';n.setAttribute('role','alert');
  n.style.cssText='position:fixed;z-index:99999;left:50%;top:50%;transform:translate(-50%,-50%);width:min(400px,calc(100vw - 32px));background:#0d1520;border:2px solid #ffb547;border-radius:12px;padding:18px 22px;color:#dbe7f5;font-size:16px;line-height:1.5;text-align:center;box-shadow:0 0 14px rgba(255,181,71,.6)';
  n.innerHTML='<button type="button" title="Close" style="position:absolute;top:6px;right:10px;background:none;border:0;color:#9aa8bb;font-size:20px;cursor:pointer">✕</button>'+msg;
  n.querySelector('button').onclick=()=>n.remove();document.body.appendChild(n);
  const off=e=>{if(!n.contains(e.target)){n.remove();document.removeEventListener('click',off,true)}};setTimeout(()=>document.addEventListener('click',off,true),0)};
const hm=s=>{s=Math.round(s/60);const h=Math.floor(s/60),m=s%60;return h?h+'h '+m+'m':m+'m'};
/* warn when a raw is set to "Mine it" but the chosen rock can't mine it (Mark, 29 Oct) */
const mineHTML=(id,ai,nr,q)=>{if(ai===null)return '';const Y=window.YIC||{},a=(Y.asts||[])[ai]||{},D=Y.D||{};
  const r=(D.owned||[]).find(x=>x.id===a.id);if(!r)return '';const c=r.Celestial||{};
  const ok=(c.scanStatus||0)>=4&&c.abundances&&Y.astAbund?(Y.astAbund(c.abundances)[id]||0)>0:!!((Y.SPEC||{})[c.celestialType]&&Y.SPEC[c.celestialType][1].includes(+id));
  return ok?'':'<div class="pc-fac no">✗ Can\'t mine this on '+String(a.name||'').replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';')+(nr?' – pick a recipe or fly it in':' – fly it in')+(()=>{const t=window.YICSRCTXT?window.YICSRCTXT(id,q||0,a.id):'';return t?' <b>('+t+')</b>':''})()+'</div>'};
const SW=id=>('<div class="pc-sw"><a href="#" data-fid="'+id+'" data-m="from">◂ Made from</a><a href="#" data-fid="'+id+'" data-m="use">Used in ▸</a></div>');
const tkg=n=>{const a=Math.abs(n);if(a>=1e6){const k=n/1e6;return (Math.abs(k)>=100?Math.round(k):+k.toFixed(2)).toLocaleString()+' kt'}if(a>=1000){const t=n/1000;return (Math.abs(t)>=100?Math.round(t):+t.toFixed(1)).toLocaleString()+' t'}return (a>=1||a===0?Math.round(n):+n.toPrecision(2)).toLocaleString()+' kg'};
const isB=id=>(id<1000)&&!CNT.has(+id),fu=(id,n)=>{if(!isB(id))return fmt(n);return tkg(n)};
const S={mode:'from',prod:170,amt:1e6,unit:'kt',choice:{},closed:new Set(),opened:new Set(),all:false,use:null}; /* use = asteroid index whose stock is used, or null */
const fmt=n=>n>=100?Math.round(n).toLocaleString():(+n.toPrecision(3)).toLocaleString();
const HS=[]; /* BK = Back button (live) */
const FS=[],cap=()=>({mode:S.mode,prod:S.prod,amt:S.amt,choice:{...S.choice},closed:new Set(S.closed),opened:new Set(S.opened),all:S.all,foc:S.foc||null,y:scrollY});const snap=()=>{;HS.push(cap());if(HS.length>50)HS.shift();FS.length=0};
const el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function opts(id,path){return(makers[id]||[]).filter(p=>!/Unbundling/.test(p.name)&&!Object.keys(p.inp).some(k=>path.includes(+k)))}
/* PCG (LIVE 12 Nov 2026, tested on ?beta=1): "SkippyChain ↗" from the game (extension 0.6.7). To switch off: PCG=false. */
/* CAS (LIVE 11 Nov 2026, tested on ?beta=1 – community request): changing the recipe on one box changes every box for that same product in the chain.
   Stored in S.choice as 'id:<item id>' so Back/Forward and resets carry it too.
   TO REVERT: set CAS=false (each box goes back to its own recipe choice). */
const chs=(key,id)=>{const v=S.choice['id:'+id];return v!==undefined?v:S.choice[key]};
const inF=k=>!S.foc||k===S.foc||k.startsWith(S.foc+'/');
function isOpen(key,d){if(vw()==='level'&&S.mode==='from'){const f=S.foc||'r';return f===key||f.startsWith(key+'/')}if(S.foc){if(S.foc.startsWith(key+'/'))return true;d-=S.foc.split('/').length-1}return S.closed.has(key)?false:(S.opened.has(key)||S.all)?true:d<3}
export function drawChain(m){
  if(!document.getElementById('pc-css')){const st=el('style');st.id='pc-css';st.textContent=CSS;document.head.appendChild(st)}
  let raws={},pool={};
  /* opened from another page in a new tab: ?pcp=<item id>&pca=<asteroid name> – applied once */
  if(!window.__pcUrl){window.__pcUrl=1;try{const q=new URLSearchParams(location.search),pp=+q.get('pcp'),pa=q.get('pca');
    if(pp&&N[pp]){S.mode='from';S.prod=pp;if(pp>=1000)S.amt=1}
    if(pa&&window.YIC){const i=(window.YIC.asts||[]).findIndex(x=>x.name===pa),s0=document.getElementById('ast');if(i>=0&&s0){s0.value=String(i)}}
    /* from the game (extension 0.6.7 "SkippyChain ↗" button, no Command Deck tab open): ?pcn=<process name>&pcr=<runs> */
    const pn=q.get('pcn');if(pn)window.__pcGo={n:pn,r:+q.get('pcr')||1};
    if(pp||pa||pn){q.delete('pcp');q.delete('pca');q.delete('pcn');q.delete('pcr');const qs=q.toString();history.replaceState(history.state,'',location.pathname+(qs?'?'+qs:'')+location.hash)}}catch(e){}}
  /* a game process (Manufacture Goods / Refine / Bioreactor window): open its main product, amount = runs × output, on that recipe */
  if(window.__pcGo){const g=window.__pcGo;window.__pcGo=null;const p=P.find(x=>x.name===g.n);
    if(p&&Object.keys(p.out).length){const id=+Object.keys(p.out).sort((a,b)=>p.out[b]-p.out[a])[0],r=Math.max(1,Math.min(1e7,Math.round(+g.r)||1));
      snap();S.mode='from';S.prod=id;S.amt=r*p.out[id];S.choice={r:p.i,['id:'+id]:p.i};S.closed.clear();S.opened.clear();S.all=false;S.foc=null;S.focus=null;S.anchor=null;
      const bulk=id<1000&&!CNT.has(id);if(bulk)S.unit=S.amt>=1e6?'kt':S.amt>=1e3?'t':'kg'}}
  const Y=window.YIC,as=document.getElementById('ast'),ai=as&&as.value!==''?+as.value:null;
  const have=id=>!Y||id>=1000?null:(ai===null?Y.pooled[id]:(Y.tot[ai]||{})[id])||0;
  const where=ai===null?'':' on '+esc(Y&&Y.asts[ai]?Y.asts[ai].name:'');
  const spots=id=>{const out=[];(Y&&Y.asts||[]).forEach((a,i)=>{if(ai!==null&&i!==ai)return;(a.buildings||[]).forEach(b=>{const v=b.items&&b.items[id];if(v)out.push([a.name,b.name+(b.lot?' · lot '+b.lot:''),v])})});return out.sort((x,y)=>y[2]-x[2])};
  const hv=(id,qty)=>{const h=have(id);if(h===null)return'';const c=h>=qty?'ok':h>0?'part':'';
    const txt=(h>=qty?'✓ You have '+fu(id,h):h>0?'You have '+fu(id,h)+' · short '+fu(id,qty-h):'None in stock')+where;
    if(!h)return'<div class="pc-have'+' none'+'">'+txt+'</div>';
    const s=spots(id),list=s.slice(0,8).map(x=>'<b>'+fu(id,x[2])+'</b> '+esc(x[1])+(ai===null?' <span style="color:#8b9ab0">('+esc(x[0])+')</span>':'')).join('<br>')+(s.length>8?'<br>…and '+(s.length-8)+' more':'');
    return'<details class="pc-wd"><summary class="pc-have click '+c+'">'+txt+' ▾</summary><div class="pc-where">'+list+'</div></details>'};
  const head=(id,qty)=>'<div class="pc-top"><img src="'+img(id)+'" alt="" loading="lazy" data-hide><div><div class="pc-nm">'+esc(N[id])+'</div><div class="pc-q">'+fu(id,qty)+'</div></div></div>'+SW(id)+(S.use!=null?'':hv(id,qty));
  const take=(id,qty)=>{if(S.use==null||!Y||id>=1000)return 0;if(pool[id]===undefined)pool[id]=((Y.tot[S.use]||{})[id])||0;const t=Math.min(pool[id],qty);pool[id]-=t;return t};
  /* Covered-from-stock cards can be opened to see how it's made (LIVE 2 Nov 2026, tested on ?beta=1 – Mark 31 Oct bug): opened, the inputs
     below it are shown as if made fresh – they don't use up stock again (CVF counts how deep we are inside one). */
  let CVF=0;
  function node(id,qty,path,key){
    if(S.use!=null&&!CVF&&!path.includes(id)){const got=take(id,qty);
      if(got>0&&got>=qty-1e-9){const cn=(Y.asts[S.use]||{}).name||'',canMake=(makers[id]||[]).length&&opts(id,path).length;
        if(canMake&&S.opened.has(key)){CVF++;let r;try{r=node0(id,qty,path,key)}finally{CVF--}
          const tp=r.querySelector('.pc-n .pc-top');if(tp)tp.insertAdjacentHTML('afterend','<div class="pc-use">✓ Covered from stock on '+esc(cn)+' · showing how it\'s made</div>');
          const nn=r.querySelector('.pc-n');if(nn)nn.classList.add('cov');return r}
        const br=el('div','pc-br'),c=el('div','pc-n cov',head(id,qty)+'<div class="pc-use">✓ Covered from stock on '+esc(cn)+'</div>');
        if(canMake){const t=el('span','pc-tog','show how it\'s made ▾');t.addEventListener('click',()=>{anc(key,t);S.opened.add(key);S.closed.delete(key);draw()});c.appendChild(t)}
        br.dataset.k=key;br.appendChild(c);return br}
      if(got>0){const r=node0(id,qty-got,path,key),tp=r.querySelector('.pc-n .pc-top');
        if(tp)tp.insertAdjacentHTML('afterend','<div class="pc-use part">Using '+fu(id,got)+' from stock · still need '+fu(id,qty-got)+'</div>');
        const q=r.querySelector('.pc-n .pc-q');if(q)q.textContent=fu(id,qty);return r}}
    return node0(id,qty,path,key)}
  function node0(id,qty,path,key){
    const br=el('div','pc-br'),all=makers[id]||[],o=opts(id,path);
    if(path.includes(id)){br.appendChild(el('div','pc-n loop',head(id,qty)+'<span class="pc-t pc-lp">made earlier in this chain</span>'));return br}
    const isRaw=id<=22,cv=chs(key,id),mine=isRaw&&(cv===undefined||cv===-1),pick=o.find(x=>x.i===cv)||o[0];
    const sel=(c,cur)=>{const s=el('select');
      if(isRaw){const m=el('option',null,'Mine it (raw)');m.value=-1;if(cur===-1)m.selected=true;s.appendChild(m)}
      o.forEach(x=>{const op=el('option');op.value=x.i;op.textContent=x.name;if(x===cur)op.selected=true;s.appendChild(op)});
      s.title='Changes every '+N[id]+' in this chain';s.addEventListener('change',()=>{anc(key,s);S.choice[key]=+s.value;S.choice['id:'+id]=+s.value;draw()});c.appendChild(s)};
    if(!all.length||!o.length||mine){const c=el('div','pc-n raw',head(id,qty));if(isRaw&&o.length)sel(c,-1);
      c.insertAdjacentHTML('beforeend','<span class="pc-t pc-raw">'+(isRaw?'Raw – mined'+(o.length?' · or made with '+o.length+' recipe'+(o.length>1?'s':''):''):'no recipe without a loop')+'</span>'+(isRaw?mineHTML(id,ai,o.length,qty):''));
      br.appendChild(c);if(inF(key))raws[id]=(raws[id]||0)+qty;return br}
    const p=pick,runs=qty/p.out[id],c=el('div','pc-n',head(id,qty));
    if(o.length>1||isRaw)sel(c,p);
    else {const d=el('div','pc-proc','<span>'+esc(p.name)+'</span>');d.title=p.name+' · '+TYPE[p.type];c.appendChild(d);setTimeout(()=>{const sp=d.firstChild;if(!d.isConnected||!sp)return;const o=sp.scrollWidth-d.clientWidth+12;if(o>4){d.style.setProperty('--dx',-o+'px');d.style.setProperty('--t',Math.max(5,3+o/15)+'s');d.classList.add('mv')}},60)}
    c.insertAdjacentHTML('beforeend',facHTML(p.type,ai));
    c.insertAdjacentHTML('beforeend','<span class="pc-t">'+(o.length>1?o.length+' recipes · ':esc(p.name)+' · ')+TYPE[p.type]+'</span>');
    const by=Object.entries(p.out).filter(([k])=>+k!==id).map(([k,v])=>fu(k,v*runs)+' '+esc(N[k]));
    if(by.length)c.insertAdjacentHTML('beforeend','<span class="pc-also">Also makes: '+by.join(', ')+'</span>');
    const op=isOpen(key,path.length),t=el('span','pc-tog',op?'hide how it\'s made ▴':'show how it\'s made ▾');
    if(vw()==='level'&&!op)t.textContent='open this level ▸';
    t.addEventListener('click',()=>{if(vw()==='level'){tipHide();snap();S.foc=op?(key.includes('/')?key.split('/').slice(0,-1).join('/'):null):key;if(S.foc==='r')S.foc=null;S.anchor=null;draw();return}anc(key,t);S.focus=op?null:key;if(op){S.closed.add(key);S.opened.delete(key)}else{S.opened.add(key);S.closed.delete(key)}draw()});c.appendChild(t);
    if(key!==(S.foc||'r')&&vw()!=='level'){const f=el('span','pc-foc','⌖ Focus on this');f.title='Show only this part of the chain';f.addEventListener('click',()=>{tipHide();snap();S.foc=key;S.anchor=null;draw();const b=M0.querySelector('.pc-trail');if(b)b.scrollIntoView({block:'center'})});c.appendChild(f)}
    br.dataset.k=key;br.appendChild(c);
    if(op){const k=el('div','pc-kids');for(const [i,v] of Object.entries(p.inp))k.appendChild(node(+i,v*runs,path.concat(id),key+'/'+i));br.appendChild(k)}
    return br}
  const M0=m;
  {M0.__pcUse=(id,md)=>{tipHide();snap();S.mode=md;S.prod=id;if(id>=1000)S.amt=1;S.choice={};S.closed.clear();S.opened.clear();S.all=false;S.focus=null;S.foc=null;S.anchor=null;draw();const r=M0.querySelector('[data-k="u"]>.pc-n,[data-k="r"]>.pc-n');if(r)r.scrollIntoView({block:'center',inline:'nearest'})};
    if(!M0.dataset.pcuse){M0.dataset.pcuse=1;M0.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.pc-sw a[data-fid]');if(!t||!M0.__pcUse||document.getElementById('vH')?.className!=='on')return;e.preventDefault();e.stopPropagation();M0.__pcUse(+t.dataset.fid,t.dataset.m)})}}
  const stick=bar=>{;bar.classList.add('stick');const h=document.querySelector('header'),p=h&&getComputedStyle(h).position;
    bar.style.top=(h&&(p==='sticky'||p==='fixed')?h.offsetHeight:0)+'px'};
  if(!window.__pcTipW){window.__pcTipW=1;addEventListener('scroll',()=>{const t=document.getElementById('pc-tip');if(t)t.style.display='none'},true);
    document.addEventListener('mouseover',e=>{const t=document.getElementById('pc-tip');if(t&&t.style.display!=='none'&&!e.target.closest('.pc-n'))t.style.display='none'})}
  if(!window.__pcStick){window.__pcStick=1;addEventListener('resize',()=>{const b=document.querySelector('.pc-bar.stick');if(b)stick(b)})}
  
  const fillPs=ps=>{const ALL=[...new Set(Object.keys(makers).concat(Object.keys(users)).map(Number))].sort((a,b)=>N[a].localeCompare(N[b]));
    [['Raw materials',x=>x<=22],['Products',x=>x>22&&x<1000],['Buildings',x=>x>=1000&&x<2000],['Ships',x=>x>=2000]].forEach(([lab,f])=>{const g=el('optgroup');g.label=lab;
      ALL.filter(f).forEach(id=>{const o=el('option');o.value=id;o.textContent=N[id];if(id===S.prod)o.selected=true;g.appendChild(o)});ps.appendChild(g)})};
  const backBtn=()=>{;const b=el('button','pc-back big','◂ Back');b.title=HS.length?'Go back to what you were looking at before':'Nothing to go back to yet';if(!HS.length)b.disabled=true;
    const go=h=>{tipHide();Object.assign(S,{mode:h.mode,prod:h.prod,amt:h.amt,choice:h.choice,closed:h.closed,opened:h.opened,all:h.all,foc:h.foc,focus:null,anchor:null});draw();requestAnimationFrame(()=>scrollTo(0,h.y))};b.addEventListener('click',()=>{if(!HS.length)return;FS.push(cap());go(HS.pop())});;const f=el('button','pc-back big','Forward ▸');f.title=FS.length?'Go forward again to what you were looking at':'Nothing to go forward to';if(!FS.length)f.disabled=true;f.addEventListener('click',()=>{if(!FS.length)return;HS.push(cap());go(FS.pop())});const w=el('span','pc-nav');w.appendChild(b);w.appendChild(f);return w};
  const navTop=inner=>{;const r=inner.firstElementChild;if(!r)return;const d=el('div','pc-navtop');d.appendChild(backBtn());r.prepend(d)};
  const viewBtn=()=>{const l=el('label',null,'View '),v=el('select','pc-view');v.title='Pick how the chain is shown';
    v.innerHTML=VIEWS.map(x=>'<option value="'+x[0]+'"'+(x[0]===vw()?' selected':'')+'>'+x[1]+'</option>').join('');
    v.addEventListener('change',()=>{tipHide();S.view=v.value;try{localStorage.setItem('pcView',S.view)}catch(e){}if(S.view==='level'&&S.mode==='from'){S.opened.clear();S.closed.clear();S.all=false}draw()});l.appendChild(v);return l};
  const zoomBar=(w,inner)=>{const g=el('span','pc-nav'),lab=el('span','pc-zl');
    const set=z=>{S.zoom=Math.max(.2,Math.min(1.5,z));inner.style.zoom=S.zoom;lab.textContent=Math.round(S.zoom*100)+'%';const b=w.nextElementSibling;if(b&&b._fit)b._fit()};
    const fit=()=>{inner.style.zoom=1;set(Math.min(1,(w.clientWidth-10)/inner.scrollWidth))};
    [['−',()=>set((S.zoom||1)-.1)],['+',()=>set((S.zoom||1)+.1)],['Fit to screen',fit]].forEach(([t,f])=>{const b=el('button','pc-view',t);b.addEventListener('click',f);g.appendChild(b)});g.appendChild(lab);
    w.addEventListener('mousedown',e=>{if(e.button||e.target.closest('.pc-n,button,select,a,input'))return;window.__pcDg={w,x:e.clientX,y:e.clientY,l:w.scrollLeft,t:scrollY};w.classList.add('drag');e.preventDefault()});
    if(!window.__pcDgW){window.__pcDgW=1;addEventListener('mousemove',e=>{const d=window.__pcDg;if(!d)return;d.w.scrollLeft=d.l-(e.clientX-d.x);scrollTo(scrollX,d.t-(e.clientY-d.y))});
      addEventListener('mouseup',()=>{const d=window.__pcDg;if(d){d.w.classList.remove('drag');window.__pcDg=null}})}
    requestAnimationFrame(()=>set(S.zoom||1));return g};
  const modeSw=()=>{;const g=el('span','pc-mode');[['from','Made from'],['use','Used in']].forEach(([v,t])=>{const b=el('button',S.mode===v?'on':null,t);
      b.addEventListener('click',()=>{if(S.mode!==v){snap();S.mode=v;S.foc=null;S.closed.clear();S.opened.clear();S.all=false;draw()}});g.appendChild(b)});return g};
  const tipEl=()=>{let t=document.getElementById('pc-tip');if(!t){t=el('div','pc-tip');t.id='pc-tip';document.body.appendChild(t)}return t};
  const tipHide=()=>{const t=document.getElementById('pc-tip');if(t)t.style.display='none'};
  const tipOn=(c,html)=>{c.addEventListener('mouseenter',()=>{const t=tipEl();t.innerHTML=html;t.style.display='block';
      const r=c.getBoundingClientRect(),w=t.offsetWidth,h=t.offsetHeight;let x=r.right+10,y=r.top;
      if(x+w>innerWidth-8)x=Math.max(8,r.left-w-10);if(y+h>innerHeight-8)y=Math.max(8,innerHeight-h-8);t.style.left=x+'px';t.style.top=y+'px'});
    c.addEventListener('mouseleave',tipHide)};
  const compact=c=>{let t='<b>'+(c.querySelector('.pc-nm')||{}).innerHTML+'</b>';
    [...c.children].forEach(x=>{if(x.matches('details.pc-wd')){const sm=x.querySelector('summary'),wh=x.querySelector('.pc-where');
        const k=el('div',sm.className.replace('click',''),sm.textContent.replace(/\s*▾$/,''));x.replaceWith(k);if(wh)t+='<span>Where it is:</span><span class="pc-where">'+wh.innerHTML+'</span>'}
      else if(x.matches('.pc-t,.pc-also')){t+='<span class="'+x.className+'">'+x.innerHTML+'</span>';x.remove()}});
    const q=c.querySelector('.pc-q');if(q&&!/^Need/.test(q.textContent))q.textContent='Need '+q.textContent;
    {const hl=[...c.children].find(x=>x.matches('.pc-have'));if(hl)c.appendChild(hl)}
    c.classList.add('sm');tipOn(c,t)};
  function unode(id,path,key,d,via){
    const br=el('div','pc-br'),outs=[];
    (users[id]||[]).forEach(p=>{for(const k in p.out)if(!path.includes(+k)&&+k!==id)outs.push([+k,p])});
    const c=el('div','pc-n sm'+(d?' use':''),'<div class="pc-top"><img src="'+img(id)+'" alt="" loading="lazy" data-hide><div><div class="pc-nm">'+esc(N[id])+'</div></div></div>'+SW(id));
    let t='<b>'+esc(N[id])+'</b>';
    if(Y&&id<1000){const v=have(id);c.insertAdjacentHTML('beforeend','<div class="pc-have'+(v>0?' ok':'')+'">'+(v>0?'You have '+fu(id,v):'None in stock')+'</div>');
      const sp=v>0?spots(id):[];if(sp.length)t+='<span>Where it is:</span><span class="pc-where">'+sp.slice(0,8).map(x=>'<b>'+fu(id,x[2])+'</b> '+esc(x[1])+(ai===null?' ('+esc(x[0])+')':'')).join('<br>')+(sp.length>8?'<br>…and '+(sp.length-8)+' more':'')+'</span>'}
    if(via){const pa=path[path.length-1],per=via.inp[pa]/via.out[id];
      if(Y&&pa<1000){const hp=have(pa)||0,can=Math.floor(hp/per+1e-9);
        t+='<span class="pc-need">You can make '+can.toLocaleString()+' '+esc(N[id])+' with your '+fu(pa,hp)+' '+esc(N[pa])+'</span>'}
      t+='<span class="pc-t">Needs '+fmt(per)+' '+esc(N[pa])+' for each one</span>';
      t+='<span class="pc-t">'+esc(via.name)+' · '+TYPE[via.type]+'</span>';
      const oth=Object.keys(via.inp).filter(k=>+k!==path[path.length-1]).map(k=>esc(N[k]));
      if(oth.length)t+='<span class="pc-ndl">Also needs: '+oth.join(', ')+'</span>'}
    if(!outs.length)t+='<span class="pc-t">'+(id>=1000?'Final build':'Not used in any further recipe')+'</span>';
    tipOn(c,t);
    if(!outs.length){br.appendChild(c);return br}
    const op=S.closed.has(key)?false:S.opened.has(key)?true:d<1;
    const tg=el('span','pc-tog',op?'hide uses ▴':'show '+outs.length+' use'+(outs.length>1?'s':'')+' ▾');
    tg.addEventListener('click',()=>{tipHide();anc(key,tg);if(op){S.closed.add(key);S.opened.delete(key)}else{S.opened.add(key);S.closed.delete(key)}draw()});c.appendChild(tg);
    br.dataset.k=key;    br.appendChild(c);
    if(op){const k=el('div','pc-kids');outs.sort((a,b)=>N[a[0]].localeCompare(N[b[0]])).forEach(([o,p])=>k.appendChild(unode(o,path.concat(id),key+'/'+p.i+':'+o,d+1,p)));br.appendChild(k)}
    return br}
  function drawUse(){
    m.appendChild(el('div','note','Pick a product. Everything it is used in opens out below it. One stage opens to start with;'+' click "show uses" to go further. Hover over a card to see the recipe, the other inputs it needs, and your stock.'));
    const bar=el('div','pc-bar'),ps=el('select'),b2=el('button',null,'Close all');
    fillPs(ps);
    ps.addEventListener('change',()=>{snap();S.prod=+ps.value;if(S.prod>=1000)S.amt=1;S.choice={};S.closed.clear();S.opened.clear();draw()});
    b2.addEventListener('click',()=>{S.closed.clear();S.opened.clear();S.closed.add('u');draw()});
    const l1=el('label',null,'Product ');l1.appendChild(ps);
    [modeSw(),l1,b2].forEach(x=>bar.appendChild(x));bar.appendChild(viewBtn());m.appendChild(bar);stick(bar);
    const w=el('div','pc-wrap '+(vw()==='level'?'dn':vcls())),inner=el('div','pc-in');inner.appendChild(unode(S.prod,[],'u',0,null));w.appendChild(inner);{w.classList.add('zm');const zr=el('div','pc-zrow');zr.appendChild(zoomBar(w,inner));w._zr=zr}navTop(inner);m.appendChild(w);if(w._zr)w.before(w._zr)}
  const anc=(key,n)=>{const c=n.closest('.pc-n');S.anchor=c?{k:key,top:c.getBoundingClientRect().top,left:c.getBoundingClientRect().left}:null};
  function draw(){REDRAW=draw;const y=scrollY,ow=M0.querySelector('.pc-wrap.dn'),sl=ow?ow.scrollLeft:null;M0.style.minHeight=M0.offsetHeight+'px';draw0();M0.style.minHeight='';scrollTo(scrollX,y);
    const nw=M0.querySelector('.pc-wrap.dn');if(nw)nw.scrollLeft=sl!==null?sl:(nw.scrollWidth-nw.clientWidth)/2;
    if(S.anchor){const a=S.anchor;S.anchor=null;const c=M0.querySelector('[data-k="'+window.CSS.escape(a.k)+'"]>.pc-n');if(c){const r=c.getBoundingClientRect();scrollBy(0,r.top-a.top);const cw=c.closest('.pc-wrap.dn');if(cw)cw.scrollLeft+=r.left-a.left}}
    hsBar()}
  // Sideways scroll bar kept at the bottom of the screen (HSB)
  function hsBar(){const w=M0.querySelector('.pc-wrap.dn');if(!w)return;let b=w.nextElementSibling;
    if(!b||!b.classList.contains('pc-hs')){b=el('div','pc-hs');b.appendChild(el('div','pc-hs-in'));w.after(b);
      let lock=0;b.addEventListener('scroll',()=>{if(lock){lock=0;return}lock=1;w.scrollLeft=b.scrollLeft});
      w.addEventListener('scroll',()=>{if(lock){lock=0;return}lock=1;b.scrollLeft=w.scrollLeft});
      const fit=()=>{b.firstChild.style.width=w.scrollWidth+'px';b.style.display=w.scrollWidth>w.clientWidth+2?'':'none';b.scrollLeft=w.scrollLeft};
      b._fit=fit;try{new ResizeObserver(fit).observe(w.firstChild||w);new ResizeObserver(fit).observe(w)}catch(e){}}
    b._fit()}
  /* "Still to produce" totals (community request, LIVE 2 Nov 2026): walks the WHOLE chain (open or closed),
     with the recipes picked in the dropdowns, and adds up every made product across all branches – e.g. all the
     Aluminium Sheet a Heavy Transport needs, in one number. With "Use my stock on" set, stock is taken off first. */
  function totals(){const need={},via={},pl={};
    const tk=(id,q)=>{if(S.use==null||!Y||id>=1000)return 0;if(pl[id]===undefined)pl[id]=((Y.tot[S.use]||{})[id])||0;const t=Math.min(pl[id],q);pl[id]-=t;return t};
    const walk=(id,qty,path,key)=>{if(path.includes(id))return;qty-=tk(id,qty);if(qty<=1e-9)return;
      const o=opts(id,path);const cv=chs(key,id);if(!o.length||(id<=22&&(cv===undefined||cv===-1)))return;
      const p=o.find(x=>x.i===cv)||o[0];if(path.length){need[id]=(need[id]||0)+qty;via[id]=p.type}
      const runs=qty/p.out[id];for(const [i,v] of Object.entries(p.inp))walk(+i,v*runs,path.concat(id),key+'/'+i)};
    walk(S.prod,S.amt,[],'r');return {need,via}}
  function prodList(){const {need,via}=totals(),ids=Object.keys(need).map(Number),box=el('details','pc-raws pc-ptp');box.open=S.ptpOpen!==false;
    box.addEventListener('toggle',()=>{S.ptpOpen=box.open});
    box.appendChild(el('summary',null,'<h3>Still to produce – whole chain'+(S.use!=null?', after your stock on '+esc((Y.asts[S.use]||{}).name||''):'')+' ('+ids.length+')</h3>'));
    box.appendChild(el('div','note','Every product made somewhere in this chain, added up across all branches (open or closed), with the recipes you picked. Click a name to plan that total in one go.'));
    if(!ids.length){box.appendChild(el('div',null,'Nothing left to make'));return box}
    const own=S.use==null&&!!Y;
    [1,2,3,4,0].forEach(t=>{const g=ids.filter(i=>via[i]===t).sort((a,b)=>N[a].localeCompare(N[b]));if(!g.length)return;
      box.appendChild(el('h4',null,TYPE[t]+' ('+g.length+')'));
      const an=S.use!=null?((Y&&Y.asts[S.use])||{}).name:ai!==null?((Y&&Y.asts[ai])||{}).name:'',sc=Y&&FBT[t]&&window.GL&&window.GL.on&&window.GL.on();
      const st=()=>{const f=freeB(t,an);if(!f.n)return '<td class="pc-have none">No '+f.nm+(an?' on '+esc(an):'')+'</td>';
        if(f.free)return '<td>'+window.GL('/building/'+f.free.id,'Open a free '+f.nm+' in the game to start it').replace(' <a','<a')+'</td>';
        return '<td><a href="#" class="yicg pc-bz" data-nm="'+f.nm+'" data-an="'+esc(an||'')+'" data-soon="'+(f.soon==null?'':f.soon)+'">in game ↗</a></td>'};
      const tb=el('table','pc-ptt');tb.innerHTML='<tr><th>Product</th><th>Total needed</th>'+(own?'<th>You have'+where+'</th><th>Still to make</th>':'')+(sc?'<th>Start it</th>':'')+'</tr>'+g.map(i=>{const v=need[i];let x='';
        if(own){const h=have(i)||0;x='<td class="pc-have '+(h>=v?'ok':h>0?'part':'none')+'">'+(h?fu(i,h):'–')+'</td><td>'+(h>=v?'✓':fu(i,v-h))+'</td>'}
        return '<tr><td><a href="#" data-pt="'+i+'" data-pa="'+v+'">'+esc(N[i])+'</a></td><td>'+fu(i,v)+'</td>'+x+(sc?st():'')+'</tr>'}).join('');
      box.appendChild(tb)});
    box.addEventListener('click',e=>{const z=e.target.closest('a.pc-bz');if(z){e.preventDefault();e.stopPropagation();
      const sn=z.dataset.soon;busyBox('<div style="color:#ffb547;font-size:18px;font-weight:700;margin-bottom:6px">All busy</div>Sorry – all your '+({Refinery:'Refineries',Factory:'Factories'}[z.dataset.nm]||z.dataset.nm+'s')+(z.dataset.an?' on '+z.dataset.an:'')+' are busy right now.'+(sn===''?'':sn==='0'?'<br>One has finished – collect it in the game to free it up.':'<br>The first one is free in about '+hm(+sn)+'.'));return}
    const a=e.target.closest('a[data-pt]');if(!a)return;e.preventDefault();tipHide();snap();
      S.mode='from';S.prod=+a.dataset.pt;S.amt=+a.dataset.pa;S.choice={};S.closed.clear();S.opened.clear();S.all=false;S.foc=null;draw();scrollTo(0,0)});
    return box}
  function draw0(){m=M0;tipHide();
    raws={};pool={};const host=m;host.innerHTML='';m=el('div','pc-root pc-big');host.appendChild(m);
    m.appendChild(el('h2','pc-title','The SkippyChain'));
    if(S.mode==='use'){drawUse();return}
    m.appendChild(el('div','note','Pick a product. Its inputs '+'open out below it'+', back to raw materials. Where there is a dropdown, choose the recipe. '+(Y?'Each card shows what you hold in your warehouses and tank farms'+(ai===null?' across all asteroids':where)+' — use the asteroid box above to narrow it. ':'')+'Recipes from the game\'s own SDK.'));
    const bar=el('div','pc-bar'),ps=el('select'),am=el('input'),b1=el('button',null,'Open all levels'),b2=el('button',null,'Close all');
    fillPs(ps);
    const bulk=(S.prod<1000)&&!CNT.has(S.prod),cg=!bulk&&S.prod<1000&&CMV&&CMV[S.prod]?CMV[S.prod][0]:0;if(!cg||!S.cunit)S.cunit='units';const cw=cg&&S.cunit!=='units',uf=bulk?UF[S.unit]:cw?UF[S.cunit]*1000/cg:1;am.type='number';am.min=bulk?'any':1;am.step='any';am.value=+(S.amt/uf).toPrecision(6);am.style.width='90px';
    ps.addEventListener('change',()=>{snap();S.prod=+ps.value;if(S.prod>=1000)S.amt=1;S.choice={};S.closed.clear();S.opened.clear();S.all=false;S.foc=null;draw()});
    am.addEventListener('change',()=>{S.amt=bulk?Math.max(1,(+am.value||0)*uf):cw?Math.max(1,Math.floor((+am.value||0)*uf)):Math.max(1,Math.round(+am.value||1));draw()});
    b1.addEventListener('click',()=>{S.closed.clear();S.all=true;draw()});
    b2.addEventListener('click',()=>{S.closed.clear();S.opened.clear();S.all=false;S.closed.add(S.foc||'r');draw()});
    const l1=el('label',null,'Product '),l2=el('label',null,'Amount ');l1.appendChild(ps);l2.appendChild(am);if(bulk){const us2=el('select');us2.innerHTML=(['units','kg','t','kt']).map(u=>'<option'+(u===S.unit?' selected':'')+'>'+u+'</option>').join('');us2.title='Units';us2.addEventListener('change',()=>{const v=+am.value||1;S.unit=us2.value;S.amt=Math.max(1,v*UF[S.unit]);draw()});l2.appendChild(us2)}else if(S.prod<1000){if(cg){const us3=el('select');us3.innerHTML=['units','kg','t','kt'].map(u=>'<option'+(u===S.cunit?' selected':'')+'>'+u+'</option>').join('');us3.title='Units or weight';us3.addEventListener('change',()=>{const v=+am.value||1;S.cunit=us3.value;const nf=S.cunit==='units'?1:UF[S.cunit]*1000/cg;S.amt=Math.max(1,Math.floor(v*nf));draw()});l2.appendChild(us3);if(cw)l2.appendChild(document.createTextNode(' = '+S.amt.toLocaleString()+(S.amt===1?' unit':' units')))}else l2.appendChild(document.createTextNode(' each'))}
    [modeSw(),l1,l2,b1,b2].forEach(x=>bar.appendChild(x));bar.appendChild(viewBtn());
    /* 📌 Sticky – send the chain to Skippys Sticky Wall: a note plus a ⚙ box for every process still to run (same walk as
       "Still to produce", with the picked recipes and stock taken off), linked to the note. TEST on ?beta=1 (Mark, 29 Nov 2026) */
    if(/[?&]beta=1\b/.test(location.search)&&Y){const sb=el('button',null,'📌 Sticky');sb.type='button';sb.title='Put this chain on Skippys Sticky Wall (Captain\'s log on the Bridge)';
      const say=t=>{sb.textContent=t;setTimeout(()=>{sb.textContent='📌 Sticky'},2500)};
      sb.addEventListener('click',()=>{const ri=S.use!=null?S.use:ai,ra=ri!=null?Y.asts[ri]:null;if(!ra){say('Pick a rock first');return}
        const PN=new Set((window.YICPROCS||[]).map(q=>q[0])),run={},ord=[],pl={};
        const tk=(id,q)=>{if(S.use==null||id>=1000)return 0;if(pl[id]===undefined)pl[id]=((Y.tot[S.use]||{})[id])||0;const t=Math.min(pl[id],q);pl[id]-=t;return t};
        const walk=(id,qty,path,key)=>{if(path.includes(id))return;if(path.length)qty-=tk(id,qty);if(qty<=1e-9)return;
          const o=opts(id,path),cv=chs(key,id);if(!o.length||(id<=22&&(cv===undefined||cv===-1)))return;
          const p=o.find(x=>x.i===cv)||o[0],r=qty/p.out[id];if(!PN.size||PN.has(p.name)){if(!(p.name in run))ord.push(p.name);run[p.name]=(run[p.name]||0)+r}
          for(const [i,v] of Object.entries(p.inp))walk(+i,v*r,path.concat(id),key+'/'+i)};
        walk(S.prod,S.amt,[],'r');if(!ord.length){say('Nothing to make');return}
        const KEY='sk_captains_log',LKEY='sk_captains_log_links',ld=k=>{try{const v=JSON.parse(localStorage.getItem(k)||'[]');return Array.isArray(v)?v:[]}catch(e){return[]}};
        const a=ld(KEY),L=ld(LKEY),rk=+ra.id||null,rn=ra.name||null,uid=i=>Date.now().toString(36)+i+Math.random().toString(36).slice(2,6);
        let pp=null;for(let i=0;i<60&&!pp;i++){const x=2+(i%5)*19.5,py=10+Math.floor(i/5)*140;if(!a.some(n=>n.py!=null&&Math.abs((n.x||0)-x)<8&&Math.abs(n.py-py)<80))pp={x,py}}
        if(!pp)pp={x:2+Math.random()*70,py:10+Math.random()*200};
        const nid=uid('n');a.push({id:nid,text:'Make '+fu(S.prod,S.amt)+' '+N[S.prod],added:Date.now(),done:false,x:pp.x,py:pp.py,rot:+(Math.random()*4-2).toFixed(1),rock:rk,rockName:rn});
        ord.reverse().forEach((nm,i)=>{const id=uid(i);a.push({id,kind:'proc',proc:nm,runs:Math.max(1,Math.min(9999,Math.ceil(run[nm]-1e-9))),rock:rk,rockName:rn,added:Date.now(),x:Math.min(78,pp.x+19+i*1.2),py:pp.py+i*22,rot:0});L.push([nid,id])});
        try{localStorage.setItem(KEY,JSON.stringify(a));localStorage.setItem(LKEY,JSON.stringify(L))}catch(e){}
        say('✓ '+ord.length+' on the Sticky Wall')});
      bar.appendChild(sb)}
    if(Y&&Y.asts&&Y.asts.length){const us=el('select');us.className='pc-usesel';
      us.innerHTML='<option value="">Use my stock on (please select)</option>'+Y.asts.map((a,i)=>'<option value="'+i+'"'+(S.use===i?' selected':'')+'>Use my stock on '+esc(a.name)+'</option>').join('');
      us.addEventListener('change',()=>{S.use=us.value===''?null:+us.value;draw()});bar.prepend(us)}
    m.appendChild(bar);stick(bar);
    const w=el('div','pc-wrap '+vcls());const inner=el('div','pc-in');inner.appendChild(node(S.prod,S.amt,[],'r'));w.appendChild(inner);{w.classList.add('zm');const zr=el('div','pc-zrow');zr.appendChild(zoomBar(w,inner));w._zr=zr}
    if(S.foc){const f=inner.querySelector('[data-k="'+window.CSS.escape(S.foc)+'"]');if(f){inner.innerHTML='';inner.appendChild(f)}else S.foc=null}
    if(S.foc){const tr=el('div','pc-trail'),ks=S.foc.split('/');tr.appendChild(el('span','pc-tl','Showing: '));
      ks.forEach((x,i)=>{const k=ks.slice(0,i+1).join('/'),nm=N[i?+x:S.prod],last=i===ks.length-1;if(i)tr.appendChild(el('span','pc-sep',' › '));
        const a=el(last?'b':'a',last?'pc-cur':null,esc(nm));if(!last){a.href='#';a.addEventListener('click',e=>{e.preventDefault();snap();S.foc=i?k:null;S.anchor=null;draw()})}tr.appendChild(a)});
      {const up=el('button','pc-up','▲ Up one level');up.title='Show the box above this one';up.addEventListener('click',()=>{snap();S.foc=ks.length>2?ks.slice(0,-1).join('/'):null;S.anchor=null;draw()});tr.appendChild(up)}
      const all=el('button','pc-full','Show whole chain');all.addEventListener('click',()=>{snap();S.foc=null;S.anchor=null;draw()});tr.appendChild(all);m.appendChild(tr)}navTop(inner);m.appendChild(w);if(w._zr)w.before(w._zr);
    w.querySelectorAll('.pc-n').forEach(compact);
    const r=Object.entries(raws).sort((a,b)=>b[1]-a[1]);
    m.appendChild(el('div','pc-raws','<h3>'+(S.use!=null?'Still to mine or buy (open branches, after your stock)':'Raw materials in the open branches')+'</h3>'+(r.length?r.map(([k,v])=>{const h=S.use!=null?null:have(+k);const src=ai!==null&&window.YICSRCTXT&&mineHTML(+k,ai,0)?window.YICSRCTXT(k,v,(Y.asts[ai]||{}).id):'';return fu(k,v)+' '+esc(N[k])+(h===null?'':' <span class="pc-have '+(h>=v?'ok':h>0?'part':'')+'">('+(h>=v?'✓ have '+fu(k,h):'have '+fu(k,h))+')</span>')+(src?' <span class="pc-have part">– '+src+'</span>':'')}).join('<br>'):'Open more branches to see them')));
    m.appendChild(prodList());
  }
  if(as&&!as.dataset.pc){as.dataset.pc=1;as.addEventListener('change',()=>{if(document.getElementById('vH')?.className==='on')drawChain(document.getElementById('main'))})}
  draw();
}

/* Adds The SkippyChain button (gold) next to Today's Workload, in the #seg0 group that app.js builds. */
{
  const CSS='#vH{color:#ffd24a!important;font-weight:600;transition:box-shadow .2s,color .2s,border-color .2s}#vH:hover,#vH:focus-visible,#vH.on{color:#ffe680!important;border-color:#ffd24a!important;box-shadow:0 0 6px rgba(255,210,74,.9),0 0 18px rgba(255,190,40,.55)!important;text-shadow:0 0 6px rgba(255,210,74,.7)}';
  const hook=()=>{
    const vn=document.getElementById('vN'),main=document.getElementById('main');
    if(!vn||!main||document.getElementById('vH'))return;
    if(!document.getElementById('vH-css')){const st=document.createElement('style');st.id='vH-css';st.textContent=CSS;document.head.appendChild(st)}
    const b=document.createElement('button');b.id='vH';b.textContent='The SkippyChain';vn.after(b);
    b.addEventListener('click',e=>{
      e.stopPropagation();
      document.querySelectorAll('button.on').forEach(x=>x.classList.remove('on'));try{window.YIC.view='M'}catch(e){} /* tell the main page an add-on page is showing */
      b.className='on';document.querySelectorAll('.ddm').forEach(d=>d.style.display='none');
      drawChain(main);
    });
  };
  document.addEventListener('click',e=>{const b=document.getElementById('vH'),t=e.target.closest&&e.target.closest('button[id^="v"]');if(b&&t&&t!==b)b.className=''},true);
  setInterval(hook,700); /* keeps the button in place if the header is rebuilt on refresh */
  /* "SkippyChain ↗" in the game (extension 0.6.7): the extension posts the process, runs and rock here, into this open Command Deck tab */
  addEventListener('message',e=>{const d=e.data;if((e.source!==window)||e.origin!==location.origin||!d||d.type!=='yic-chain'||typeof d.n!=='string'||d.n.length>120)return;
    window.__pcGo={n:d.n,r:+d.r||1};
    if(typeof d.a==='string'&&window.YIC){const i=(window.YIC.asts||[]).findIndex(x=>x.name===d.a),s0=document.getElementById('ast');if(i>=0&&s0)s0.value=String(i)}
    const go=(k=0)=>{const b=document.getElementById('vH');if(b){b.click();scrollTo(0,0)}else if(k<40)setTimeout(()=>go(k+1),250)};go()});
}
