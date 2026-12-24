// Gintillion answer banks.
// Tiers 0..5 score 10, 15, 30, 60, 85, 100. "Name=alias=alias" lists accepted spellings.
// Rarity is an editorial call, not player statistics.

// Cocktails: name=aliases|tier|tags. One list feeds every prompt in FROM_COCKTAILS.
// g gin, v vodka, r rum, t tequila/mezcal, w whiskey, b brandy, c sparkling wine, f coffee, m vermouth,
// i Campari/Aperol, l lime, h served hot, d cream/dairy/coconut, o place in name, n person in name, x animal in name, y colour in name
const COCKTAILS = `
Martini=dry martini=gin martini|0|gvm
Vodka Martini|1|vm
Dirty Martini|1|gvm
Gin and Tonic=g and t=gt=gin tonic|0|g
Negroni|0|gmi
Tom Collins|1|gn
Gimlet|1|gl
Aviation|2|g
French 75|1|gc
Singapore Sling|2|glo
Ramos Gin Fizz=ramos fizz|3|gldn
Gin Fizz|1|g
Sloe Gin Fizz|2|g
Bee's Knees|2|gx
Bramble|2|g
Last Word|3|gl
Corpse Reviver=corpse reviver no 2=corpse reviver number 2=corpse reviver 2|3|gbm
White Lady|3|gy
Clover Club|3|g
Pink Lady|3|gy
Vesper=vesper martini|2|gvn
Gibson|2|gmn
Hanky Panky|4|gm
Martinez|3|gmo
Southside=south side|3|glo
Monkey Gland|5|gx
Bronx|4|gmo
Satan's Whiskers|5|gm
Bijou|4|gm
Tuxedo=tuxedo no 2|4|gm
White Negroni|4|gy
Salty Dog|2|gvx
Greyhound|2|gvx
Suffering Bastard|4|gbl
Pegu Club|5|glo
Angel Face|5|gb
Saturn|5|g
Army and Navy|5|g
London Calling|5|go
Fitzgerald|5|gn
Gin Basil Smash=basil smash|3|g
Gin Rickey|2|gln
Floradora|5|gln
Queen Elizabeth|5|gmn
Red Snapper|3|gxy
Pink Gin|3|gy
Alexander=gin alexander|3|gdn
Derby|5|go
Paradise|4|g
Casino|5|g
Coffee Negroni=espresso negroni|3|gfmi
Cosmopolitan=cosmo|0|vl
Moscow Mule|0|vlox
Bloody Mary|0|vn
Screwdriver=vodka orange|0|v
Espresso Martini|0|vf
White Russian|0|vfdy
Black Russian|1|vfy
Sex on the Beach|0|v
Long Island Iced Tea=long island|0|vgrto
Lemon Drop=lemon drop martini|1|v
Appletini=apple martini|1|v
Pornstar Martini=passion fruit martini|1|vc
Sea Breeze|2|v
Bay Breeze|3|v
Madras|3|vo
Harvey Wallbanger|3|vn
Kamikaze|2|vl
Blue Lagoon|2|vyo
Mudslide|2|vfd
Woo Woo|2|v
Caesar=bloody caesar|2|vn
Godmother|4|v
Russian Spring Punch|5|vc
Chi Chi|4|vd
French Martini|2|v
Cape Codder=vodka cranberry=vodka cran=cape cod|2|vlo
Vodka Soda|0|v
Vodka Tonic=vodka and tonic|1|v
Vodka Red Bull|1|vxy
Hairy Navel|3|v
Slow Comfortable Screw|4|v
Bullshot=bull shot|5|vx
Flirtini|4|vc
French 76|4|vc
Dirty Shirley|2|vn
Electric Lemonade|3|v
Adios Motherfucker=amf|3|vrgt
Spicy Fifty|5|v
Caipiroska=caipirovka|3|vl
Colorado Bulldog|3|vfdox
Vodka Espresso|3|vf
Black Magic|5|vfy
Purple Rain|4|vy
Swimming Pool|5|vrd
Blue Hawaiian|3|rdyo
Blue Hawaii|3|rvyo
Mojito|0|rl
Daiquiri=dacquiri=daquiri|0|rlo
Strawberry Daiquiri|0|rl
Pina Colada|0|rd
Mai Tai|0|rl
Rum and Coke=rum coke|0|r
Cuba Libre|1|rlo
Dark 'n' Stormy=dark and stormy|1|rl
Hurricane|2|rl
Zombie|2|rl
Painkiller=pain killer|3|rd
Planter's Punch|3|rl
Jungle Bird|3|rilx
Hemingway Daiquiri=papa doble=hemingway special|3|rln
Bahama Mama|2|ro
El Presidente|4|rm
Mary Pickford|4|rn
Hot Buttered Rum|2|rhd
Navy Grog|4|rl
Ti' Punch=tee punch=petit punch|4|rl
Between the Sheets|4|rb
Queen's Park Swizzle|4|rlo
Rum Punch|1|rl
Rum Runner|3|rl
Fog Cutter|5|rgb
Airmail=air mail|5|rcl
Cable Car|4|r
Canchanchara|5|rl
Grog|2|r
Jet Pilot|5|rl
Three Dots and a Dash|5|rl
Old Cuban|3|rcl
Barracuda|4|rclx
Yellow Bird|4|rlxy
Fish House Punch|4|rbx
Bacardi Cocktail|3|rln
Bushwacker|3|rfd
Coquito|2|rd
Spanish Coffee|3|rfh
Jamaican Coffee|4|rfh
Margarita|0|tln
Tequila Sunrise|0|t
Paloma|1|tl
Spicy Margarita|1|tln
Frozen Margarita|1|tln
Tommy's Margarita|3|tln
Oaxaca Old Fashioned|3|to
Naked and Famous|4|til
Matador|4|tl
El Diablo=diablo|4|tl
Batanga|5|tl
Ranch Water|2|tl
Mezcal Negroni|2|tmi
Rosita|5|tmin
Siesta|5|til
Brave Bull|4|tfx
Toreador|5|tl
Division Bell|5|til
Picador|5|tl
Mexican Firing Squad|5|tl
Cantarito|3|tl
Infante|5|tl
Tequila Slammer|2|t
Mexican Mule|2|tlx
Vampiro|4|tl
Illegal|5|tl
Mexican Coffee|3|tfh
Old Fashioned|0|w
Manhattan|0|wmo
Whiskey Sour=whisky sour|0|w
Mint Julep|1|w
Irish Coffee|0|wfhd
Hot Toddy|0|wh
Sazerac|1|wb
Boulevardier|2|wmi
Rob Roy|2|wmn
Rusty Nail|2|w
Penicillin|2|w
Paper Plane|2|wi
Jack and Coke=whiskey coke=whiskey and coke|0|wn
Highball=whiskey highball|1|w
Gold Rush|3|wy
Godfather|2|w
Vieux Carre|3|wbmo
Blood and Sand|3|wm
New York Sour|2|wo
Brown Derby|4|wyo
Ward Eight=ward 8|4|w
Bobby Burns|4|wmn
Trinidad Sour|4|wo
Lynchburg Lemonade|2|wo
Kentucky Mule|2|wlox
Seven and Seven=7 and 7=7 7|2|w
Toronto|4|wo
Brooklyn|4|wmo
Greenpoint|5|wmoy
Red Hook|5|wmoy
Black Manhattan|3|woy
De La Louisiane=a la louisiane=la louisiane|5|wmo
Remember the Maine|5|wmo
Old Pal|4|wmi
Left Hand|5|wmi
Final Ward|4|w
Cameron's Kick|5|wn
Boilermaker|2|w
Pickleback|2|w
Lion's Tail|5|wlx
Algonquin|5|wmo
Monte Carlo|4|wo
Tipperary|4|wmo
Horse's Neck|3|wbx
Frisco Sour=frisco|5|wo
Scofflaw|4|wm
Whiskey Ginger=whiskey and ginger=jack and ginger|1|w
Whiskey Smash|3|w
Mamie Taylor|5|wln
John Collins|3|wgn
Prince of Wales|5|wco
Seelbach|5|wc
French 95|5|wc
Revolver|4|wf
Blue Blazer|5|why
Green Tea Shot=green tea|2|wy
Sidecar=side car|1|b
Brandy Alexander|1|bdn
Pisco Sour|1|blo
Jack Rose|3|bln
Stinger|3|b
Champagne Cocktail|2|bc
Brandy Crusta|4|b
Chilcano|4|bl
Japanese Cocktail|5|b
Porto Flip|5|b
Brandy Old Fashioned=wisconsin old fashioned|2|b
Metropolitan|4|bm
French Connection|3|b
Eggnog=egg nog|0|brwd
Milk Punch=brandy milk punch|3|brwd
Tom and Jerry|4|brhdn
Nikolaschka|5|b
Widow's Kiss|5|b
Pisco Punch|4|bo
B and B=benedictine and brandy|4|b
Harvard|5|bmo
Soyer au Champagne|5|cbdn
Barbotage|5|cb
Kioki Coffee|5|bfh
Dirty Mother|5|bf
Bombardino|5|bhd
Mimosa|0|c
Bellini|0|cn
Aperol Spritz=spritz|0|ci
Kir Royale|1|cn
Kir|2|n
Hugo Spritz=hugo|2|cn
Black Velvet|3|cy
Rossini|3|cn
Negroni Sbagliato=sbagliato|1|cmi
Buck's Fizz|3|cx
Death in the Afternoon|4|c
St-Germain Spritz=elderflower spritz=saint germain spritz|2|c
Limoncello Spritz|1|c
Campari Spritz|2|ci
Cynar Spritz|4|c
Select Spritz=venetian spritz|4|c
Tintoretto|5|cn
Puccini|5|cn
Americano|1|mi
Garibaldi|3|in
Bamboo|4|m
Adonis|5|mn
Grasshopper|2|dx
Pink Squirrel|4|dxy
Golden Cadillac|4|dyn
Golden Dream|5|dy
Amaretto Sour|1|
Fuzzy Navel|2|
Midori Sour|2|
Pimm's Cup=pimms|1|n
Caipirinha=caiprinha|0|l
Batida|4|d
Michelada|1|l
Jagerbomb=jager bomb|1|
B-52=b52|2|fd
Baby Guinness|2|fdn
Shandy|1|
Toasted Almond|4|fd
Sombrero|5|fd
Smith and Kearns|5|fdn
Carajillo|2|f
Mulled Wine=gluhwein=hot wine=vin chaud|0|h
Mulled Cider=hot cider=spiked cider=hot apple cider|1|h
Spiked Hot Chocolate=hot chocolate|1|hd
Glogg|4|h
Smoking Bishop|5|h
Wassail|3|h
Negus|5|hn
Buttery Nipple|3|d
Red Headed Slut|3|y
Scarlett O'Hara=scarlet ohara|4|lny
Alabama Slammer|3|o
Chartreuse Swizzle|5|ly
Green Beast|5|lxy
Snowball|3|l
Sangria|0|
`;

const FROM_COCKTAILS = [
 ['gin','Name a cocktail made with gin','g'],
 ['vodka','Name a cocktail made with vodka','v'],
 ['rum','Name a cocktail made with rum','r'],
 ['agave','Name a cocktail made with tequila or mezcal','t'],
 ['whiskey','Name a cocktail made with whiskey','w'],
 ['brandy','Name a cocktail made with brandy, cognac or pisco','b'],
 ['bubbly','Name a cocktail topped with sparkling wine','c'],
 ['coffee','Name a cocktail with coffee or coffee liqueur in it','f'],
 ['vermouth','Name a cocktail made with vermouth','m'],
 ['bitter','Name a cocktail made with Campari or Aperol','i'],
 ['lime','Name a cocktail with lime in it','l'],
 ['hot','Name an alcoholic drink served hot','h'],
 ['creamy','Name a creamy cocktail (dairy or coconut counts)','d'],
 ['place','Name a cocktail with a place in its name','o'],
 ['person','Name a cocktail with a person’s name in it','n'],
 ['animal','Name a cocktail with an animal in its name','x'],
 ['colour','Name a cocktail with a colour in its name','y'],
 ['letter-m','Name a cocktail that starts with M','^M'],
 ['letter-b','Name a cocktail that starts with B','^B'],
 ['letter-p','Name a cocktail that starts with P','^P'],
 ['letter-s','Name a cocktail that starts with S','^S'],
];

// Written by hand: [id, prompt, six tiers from common to rare]
const BY_HAND = [
['beer-brand','Name a beer brand',
'Budweiser=bud,Corona=corona extra,Heineken,Coors=coors light=coors banquet,Bud Light,Guinness',
'Miller Lite=miller=miller high life,Modelo=modelo especial,Stella Artois=stella,Blue Moon,Michelob Ultra=michelob,Busch=busch light,Pabst Blue Ribbon=pbr=pabst',
'Dos Equis,Carlsberg,Peroni,Sam Adams=samuel adams,Pacifico,Tecate,Asahi,Sapporo,Foster\'s,Yuengling,Natural Light=natty light=natty,Keystone=keystone light,Kirin,Amstel,Lagunitas,Sierra Nevada,Beck\'s,Newcastle=newcastle brown ale,Red Stripe,Tsingtao,San Miguel,Carling,Kronenbourg=kronenbourg 1664=1664,Rolling Rock,Shock Top,Voodoo Ranger',
'Hoegaarden,Leffe,Chimay,Duvel,Grolsch,Pilsner Urquell,Tiger,Singha,Chang,Kingfisher,Victoria=victoria bitter=vb,Estrella=estrella damm=estrella galicia,Moretti=birra moretti,Dogfish Head,Stone,Goose Island,New Belgium=fat tire,Brewdog,Brooklyn=brooklyn lager,Hamm\'s,Old Milwaukee,Shiner=shiner bock,Leinenkugel,Molson,Labatt,Moosehead,Bass,Boddingtons,Tennent\'s,Murphy\'s,Smithwick\'s,Harp,Beavertown,Camden=camden hells,Madri,Cruzcampo,Presidente,Skol,Brahma,Quilmes,Cristal,Medalla,Kona,Bell\'s,Founders,Anchor=anchor steam,Paulaner,Erdinger,Weihenstephaner,Spaten,Hofbrau,Lowenbrau,Bitburger,Warsteiner,Tooheys,XXXX,Hite,Cass,Bintang,Bia Saigon=saigon,Beerlao=beer lao,Efes',
'Mythos,Westmalle,Orval,Rochefort,Augustiner,Ayinger,Tegernseer,Russian River=pliny the elder,Tree House,The Alchemist=heady topper,Trillium,Delirium Tremens=delirium,Kwak,Karmeliet=tripel karmeliet,Cantillon,Hitachino=hitachino nest,Orion,Tusker,Castle=castle lager,Windhoek,Star,Primus,Zywiec,Tyskie,Lech,Baltika,Staropramen,Kozel=velkopopovicky kozel,Budvar=budweiser budvar=czechvar,Mikkeller,Tuborg,Polar,Aguila,Imperial,Toña=tona,Taybeh,Almaza,Alhambra,Sagres,Super Bock,Genesee,Narragansett,Schlitz,Lone Star,Rainier,Olympia,Schlafly,Three Floyds',
'Westvleteren,Schlenkerla,Kaliber,Mongozo,Eku 28,St. George,Bucanero,Ngok,Red Horse,Einstok,Gulder,Hinano,Vailima,Casablanca,Goldstar,Taedonggang'],
['vodka-brand','Name a vodka brand',
'Smirnoff,Grey Goose,Absolut,Tito\'s','Ketel One,Svedka,Skyy,Ciroc,Belvedere,New Amsterdam',
'Stolichnaya=stoli,Pinnacle,Burnett\'s,Deep Eddy,Chopin,Finlandia,Crystal Head,Russian Standard,Three Olives,UV,Smirnoff Ice,Popov,Kirkland,Pink Whitney,Taaka,Effen,Reyka,Zubrowka=bison grass,Van Gogh,Western Son,Wheatley',
'Luksusowa,Sobieski,Beluga,Hangar 1=hangar one,Wyborowa,Seagram\'s,Kamchatka,Barton,Glen\'s,Vladivar,Chase,Boru,Prairie,Square One,Haku,Nikka Coffey,Black Cow,Barr Hill,St. George,Fris,Level,Eristoff,Blavod,42 Below,Absolut Elyx=elyx,Nemiroff,Khortytsia,Ocean,Double Cross,Stateside',
'Konik\'s Tail,Purity,Karlsson\'s=karlssons gold,Potocki,Snow Leopard,Jewel of Russia,Moskovskaya,Tovaritch,Boyd and Blair,Death\'s Door,Sipsmith,Zyr,Dixie,Broken Shed,Ultimat,Pravda,Parliament,Kauffman,Oval,Hanson=hanson of sonoma,Aylesbury Duck',
'Vestal,Vodquila,Babicka,Xellent,Heavy Water,Valt,Uluvka,Tattersall,Żołądkowa Gorzka=zoladkowa gorzka'],
['gin-brand','Name a gin brand',
'Bombay Sapphire=bombay,Tanqueray,Hendrick\'s=hendricks,Beefeater,Gordon\'s','Aviation,Seagram\'s,New Amsterdam,Empress=empress 1908,Roku',
'The Botanist=botanist,Plymouth,Sipsmith,Monkey 47,Malfy,Bulldog,Whitley Neill,Gilbey\'s,Brockmans,Tanqueray Ten=tanqueray no 10,Citadelle,Gray Whale=grey whale,Gin Mare,Ford\'s=fords,St. George,New Riff',
'Silent Pool,Drumshanbo=drumshanbo gunpowder=gunpowder,Four Pillars,Bluecoat,Barr Hill,Nolet\'s,Ki No Bi=kinobi,Opihr,Edinburgh,Warner\'s,Broker\'s,Junipero,Uncle Val\'s,Star of Bombay,No. 3=no 3 london,Martin Miller\'s=martin millers,Haymans=haymans old tom,Caorunn,Greenall\'s,Boodles,Larios,Bobby\'s,Sacred,Dorothy Parker,Isle of Harris=harris,Highclere Castle,Ginebra San Miguel,Condesa,Suntory Sui=sui',
'G\'Vine,Ransom,Leopold\'s,Greenhook,Death\'s Door,Damrak,Never Never,Archie Rose,Tarquin\'s,Chase,Dodd\'s,Portobello Road,Jensen\'s,Rock Rose,Fifty Pounds,Oxley,Geranium,Procera,Inverroche,Cotswolds,Darnley\'s,Pickering\'s,Glendalough,Dingle,Brooklyn,Perry\'s Tot,Farmer\'s,Xoriguer,Santa Ana,Etsu,Hernö=herno,Filliers,Hapusa,Greater Than,Stranger and Sons,Amass,Tobermory',
'Nordés=nordes,Kongsgaard,Elephant,Saffron,Ferdinand\'s=ferdinands saar,Anty=anty gin,Skin,Windspiel,Napue=kyro,Principe de los Apostoles=apostoles,Bareksten'],
['whiskey-brand','Name a whiskey, bourbon or Scotch brand',
'Jack Daniel\'s=jack daniels=jack,Jameson,Jim Beam,Johnnie Walker=johnny walker,Maker\'s Mark,Crown Royal,Fireball',
'Wild Turkey,Bulleit,Macallan=the macallan,Glenlivet=the glenlivet,Woodford Reserve=woodford,Buffalo Trace,Glenfiddich,Chivas Regal=chivas',
'Knob Creek,Canadian Club,Dewar\'s,Lagavulin,Laphroaig,Tullamore Dew,Bushmills,Pappy Van Winkle=pappy,Evan Williams,Four Roses,Seagram\'s=seagrams 7,Suntory=suntory toki=toki,Yamazaki,Hibiki,Basil Hayden,Angel\'s Envy,Balvenie=the balvenie,Ardbeg,Famous Grouse=the famous grouse,Southern Comfort,Skrewball,Proper Twelve=proper no 12=proper 12,Old Crow,Elijah Craig,Blanton\'s,Eagle Rare,Weller,Oban,Talisker,Highland Park,Glenmorangie,Cutty Sark,J&B=j and b,Bell\'s,Whistlepig,Uncle Nearest,High West,Old Forester,Redbreast,Nikka',
'Dalmore=the dalmore,Bowmore,Bruichladdich,Aberlour,Monkey Shoulder,Teeling,Powers,Green Spot,Yellow Spot,Rittenhouse,Heaven Hill,Larceny,Old Grand-Dad=old grandad,Michter\'s,Booker\'s,Baker\'s,Russell\'s Reserve,Sazerac=sazerac rye,George Dickel,Templeton,Hakushu,Glendronach,Auchentoshan,Dalwhinnie,Cragganmore,Caol Ila,Springbank,Kilchoman,Bunnahabhain,Jura,Arran,Glen Grant,Ballantine\'s,Grant\'s,Teacher\'s,Whyte and Mackay,Black Velvet,Penelope,Very Old Barton=barton,Early Times,Ezra Brooks,Rebel Yell=rebel,Old Overholt,Colonel E.H. Taylor=eh taylor=colonel taylor,Stagg=george t stagg,Smokehead,Balcones,Westland,Stranahan\'s,Garrison Brothers,Writers Tears=writers\' tears,Slane,Kavalan,Amrut,Kaiyo,Jefferson\'s=jeffersons ocean,1792,Pendleton',
'Port Ellen,Ledaig,Tobermory,Benriach,Glenfarclas,Mortlach,Craigellachie,Clynelish,Deanston,Edradour,Pulteney=old pulteney,Balblair,Glen Scotia,Glengoyne,Glenkinchie,Tomatin,Tomintoul,Knockando,Cardhu,Compass Box,Midleton,Dingle,Connemara,Tyrconnell,Paul John,Rampur,Starward,Sullivans Cove,Mackmyra,Penderyn,Chichibu,Mars=mars iwai=iwai,Mellow Corn,Noah\'s Mill,Willett,New Riff,Wilderness Trail,Bardstown=bardstown bourbon company,Koval,Hudson,FEW,Lot 40=lot no 40,Alberta Premium,Forty Creek,Smooth Ambler,Royal Salute',
'Brora,Rosebank,Octomore,Karuizawa,Lark,Stauning,Millstone,Milk and Honey,Glenglassaugh,Ichiro\'s Malt=ichiros,Littlemill,Säntis=santis,Armorik'],
['tequila-brand','Name a tequila or mezcal brand',
'Patron,Jose Cuervo=cuervo,Don Julio,Casamigos','1800,Hornitos,Espolon,818,Clase Azul',
'Sauza,Milagro,El Jimador,Herradura,Cazadores,Teremana,Avion,Lunazul,Camarena,Tres Generaciones,Montezuma,Juarez,Cabo Wabo,Tequila Rose,Lobos 1707=lobos,Cincoro,Corralejo,Altos=olmeca altos=olmeca,Casa Noble,Del Maguey,Ilegal,Mezcal Union=union,400 Conejos,Dos Hombres,Monte Alban',
'Fortaleza,Ocho=tequila ocho,El Tesoro,Siete Leguas=7 leguas,Tapatio,Casa Dragones,G4,Dahlia=maestro dobel dahlia,Maestro Dobel=dobel,Cierto,LALO,Mijenta,Codigo 1530=codigo,Partida,Siembra Azul,Dulce Vida,Vida,Montelobos,Bozal,Banhez,Sombra,El Silencio,Gran Centenario=centenario,Gran Coramino=coramino,Volcan=volcan de mi tierra,Komos,Deleon,Tears of Llorona,El Mayor,Exotico,Pueblo Viejo,Arette,Campo Azul,Kah,Tanteo,Tromba,Astral,Flecha Azul,Real Minero',
'Pasote,Cascahuin,Don Fulano,Atanasio,El Tequileno,Wild Common,Terralta,Primo 1861,ArteNOM=artenom,Alipus,Mezcal Vago=vago,Rey Campero,Nuestra Soledad,El Jolgorio,Los Danzantes,Mezcalero,Koch=koch el,Pierde Almas,La Gritona,Yola,Marca Negra,Fidencio,Amaras=mezcal amaras,Don Ramon,Villa One,Santo,Azunia,San Matias,Chinaco,Rooster Rojo,Ojo de Tigre',
'La Medida,Derrumbes,Lalocura,Mezcaloteca,Cinco Sentidos=5 sentidos,Caballito Cerrero,Neta,La Venenosa,In Situ,Cuentacuentos'],
['rum-brand','Name a rum brand',
'Bacardi,Captain Morgan,Malibu','Kraken=the kraken,Sailor Jerry,Havana Club,Mount Gay,Myers\'s=myers',
'Appleton=appleton estate,Diplomatico,Gosling\'s=goslings black seal,Don Q,Cruzan,Flor de Cana,Ron Zacapa=zacapa,Bumbu,Plantation=planteray,Admiral Nelson,Pusser\'s,Brugal,Barcelo,Bundaberg=bundy,Wray and Nephew=wray & nephew,Lamb\'s,Rumchata,Parrot Bay,Dead Man\'s Fingers,Old Monk,Blue Chair Bay,Bayou',
'Angostura,El Dorado,Smith and Cross,Doorly\'s,Matusalem,Santa Teresa,Barbancourt=rhum barbancourt,Clement=rhum clement,Rhum JM=jm,Chairman\'s Reserve,Banks,Denizen,Botran,Zaya,Papa\'s Pilar=papas pilar,Coruba,Ten to One,Kirk and Sweeney,Dictador,Abuelo=ron abuelo,Probitas,Worthy Park,Don Papa,Wood\'s,Oakheart,Bambu,Calico Jack,Koloa,Privateer,Real McCoy=the real mccoy,Pampero,Cacique,Tanduay,Arehucas,Kula,Cane Land,Tortuga,Rum Fire,Hampden=hampden estate,Ron del Barrilito=barrilito,Montanya,Neptune,Duppy Share=the duppy share',
'Foursquare,Trois Rivieres,Neisson,La Favorite,Saint James=st james,Damoiseau,Depaz,Karukera,Cockspur,English Harbour,Hamilton,Clairin=clairin sajous,Rhum Agricole Bologne=bologne,Velier,Westerhall,Sunset,Takamaka,New Grove,Pink Pigeon,Pyrat,Caroni,Mezan,Black Tot,Ron Centenario=centenario,Stroh,River Antoine=rivers=rivers royale,Jack Iron,Bounty,Legendario,Santiago de Cuba,Vizcaya',
'Savanna,Père Labat=pere labat,Monymusk,Saint Benevolence,Ryoma,Cor Cor,Nine Leaves,Lost Spirits,Bielle,Mhoba,Renegade,Longueteau,Reimonenq'],
['grape','Name a wine grape',
'Chardonnay,Cabernet Sauvignon=cabernet=cab=cab sauv,Merlot,Pinot Noir,Pinot Grigio=pinot gris,Sauvignon Blanc=sauv blanc','Riesling,Malbec,Zinfandel,Syrah=shiraz,Moscato=muscat',
'Sangiovese,Tempranillo,Grenache=garnacha,Cabernet Franc=cab franc,Chenin Blanc,Gewurztraminer,Viognier,Nebbiolo,Petit Verdot,Glera=prosecco,Albarino=alvarinho,Barbera,Concord,Semillon,Mourvedre=monastrell=mataro,Petite Sirah,Montepulciano,Pinotage,Gruner Veltliner=gruner,Gamay,Carmenere,Pinot Blanc=pinot bianco,Primitivo',
'Vermentino,Trebbiano=ugni blanc,Dolcetto,Garganega,Verdejo,Macabeo=viura,Marsanne,Roussanne,Carignan=carinena,Cinsault,Nero d\'Avola,Corvina,Aglianico,Touriga Nacional,Torrontes,Pinot Meunier=meunier,Lambrusco,Fiano,Cortese,Palomino,Muscadet=melon de bourgogne=melon,Sylvaner,Assyrtiko,Furmint,Norton,Catawba,Niagara,Muscadine=scuppernong,Picpoul,Verdicchio,Tannat,Mencia,Arneis,Nerello Mascalese=nerello',
'Xinomavro,Agiorgitiko,Saperavi,Blaufrankisch=lemberger,Zweigelt,Bobal,Godello,Xarel-lo=xarello,Parellada,Counoise,Savagnin,Trousseau,Poulsard,Mondeuse,Jacquere,Aligote,Falanghina,Greco,Pecorino,Ribolla Gialla,Lagrein,Teroldego,Schiava,Refosco,Sagrantino,Negroamaro,Frappato,Carricante,Grillo,Inzolia,Pedro Ximenez=px,Verdelho,Baga,Arinto,Loureiro,Dornfelder,Muller-Thurgau,Kerner,Silvaner,Seyval Blanc,Vidal=vidal blanc,Chambourcin,Marquette,Frontenac,Koshu,Clairette,Bourboulenc,Durif,Tinta Roriz,Cannonau,Bonarda=charbono,Pais=mission,Criolla,Hondarrabi Zuri,Plavac Mali',
'Rkatsiteli,Mtsvane,Areni=areni noir,Obaideh,Merwah,Tempranillo Blanco,Listan Negro,Listan Blanco,Romorantin,Timorasso,Susumaniello,Ciliegiolo,Pelaverga,Ruche,Freisa,Rotgipfler,Zierfandler,Hárslevelű=harslevelu,Juhfark,Kadarka,Bogazkere,Okuzgozu,Narince,Bastardo,Encruzado,Moschofilero,Malagousia,Vidiano,Robola,Negrette,Fer Servadou=fer,Petit Manseng,Gros Manseng,Tibouren,Pineau d\'Aunis,Grolleau,Mavrodaphne,Mavrud,Feteasca Neagra,Feteasca Alba,Kisi,Zibibbo,Pošip=posip,Baco Noir,Marechal Foch'],
['wine-region','Name a wine region anywhere in the world',
'Napa=napa valley,Bordeaux,Tuscany=toscana,Champagne,Burgundy=bourgogne','Sonoma,Rioja,Chianti,Provence,Loire=loire valley',
'Piedmont=piemonte,Barossa=barossa valley,Marlborough,Mendoza,Willamette=willamette valley,Rhone=rhone valley,Mosel=moselle,Alsace,Beaujolais,Barolo,Veneto,Sicily=sicilia,Douro=douro valley,Finger Lakes,Paso Robles,Stellenbosch,Chablis,Cotes du Rhone,Santa Barbara,Prosecco,Sancerre,Margaret River,Languedoc,Hunter Valley,Medoc,Porto,Sauternes,Columbia Valley,Central Coast,Temecula,Russian River Valley=russian river,Walla Walla,Yarra Valley,Okanagan=okanagan valley',
'Saint-Emilion,Pomerol,Margaux,Pauillac,Graves,Chateauneuf-du-Pape,Ribera del Duero,Priorat,Rias Baixas,Jerez,Penedes,Navarra,Montalcino,Montepulciano,Barbaresco,Valpolicella,Soave,Alto Adige,Friuli,Umbria,Puglia,Abruzzo,Campania,Sardinia,Central Otago,Hawke\'s Bay,McLaren Vale,Coonawarra,Clare Valley,Eden Valley,Maipo=maipo valley,Colchagua,Casablanca=casablanca valley,Rheingau,Pfalz,Rheinhessen,Wachau,Tokaj=tokaji,Alentejo,Dao,Vinho Verde,Madeira,Santorini,Swartland,Franschhoek,Niagara=niagara peninsula,Lodi,Anderson Valley,Santa Cruz Mountains,Carneros,Sta. Rita Hills,Alexander Valley,Monterey,Santa Ynez,Yakima=yakima valley,Dundee Hills,Virginia,Texas Hill Country,Long Island,North Fork,Corsica,Jura,Savoie,Roussillon,Cahors,Bandol,Tasmania,Muscadet,Vouvray,Franciacorta,Asti,Etna,Bekaa=bekaa valley,Cafayate,Uco Valley,Salta',
'Bierzo,Toro,Rueda,Ribeira Sacra,Jumilla,Somontano,Txakoli,Montsant,Bairrada,Setubal,Vipava,Istria,Kakheti,Naoussa,Nemea,Burgenland,Kamptal,Franken,Baden,Nahe,Ahr,Valais,Lavaux,Vaud,Basilicata,Marche,Lazio,Molise,Liguria,Valle d\'Aosta=aosta valley=aosta,Trentino,Valtellina,Calabria,Madiran,Jurancon,Gaillac,Bugey,Patagonia,Bio Bio,Itata,Elqui,Limari,Hemel-en-Aarde,Elgin,Constantia,Walker Bay,Martinborough,Gisborne,Rutherglen,Mornington=mornington peninsula,Heathcote,Grampians,Leelanau,Old Mission Peninsula,Snake River Valley,Verde Valley,Eger,Moravia,Nashik,Yamanashi,Ningxia,Valle de Guadalupe,English Sussex=sussex,Kent,Canelones,Savennieres,Chinon,Bourgueil',
'Bolgheri,Wagram,Villány=villany,Szekszard,Vayots Dzor,Imereti,Colares,Pico,Lanzarote,Pantelleria,Mosel Saar=saar,Golan Heights,Judean Hills,Cappadocia,Thrace,Dealu Mare,Cotnari,Codru,Stefan Voda,Serra Gaucha,Tarija,Goriska Brda=brda,Peljesac,Hvar,Mostar,Ica,Yunnan,Hokkaido'],
['bubbly-brand','Name a Champagne or sparkling wine brand',
'Moet=moet and chandon=moet chandon,Veuve Clicquot=veuve,Dom Perignon,Korbel','Cristal=louis roederer cristal,Ace of Spades=armand de brignac,Andre,Martini and Rossi=martini,Barefoot=barefoot bubbly,La Marca',
'Cook\'s,Krug,Bollinger,Mumm=gh mumm=mumm napa,Perrier-Jouet,Taittinger,Laurent-Perrier,Pol Roger,Freixenet,Chandon=domaine chandon,Mionetto,Piper-Heidsieck,Ruffino,Louis Roederer=roederer,Nicolas Feuillatte,Lanson,Pommery,Schramsberg,Josh,Bottega,Cupcake,Kirkland',
'Ruinart,Salon,Billecart-Salmon,Charles Heidsieck,Gosset,Deutz,Codorniu,Roederer Estate,Gloria Ferrer,Iron Horse,Gruet,J Vineyards=j,Zonin,Santa Margherita,Bisol,Ca\' del Bosco,Bellavista,Berlucchi,Ferrari,Segura Viudas,Mercier,Canard-Duchene,Henriot,Ayala,Domaine Carneros,Lucien Albrecht,Banfi=rosa regale,Riondo,Jansz,Nyetimber,Chapel Down,Simonnet-Febvre,Heidsieck Monopole=heidsieck,Graham Beck,Jaume Serra Cristalino=cristalino,Adami,Nino Franco,Cava Poema=poema,Asti Cinzano=cinzano',
'Jacques Selosse=selosse,Egly-Ouriet,Pierre Peters,Vilmart,Larmandier-Bernier,Jacquesson,Philipponnat,Alfred Gratien,Drappier,Agrapart,Chartogne-Taillet,Gimonnet=pierre gimonnet,Bruno Paillard,Barons de Rothschild,Gusbourne,Ridgeview,Hattingley Valley,Hush Heath=balfour,Raventos i Blanc=raventos,Recaredo,Gramona,Argyle,Louis Bouillot,Langlois=langlois chateau,Gratien and Meyer,Bouvet=bouvet ladubay,Arras=house of arras,Le Colture,Ulysse Collin,Cedric Bouchard,Henkell',
'Jérôme Prévost=jerome prevost,Marguet,Emmanuel Brochet,Suenen,Bereche,Savart,Can Sala,Mestres,Uberti,Cruse Wine Co=cruse,Artyomovsk=artwinery,Sovetskoye Shampanskoye=sovetskoye,Krone,Cave Geisse=geisse'],
['beer-style','Name a style of beer',
'IPA=india pale ale,Lager,Ale,Stout,Pilsner=pils=pilsener,Light beer=lite','Pale Ale,Porter,Wheat Beer=wheat,Sour,Amber Ale=amber,Hazy IPA=neipa=new england ipa',
'Hefeweizen=weissbier=weizen,Brown Ale,Bock,Blonde Ale=blonde=blond,Double IPA=dipa=imperial ipa,Imperial Stout=russian imperial stout,Saison=farmhouse ale,Kolsch,Belgian Ale,Lambic,Gose,Red Ale=irish red=irish red ale,Bitter,Milk Stout=sweet stout,Session IPA=session,Witbier=white ale=wit,Cream Ale,Barleywine=barley wine,Fruit Beer,Malt Liquor,Marzen=oktoberfest,Dunkel,Pumpkin Ale=pumpkin beer,Oatmeal Stout,Dry Stout=irish stout,Mexican Lager,West Coast IPA,Craft beer',
'Doppelbock,Tripel=triple,Dubbel=double,Quadrupel=quad,Helles,Schwarzbier=black lager,Vienna Lager,Berliner Weisse,Gueuze,Flanders Red=flemish red,Kriek,Rauchbier=smoked beer,Scotch Ale=wee heavy,Altbier=alt,Old Ale,Mild=mild ale,ESB=extra special bitter,Black IPA=cascadian dark ale,Dark Lager,Steam Beer=california common,Maibock=helles bock,Rye Beer=rye ale=rye ipa,Trappist,Baltic Porter,Golden Ale,Kellerbier,Zwickel=zwickelbier,Brut IPA,Milkshake IPA,Pastry Stout,Wild Ale=american wild ale,Winter Warmer,Oyster Stout,Strong Ale,Rice Lager,Coffee Stout,Cask Ale=real ale,Black and Tan,Cold IPA',
'Dunkelweizen,Weizenbock,Eisbock,Oud Bruin,Biere de Garde,Faro,Roggenbier,Dortmunder=dortmunder export,Grodziskie=gratzer,Lichtenhainer,Sahti,Kvass=kvas,Patersbier=single,Kristallweizen,Wheatwine,Festbier,Rotbier,Italian Pilsner,Braggot,Chicha,Kentucky Common,Tropical Stout,Foreign Extra Stout,Export Stout,Table Beer,Catharina Sour,Happoshu,Burton Ale,Gruit',
'Kuit=kuyt,Gotlandsdricka,Kveik=kveik ale,Steinbier,Broyhan,Mumme,Adambier,Pennsylvania Porter,Koduolu,Purl,Umqombothi'],
['garnish','Name a cocktail garnish',
'Olive,Lime=lime wedge=lime wheel=lime slice,Lemon=lemon wedge=lemon wheel=lemon slice,Cherry=maraschino cherry','Orange=orange slice=orange wheel=orange wedge,Lemon Twist=lemon peel,Salt=salt rim,Mint=mint leaf=mint sprig,Umbrella=paper umbrella=cocktail umbrella',
'Celery=celery stick=celery stalk,Orange Peel=orange twist,Pineapple=pineapple wedge=pineapple slice,Sugar Rim=sugar,Cucumber=cucumber ribbon=cucumber slice,Rosemary=rosemary sprig,Strawberry,Coffee Beans=coffee bean,Tajin=tajin rim,Lime Twist=lime peel,Whipped Cream,Cinnamon Stick=cinnamon,Bacon=bacon strip,Luxardo Cherry,Nutmeg=grated nutmeg,Basil=basil leaf,Watermelon,Raspberry,Blackberry,Jalapeño=jalapeno,Pickle,Cocktail Onion=onion=pearl onion,Grapefruit=grapefruit slice=grapefruit peel,Shrimp=prawn',
'Edible Flower=flower=flowers,Thyme=thyme sprig,Star Anise,Dehydrated Citrus=dried orange=dehydrated orange=dehydrated lemon=dehydrated lime,Passion Fruit,Apple=apple slice=apple fan,Pear,Blueberry=blueberries,Cranberry=cranberries,Lavender,Sage=sage leaf,Coconut=toasted coconut=coconut flakes,Chili=chili pepper=chile,Chocolate Shavings=chocolate=shaved chocolate,Candied Ginger=ginger,Orchid,Peach=peach slice,Pineapple Leaf=pineapple frond=pineapple leaves,Black Pepper=pepper=cracked pepper,Blue Cheese Olive=blue cheese stuffed olive,Dill,Cotton Candy,Candy=gummy bear=gummies,Swizzle Stick,Sparkler,Kiwi,Pomegranate=pomegranate seeds,Marshmallow,Cocoa Powder=cocoa,Banana=banana slice,Edible Glitter=glitter,Beef Jerky=jerky,Mint Bouquet,Dried Rose=rose petal=rose petals=rosebud,Gold Leaf=edible gold,Horse\'s Neck=long lemon spiral,Tomato=cherry tomato,Oyster,Grapes=grape,Lemongrass,Celery Salt',
'Flamed Orange Peel=flamed peel,Dragon Fruit,Star Fruit,Caper Berry=caperberry=caper,Cornichon=gherkin,Juniper Berries=juniper,Cardamom,Clove=cloves=clove studded lemon,Shiso=shiso leaf,Bay Leaf,Honeycomb,Pansy=viola,Hibiscus=hibiscus flower,Fig,Kaffir Lime Leaf=makrut lime leaf=lime leaf,Banana Leaf,Kumquat,Physalis=cape gooseberry=gooseberry,Meringue,Prosciutto,Okra=pickled okra,Green Bean=pickled green bean=dilly bean,Asparagus,Nori,Smoked Salt,Rock Candy,Lychee,Bitters Drops=bitters,Fennel=fennel frond,Pickled Ginger,Matcha,Caviar,Parmesan,Egg White Foam,Saffron',
'Banana Dolphin=banana dolphins,Borage=borage flower,Worm Salt=sal de gusano,Buzz Button=szechuan button=electric daisy,Finger Lime,Flaming Lime Shell=flaming lime,Nasturtium,Oyster Leaf,Ants=ant'],
['mixer','Name a mixer you’d pour with a spirit',
'Coke=cola=coca cola,Tonic=tonic water,Soda Water=club soda=soda=seltzer,Orange Juice=oj,Sprite=lemon lime soda=7up=7 up,Cranberry Juice=cranberry','Ginger Ale,Lemonade,Ginger Beer,Red Bull=energy drink=monster,Pineapple Juice=pineapple,Lime Juice=lime,Diet Coke=diet cola',
'Pepsi,Dr Pepper,Tomato Juice,Grapefruit Juice=grapefruit,Lemon Juice,Simple Syrup,Apple Juice,Grenadine,Sour Mix=sweet and sour=sweet and sour mix,Margarita Mix,Iced Tea=tea,Coffee=espresso,Water,Milk,Sparkling Water,La Croix=lacroix,Mountain Dew,Root Beer,Gatorade,Bloody Mary Mix,Squirt=grapefruit soda,Coconut Water,Pickle Juice',
'Clamato,Coconut Milk=coconut cream=cream of coconut,Cream=half and half,Fresca,Apple Cider=cider,Passion Fruit Juice=passion fruit,Mango Juice=mango,Peach Juice=peach nectar,Pomegranate Juice=pomegranate,Agave=agave syrup,Bitter Lemon,Cream Soda,Hot Chocolate,Elderflower Tonic,Kombucha,Guava Juice=guava,Watermelon Juice=watermelon,Fanta=orange soda,Hot Water,Jarritos,Grape Juice,San Pellegrino=aranciata=limonata,Oat Milk,Green Tea,Arnold Palmer,Topo Chico,Hawaiian Punch=fruit punch,Crystal Light,Kool-Aid,Sunny D=sunny delight,Lemon Tonic,V8,Orgeat,Aloe Juice=aloe,Lime Cordial=roses lime,Carrot Juice=carrot',
'Cel-Ray=celery soda,Cucumber Juice=cucumber water,Beet Juice=beetroot juice,Yerba Mate=club mate=mate,Horchata,Ting,Irn-Bru=irn bru,Falernum,Shrub,Chinotto,Cold Brew,Hibiscus Tea=agua de jamaica=jamaica,Thai Tea,Matcha,Beef Broth=beef bouillon=beef consomme,Lychee Juice,Yuzu=yuzu juice,Birch Beer,Sarsaparilla,Vimto,Ribena,Tamarind=tamarind soda,Moxie,Sugarcane Juice,Olive Brine,Rooibos,Chai,Blackcurrant=blackcurrant cordial,Kefir,Egg Cream,Calpico=calpis,Almond Milk,Prune Juice,Pear Juice=pear nectar,Tepache,Verjus',
'Mauby,Sorrel,Sea Buckthorn=sea buckthorn juice,Birch Water=birch sap,Whey,Cascara,Switchel,Pandan=pandan water,Almdudler,Rivella,Inca Kola=inka cola,Sauerkraut Juice,Calamansi=calamansi juice'],
['bar-tool','Name a tool or piece of equipment behind a bar',
'Shaker=cocktail shaker,Bottle Opener,Glass=glasses,Strainer,Blender,Ice','Muddler,Jigger=measure=shot measure,Corkscrew=wine opener=wine key,Shot Glass,Ice Bucket,Bar Spoon=spoon,Straw',
'Knife=paring knife,Cutting Board=chopping board,Tap=beer tap=taps,Pourer=pour spout=speed pourer=spout,Ice Scoop=scoop,Napkin=cocktail napkin=napkins,Coaster=coasters,Juicer=citrus juicer=juice press=citrus press,Peeler=zester,Towel=bar towel=rag,Sink,Fridge=refrigerator=cooler,Ice Machine=ice maker,Mixing Glass,Tongs=ice tongs,Soda Gun=bar gun,Stirrer=stir stick=swizzle stick,Toothpick=cocktail pick=picks,Boston Shaker,Hawthorne Strainer,Tray,Decanter,Cash Register=till=register,Bar Mat=mat,Funnel',
'Cobbler Shaker,Fine Strainer=mesh strainer=tea strainer=double strainer,Julep Strainer,Ice Pick,Channel Knife,Microplane=grater=nutmeg grater,Bar Blade=speed opener=church key,Speed Rail=speed rack=well,Dishwasher=glasswasher,Keg,Ice Mold=ice tray,Bitters Bottle=dasher bottle=dasher,Atomizer=spray bottle=mister,Garnish Tray=caddy=fruit caddy=condiment holder,Optic=optics,Champagne Stopper=wine stopper=bottle stopper=stopper,Glass Rimmer=rimmer,Smoker=smoking gun=cocktail smoker,Squeeze Bottle,Soda Siphon=siphon=soda stream=sodastream,Whisk=milk frother=frother,Pitcher=jug,Drip Tray,Wine Fridge,Ladder,Glass Rack,Centrifuge,Scale=scales,Pestle,Torch=blowtorch,Foil Cutter,Beer Engine=hand pump,Parisian Shaker=french shaker,Coffee Machine=espresso machine',
'Lewis Bag,Ice Mallet=mallet,Absinthe Spoon,Absinthe Fountain,Wine Thief,Refractometer,Tamper,Champagne Sabre=sabre=champagne sword,Whipping Siphon=isi whip=whipped cream siphon=cream whipper,Sous Vide=immersion circulator,Rotovap=rotary evaporator,Spindle Mixer=hamilton beach=drink mixer,Citrus Reamer=reamer,Ah-So=butlers friend=ah so,Dehydrator,Ice Press=ice ball press,Hydrometer,pH Meter,Ice Saw=bistro saw,Crown Capper=capper,Tin,Coravin,Wine Aerator=aerator',
'Bois Lélé=swizzle bois lele=lele stick=lele,Tastevin,Molinillo,Spile,Loggerhead=flip dog=hot poker,Clinebell=clinebell machine,Yarai=yarai mixing glass,Porthole=porthole infuser'],
['glass','Name a type of glass or vessel for a drink',
'Martini Glass=cocktail glass=v shaped glass,Wine Glass,Shot Glass=shot,Pint Glass=pint,Champagne Flute=flute,Beer Mug=mug','Margarita Glass,Highball=highball glass,Rocks Glass=rocks=old fashioned glass=lowball=lowball glass,Beer Glass,Whiskey Glass=tumbler=whisky glass,Solo Cup=red solo cup=plastic cup=cup',
'Coupe=coupe glass=champagne coupe,Collins Glass=collins,Copper Mug=moscow mule mug=mule mug,Stein=beer stein,Snifter=brandy snifter=brandy glass=balloon,Hurricane Glass=hurricane,Goblet,Tiki Mug=tiki glass,Red Wine Glass,White Wine Glass,Pilsner Glass=pilsner,Flask=hip flask,Stemless Wine Glass=stemless,Double Rocks=double old fashioned,Coffee Mug,Fishbowl=fish bowl,Mason Jar=jam jar=jar,Tankard,Can,Bottle,Yard Glass=yard of ale=yard,Chalice,Boot=beer boot=das boot,Punch Bowl,Pitcher',
'Glencairn=glencairn glass,Nick and Nora=nick and nora glass,Tulip=tulip glass,Weizen Glass=weizen=wheat beer glass=hefeweizen glass,Julep Cup=mint julep cup=julep,Irish Coffee Glass=irish coffee mug,Sour Glass=whiskey sour glass,Cordial Glass=cordial=liqueur glass,Sherry Glass=sherry,Port Glass,Coconut=coconut shell,Pineapple,Punch Cup=punch glass,Schooner,Poco Grande=pina colada glass,Decanter,Teacup=tea cup,Spritz Glass,Ochoko=sake cup,Grappa Glass=grappa,Absinthe Glass,Drinking Horn=horn,Gin Balloon=copa=copa de balon=gin glass,Fizz Glass,Stange=kolsch glass,Teku=teku glass,Thistle=thistle glass,Pony=pony glass,Growler,Sling Glass=sling,Nonic=nonic pint,Quaich,Tumbler Cup,Burgundy Glass,Bordeaux Glass,Carafe,Champagne Saucer,Bota Bag=wineskin',
'Copita=catavino,Masu,Tokkuri,Tasting Glass,ISO Glass,Vaso,Middy,Pot,Willi Becher=willibecher,Kwak Glass,Bock Glass,Jicara,Scorpion Bowl=volcano bowl,Zombie Glass,Seidel,Cantarito=clay cup,Pokal,Rummer,Kylix,Noggin,Pewter Mug,Amphora,Porron,Trembleuse,Caballito,Firing Glass,Handle,Pilstulpe',
'Kantharos,Veladora=veladora glass,Stirrup Cup,Guampa,Bumper,Römer=roemer=romer,Tyg,Puzzle Jug,Skyphos,Qvevri=kvevri,Piyala,Rhyton,Mazer'],
['liqueur','Name a liqueur',
'Kahlua=coffee liqueur,Baileys=irish cream=baileys irish cream,Triple Sec,Jagermeister=jager,Amaretto=disaronno','Cointreau,Grand Marnier,Limoncello,Peach Schnapps=schnapps,Southern Comfort=soco,Malibu,Peppermint Schnapps',
'St-Germain=saint germain=elderflower liqueur=elderflower,Campari,Aperol,Frangelico,Chambord,Midori,Blue Curacao=curacao,Creme de Menthe,Sambuca,Chartreuse=green chartreuse=yellow chartreuse,Drambuie,Rumchata,Tia Maria,Creme de Cacao,Butterscotch Schnapps=buttershots,Creme de Cassis=cassis,Goldschlager,Fireball,Apple Pucker=sour apple pucker,Godiva=chocolate liqueur,Hpnotiq,Rumple Minze,Sloe Gin,Galliano',
'Benedictine,Maraschino=luxardo=luxardo maraschino,Licor 43=43=cuarenta y tres,Pimm\'s,Creme de Violette,Fernet=fernet branca,Advocaat,Banana Liqueur=creme de banane=banana,Falernum=velvet falernum,Pama=pama pomegranate,Tuaca,Domaine de Canton=canton=ginger liqueur,Cherry Heering=heering,Strega,Amarula,Soho=lychee liqueur=ditta=kwai feh,Mr Black=mr black,Pallini,Alize,X-Rated,Screwball=skrewball,Tequila Rose,Ancho Reyes,Apricot Brandy=apricot liqueur,Cherry Brandy,Creme de Mure=blackberry liqueur,Raspberry Liqueur=framboise,Cynar,Suze,Allspice Dram=pimento dram,Anisette,Creme de Noyaux,Dry Curacao=pierre ferrand dry curacao,Sheridan\'s,Italicus,Hazelnut Liqueur,Nocino,Umeshu,Patron Citronge,Patron XO Cafe=patron xo,Yukon Jack,Irish Mist,Ouzo',
'Kummel,Becherovka,Unicum=zwack,Genepy=genepi,Parfait Amour,Mandarine Napoleon=mandarine napoleon,Pisang Ambon,Aurum,Ratafia,Swedish Punsch=punsch,Xtabentun=xtabentun,Licor de Hierbas,Goldwasser=danziger goldwasser,Krupnik=krupnikas,Vana Tallinn,Glayva,Aftershock=after shock,Get 27,Damiana=damiana liqueur,Pages Verveine=verveine=verveine du velay,Ginjinha=ginja,Licor Beirao=beirao,Killepitsch,Salmiakki=salmiakki koskenkorva,Creme de Rose,Mozart,Sabra,Barenjager=barenjager honey,Fior d\'Alpi,Mirto,Maurin Quina',
'Rosolio,Izarra,Mastiha=mastika,Rompope,Visinata,Centerbe=centerba,Pacharan=patxaran,Trappistine,Alkermes=alchermes,Lakka=cloudberry liqueur=lakkalikoori'],
['spirit','Name a type of spirit or hard liquor (not a brand)',
'Vodka,Tequila,Whiskey=whisky,Rum,Gin','Bourbon,Brandy,Scotch,Cognac,Moonshine',
'Mezcal=mescal,Rye=rye whiskey,Absinthe,Soju,Schnapps,Everclear=grain alcohol=neutral grain spirit,Pisco,Grappa,Cachaca,Irish Whiskey,Ouzo,Baijiu,Shochu,Armagnac,Sambuca,Tennessee Whiskey,Japanese Whisky,Canadian Whisky,Spiced Rum,White Rum=light rum,Dark Rum',
'Aquavit=akvavit,Calvados,Arak,Raki,Applejack,Genever=jenever,Pastis,Sotol,Rakia=rakija,Slivovitz=sljivovica,Aguardiente,Kirsch=kirschwasser,Single Malt=single malt scotch,Eau de Vie,Palinka,Sloe Gin,Anisette,Poitin=poteen,Raicilla,Bacanora,Rhum Agricole,Corn Whiskey,White Dog,Awamori,Reposado,Navy Strength Gin,Old Tom Gin,Fruit Brandy,Pear Brandy=poire williams,Overproof Rum,Apple Brandy,Feni=fenny,Batavia Arrack=arrack,Brannvin,Blended Scotch,Anejo Tequila=anejo,Obstler,Marc',
'Moutai=maotai,Tsipouro,Tsikoudia,Orujo,Singani,Lambanog,Clairin,Korn=kornbrand,Horilka,Tuica,Chacha,Ogogoro,Waragi,Mahua,Zivania,Boukha=boukha,Bagaco=bagaceira,Medronho,Charanda,Lao-Lao=lao khao,Kaoliang=kaoliang wine,Topinambur,Himbeergeist,Samogon,Viljamovka,Trester,Vinjak,Akpeteshie,Cocuy,Comiteco,Uisce Beatha',
'Arkhi=arkhi milk vodka,Mamajuana,Hierbas Ibicencas,Witblits,Mampoer,Guaro,Kachasu,Changaa=chang\'aa,Enzian,Tuzemak,Pox=posh,Oghi,Aragh=aragh sagi,Desi Daru=desi,Raksi,Sopi,Ara'],
['ferment','Name something alcohol can be made from',
'Grapes=grape,Potatoes=potato,Barley,Wheat,Corn=maize,Apples=apple,Rice','Sugar=sugarcane=sugar cane=cane,Agave=blue agave=cactus,Hops,Rye,Honey,Yeast',
'Molasses,Plums=plum,Cherries=cherry,Pears=pear,Peaches=peach,Juniper=juniper berries,Pineapple,Oats=oat,Malt,Strawberries=strawberry,Bananas=banana,Berries=berry,Blackberries=blackberry,Bread,Fruit,Grain,Orange=oranges,Beets=sugar beet=beet=beetroot',
'Sorghum,Dandelion=dandelions,Elderberry=elderberries,Elderflower,Coconut,Milk=mares milk=whey,Millet,Cassava=yuca=manioc,Sweet Potato=sweet potatoes,Apricot=apricots,Rhubarb,Blueberries=blueberry,Raspberries=raspberry,Pomegranate,Maple Syrup=maple sap=maple,Palm Sap=palm=toddy,Fig=figs,Dates=date,Quince,Mango,Watermelon,Cranberry=cranberries,Buckwheat,Spelt,Tomato=tomatoes,Raisins=raisin,Rose Hips=rosehip,Ginger,Pumpkin,Anise=aniseed,Kiwi,Gooseberry=gooseberries,Lychee,Passion Fruit,Currants=blackcurrant=redcurrant,Triticale,Quinoa,Black Sesame=sesame,Damson=damsons,Sloe=sloes,Wood,Carrots=carrot',
'Cashew=cashew apple=cashew fruit,Nettle=nettles,Birch Sap=birch,Parsnip=parsnips,Jerusalem Artichoke,Medlar,Teff,Rowan Berries=rowanberry=rowan,Marula,Prickly Pear,Mahua=mahua flowers,Cloudberry=cloudberries,Persimmon,Longan,Durian,Jackfruit,Gentian=gentian root,Chestnut=chestnuts,Fonio,Seaweed=kelp,Oak Leaf=oak leaves,Mulberry=mulberries,Haskap,Yacon,Cocoa=cacao=cocoa pulp,Coffee=coffee cherry,Kumquat,Peas=pea,Shiso,Hibiscus,Dasylirion=sotol=desert spoon,Heather',
'Ti Root=ti plant,Strawberry Tree Fruit=arbutus=medronho,Lichen=reindeer moss,Saguaro=saguaro fruit,Mesquite=mesquite pods,Nipa=nipa palm,Yam=yams,Algarroba,Cow Parsnip=hogweed,Air=carbon dioxide=co2'],
['drunk-slang','Name a slang word for drunk',
'Wasted,Hammered,Tipsy,Buzzed,Smashed','Plastered,Trashed,Sloshed,Lit,Shitfaced,Blackout=blacked out,Fucked Up',
'Tanked,Bombed,Loaded,Wrecked,Pissed,Faded,Turnt=turnt up,Crunk,Hosed,Blitzed,Stoned,Blasted,Gone,Sauced=on the sauce,Lubricated=well oiled,Intoxicated,Inebriated,Bladdered,Legless,Three Sheets to the Wind=three sheets,Boozed Up=boozy,Destroyed,Messed Up,Obliterated,Annihilated,Slammed,Drunk as a Skunk,White Girl Wasted,Bent,Feeling Good,Cooked,Gassed,Under the Influence',
'Sozzled,Pickled,Stewed,Soused,Tight,Merry,Wankered,Trolleyed,Paralytic,Steaming,Squiffy,Half Cut,Tiddly,Out of It,Juiced,Liquored Up,Ripped,Canned,Lashed=on the lash,Leathered,Mashed,Battered,Blotto,Pie-Eyed,Langers=langered,Ossified,Plowed=ploughed,Polluted,Pissed as a Newt,Lathered,Blootered,Bevvied=bevvied up,Tight as a Tick,Worse for Wear,Off Your Face=off my face,Twisted,Schwasted,Snockered,Shickered=shicker,Tore Up,Mullered,Out of Your Tree,Seeing Double,In the Bag,Slaughtered,Hooched Up,Bollocksed,Rat-Arsed=ratted=ratarsed,Skunked,Wiped Out,Fried,Tossed,Toasted,Zonked,Crocked,Slizzard,Throwed,Swacked,Sideways,Loose,Swizzled,Rotten,Maggoted=maggot,Fershnickered',
'Zozzled,Ginned Up,Spifflicated,Stocious=stotious,Ankled,Jarred,Fluthered,Stinko,Stinking,Corned,Tight as a Drum,Scuttered,Lit Up Like a Christmas Tree,Full as a Boot,Steamboats,Gee-Eyed,Banjaxed,Jingled,Whittled,Owled,Oiled,Lushy=lush,Half Seas Over,Tired and Emotional,Schnockered,Muntered,Gazeboed,Carparked,Hoovered,Trousered,Newted,Cabbaged,Mortal=mortalled,Guttered,Blind,Fuddled,Muzzy,Cockeyed,Pixilated,Elephants=elephants trunk,Brahms and Liszt=brahms,Marinated,Embalmed,Tipsified,Woozy,Blutered',
'Crapulous=crapulent,Cherry-Merry,Nimptopsical,Cup-Shot=cupshot,Capernoited,Pot-Valiant,Been to Barbados,Jug-Bitten=jug bitten,Lappy,Fox-Drunk=foxed,Bosky,Tight as a Boiled Owl=drunk as a boiled owl,Ebrious,Temulent'],
['cheers','Say “cheers” in a language other than English',
'Salud,Salut,Prost,Sante=a votre sante','Skol=skal=skaal,Kanpai=campai,Cin Cin=chin chin,Slainte,Saude',
'Na Zdrowie=nazdrowie,L\'chaim=lchaim=le chaim=lechayim,Gan Bei=ganbei,Proost,Na Zdorovie=nazdarovya=na zdorovye=za zdorovie=nostrovia=na zdarovya,Geonbae=gunbae=konbae,Salute,Yamas=yiamas=jamas,Opa,Tchin Tchin,Zum Wohl,Na Zdravi=nazdravi',
'Kippis,Serefe=sherefe,Egeszsegedre=egeszsegunkre=egeszsegere,Zivjeli=ziveli,Na Zdrave=nazdrave,Na Zdravie,Budmo,Noroc,Yam Seng=yum sing=yam sing,Gom Bui,Prosit,Tagay,Mot Hai Ba Yo=mot hai ba=yo,Dzo,Terviseks=proosit,I Sveikata=sveikata,Prieka=priekā,Iechyd Da=iechyd da,Arriba Abajo Al Centro Pa Dentro=arriba abajo,Slainte Mhath,Be Salamati=salamati,Fi Sahtak=besseha=fe sahetek=sahtak,Chok Dee=chon gaew=chok dii,Topa,Gesondheid,Kia Ora,Gezuar',
'Gaumarjos,Genatst=kenatsd=genatzt,Santjes=santjes,Okole Maluna,Bula,Afya=maisha marefu,Mabuhay,Manuia,Osasuna,Yec\'hed Mat=yechedmat=yec\'hed mad,Mauri Ora,Nush Olsun=nus olsun,Za Zdravie,Buvem,Bersulang,Je Via Sano,Bibamus,Prosit Vobis,Tulgatsgaaya=erüül mendiin tölöö=eruul mendiin toloo,Za Nas,Kasutta,Živijo=na zdravje,Saha=saha w hna',
'Nunc Est Bibendum,ʼIwlIj jachjaj=iwlij jachjaj,Den Sooluk=den sooluk uchun,Aapki Sehat Ke Liye,Hipahipa'],
['fictional-bar','Name a bar, pub or tavern from fiction',
'Moe\'s=moes tavern,Cheers,MacLaren\'s=maclarens pub,Paddy\'s=paddys pub','The Drunken Clam=drunken clam,Mos Eisley Cantina=cantina=star wars cantina=chalmuns,Three Broomsticks=the three broomsticks,Leaky Cauldron=the leaky cauldron,Coyote Ugly',
'The Prancing Pony=prancing pony,Merlotte\'s=merlottes,The Alibi Room=alibi=the alibi,The Winchester=winchester,Rick\'s Café Américain=ricks cafe=ricks,The Queen Vic=queen vic=queen victoria,Rovers Return=the rovers return,The Hog\'s Head=hogs head,Snuggly Duckling=the snuggly duckling,Bada Bing,The Garrison=garrison,Titty Twister,Poor Richard\'s=poor richards,Snakehole Lounge=the snakehole lounge,Double Deuce=the double deuce,The Roadhouse=roadhouse=harvelles roadhouse,Quark\'s=quarks bar,Ten Forward=ten forward,Bob\'s Country Bunker,Mystic Grill,The Bronze=bronze',
'The Green Dragon=green dragon,The Slaughtered Lamb=slaughtered lamb,Regal Beagle=the regal beagle,The World\'s End=worlds end,The Nag\'s Head=nags head,Korova Milk Bar=korova,The Gold Room=gold room=overlook bar,The Blue Oyster=blue oyster bar=blue oyster,The Woolpack=woolpack,Boar\'s Nest=the boars nest,The Mended Drum=mended drum=the broken drum,The Bannered Mare=bannered mare,Stardrop Saloon=the stardrop saloon,Milliways=restaurant at the end of the universe,Seventh Heaven=7th heaven,Josie\'s=josies bar,The Hanged Man=hanged man,Afterlife,The Phoenix Club=phoenix nights,Kit Kat Club,Bang Bang Bar=the bang bang bar,Sister Margaret\'s=sister margarets=hellhouse,The Bamboo Lounge=bamboo lounge,Tech Noir,The Continental Bar=the continental,The Admiral Benbow=admiral benbow,Gem Saloon=the gem=the gem saloon,The Vulgar Unicorn,Fangtasia,Caritas,Oga\'s Cantina=ogas,Jack Rabbit Slim\'s',
'The Snakepit Inn=snakepit inn,The Brick=the brick,Waystone Inn=the waystone=waystone,Inn of the Last Home,Club Obi Wan,Club Silencio=silencio,Chora\'s Den,Puzzles,The Yawning Portal=yawning portal,The Elfsong Tavern=elfsong,The Third Rail=third rail,Atomic Wrangler,Callahan\'s=callahans crosstime saloon,Gaston\'s Tavern=gastons,Boar\'s Head Tavern=boars head=the boars head,Tabard Inn=the tabard,The Spouter Inn=spouter inn,The Pig and Whistle=pig and whistle,The Lion\'s Pride',
'The Moon Under Water=moon under water,The Spyglass=the spy-glass,Floating Vagabond,Munden\'s Bar,Maison Derrière,Six Jolly Fellowship Porters=six jolly fellowship-porters,Barney Kiernan\'s=barney kiernans'],
['song','Name a song with alcohol or a drink in the title',
'Margaritaville,Tequila,Tequila Sunrise,Escape (The Piña Colada Song)=pina colada song=escape=the pina colada song,Red Red Wine,Whiskey in the Jar','Gin and Juice,Champagne Supernova,Red Solo Cup,Tennessee Whiskey,Pour Some Sugar on Me,Drunk in Love,99 Bottles of Beer=99 bottles of beer on the wall=ninety nine bottles of beer,Drink in My Hand',
'Swimming Pools=swimming pools drank,Champagne Problems,Beer Never Broke My Heart,Whiskey Glasses,Tipsy=a bar song=a bar song tipsy,Tequila Makes Her Clothes Fall Off,Beer for My Horses,Lilac Wine,Alcohol,Drunk,Shots,Two Pina Coladas,Beer in Mexico,Alabama Song=whiskey bar=alabama song whiskey bar,Blame It=blame it on the alcohol,Whiskey Lullaby,One Bourbon One Scotch One Beer=one scotch one bourbon one beer,Hennessy,Rum and Coca-Cola=rum and coca cola,Drinkin\' Problem=drinking problem,Drunk on You,Strawberry Wine,Buy U a Drank=buy you a drank,Pass the Courvoisier,Sippin on Some Syrup,Love Drunk,Drunk on Love,Red Wine Supernova,Cocktails for Two,I Like Beer,Beers and Sunshine,Drunk Groove,Drunk Text,Beer',
'Cracklin\' Rosie=cracklin rosie,Bottle Let Me Down=the bottle let me down,Cigarettes and Alcohol,There\'s a Tear in My Beer=tear in my beer,Have a Drink on Me,Moonshine,White Lightning,Rum Is for Drinking Not for Burning,Streams of Whiskey,Nancy Whiskey,Whiskey River,Bubbles in My Beer,Chug-a-Lug,Milk and Alcohol,Bad Bad Whiskey,Little Ole Wine Drinker Me=little old wine drinker me,Scotch and Soda,Summer Wine,Wine Beer Whiskey,Sunshine and Whiskey,Tequila Sheila,Mezcal,Pop a Top,Vodka,Absinthe,Bottle of Wine,The Piano Has Been Drinking=the piano has been drinking not me,Wine Colored Roses,Drinking Class,Cold Gin,Bloody Mary,Brandy=brandy youre a fine girl=brandy (you\'re a fine girl),Sweet Cherry Wine,Yesterday\'s Wine=yesterdays wine,Whiskey and You,Drink a Beer,Day Drinking,Sangria,Straight Tequila Night,Jose Cuervo,Jack Daniels If You Please,Champagne Showers,Sake Bomb,Drunken Sailor=what shall we do with a drunken sailor,Beer Barrel Polka=roll out the barrel,Tiny Bubbles,Whiskey Rock-a-Roller,Poison Whiskey,Spill the Wine,Whisky in the Morning,Beer Can\'t Fix,Moonshine Lullaby,Alcoholic,Bud Like You,John Barleycorn=john barleycorn must die,Tequila Little Time,Mojito,Champagne Kisses,Champagne and Reefer,Mimosa,Margarita',
'Gin House Blues,Jockey Full of Bourbon,Warm Beer and Cold Women,Drinking Wine Spo-Dee-O-Dee=drinkin wine spo dee o dee,One Mint Julep,Rum and Coke,Sloppy Drunk Blues=sloppy drunk,The Old Dun Cow,Elderberry Wine,Jug of Wine,Kentucky Bourbon,Bourbon in Kentucky,Gin Soaked Boy,Kiss the Bottle,Whiskey Bent and Hell Bound,Whiskey Man,Vodka and Ayahuasca,Kahlua,What\'s Made Milwaukee Famous=whats made milwaukee famous has made a loser out of me,Six Pack Summer,Six Pack,Rye Whiskey,Wine Women and Song,Cocktail',
'Moonshiner,Bring Us In Good Ale=bring us good ale,In München steht ein Hofbräuhaus=in munchen steht ein hofbrauhaus,The Parting Glass=parting glass,Whiskey You\'re the Devil=whiskey youre the devil,To Anacreon in Heaven=anacreontic song,Champagne Charlie'],
['hangover','Name a hangover cure people swear by',
'Water,Coffee,Greasy Food=fast food=mcdonalds=burger,Advil=ibuprofen=aspirin=tylenol=painkillers=pain killers,Sleep=nap,Gatorade=electrolytes=sports drink','Bloody Mary,Hair of the Dog=more alcohol=beer=drinking more,Pedialyte,Bacon=bacon and eggs=bacon egg and cheese=bacon sandwich=bacon roll,Eggs=egg,Pickle Juice=pickles,Pizza,Liquid IV,Toast=bread',
'Bananas=banana,Coconut Water,Pho,Ramen=noodles=noodle soup,Ginger Ale=ginger=ginger tea,Shower=cold shower=hot shower,Coke=coca cola=soda=diet coke,Breakfast Burrito=burrito,Alka-Seltzer=alka seltzer,Full English=full english breakfast=fry up=breakfast,Tacos=taco,Mimosa,Orange Juice=oj,Soup=chicken soup=chicken noodle soup,Exercise=workout=running=run,Fries=french fries=chips,Hash Browns=hash brown,Tea=green tea,IV Drip=iv,Vitamins=vitamin c=b12=vitamin b,Pancakes,Vomiting=throwing up,Kebab,Ice Cream,Salt=salty food,Gravy=biscuits and gravy,Avocado Toast=avocado,Smoothie,Emergen-C=emergen c,Sex,Weed=marijuana=cannabis,Fresh Air=walk=a walk,Lucozade,Berocca,Pepto-Bismol=pepto,Red Bull=energy drink',
'Menudo,Michelada,Prairie Oyster,Raw Egg=raw eggs,Haejangguk=hangover soup,Congee=jook,Activated Charcoal=charcoal,Milk Thistle,Irn-Bru=irn bru,Honey,Sauna,Swimming=swim=ocean swim=cold plunge=ice bath,Tomato Juice,Pozole,Chilaquiles,Dim Sum,Corned Beef Hash=corned beef,Poutine,Kimchi,Milk,Apple Cider Vinegar,Lemon Water=lemon=lemon juice,Dioralyte,Curry,Oatmeal=porridge,Watermelon,Crackers=saltines,Yoga,Spicy Food,Activia=yogurt,Miso Soup=miso,Kombucha,Bagel,Asparagus,DHM=dihydromyricetin,Zbiotics,NAC,Bone Broth=broth,Chocolate Milk,Alkaline Water,Oxygen,Honey on Toast,Peppermint Tea=peppermint,Cheeseburger,Fernet=fernet branca,Hydralyte,Suero,Caldo=caldo de res=caldo de pollo,Ceviche',
'Underberg,Ya-Ka-Mein=yakamein=old sober,Leche de Tigre,Rollmops=rollmop=pickled herring=herring,Tripe Soup=iskembe=iskembe corbasi=tripe,Umeboshi=pickled plums,Turmeric=ukon,Cabbage=raw cabbage=sauerkraut,Prickly Pear=prickly pear extract,Buttermilk,Kefir,Pickle Brine,Encebollado,Caldo de Costilla,Kvass,Hovenia=raisin tree,Shakshuka,Persimmon=persimmons,Banitsa,Khash,Fernet and Coke',
'Deep-Fried Canary=deep fried canary=fried canary,Owl Eggs=owl egg,Sheep\'s Eyes=sheep eyeballs=sheeps eyes,Rubbing Lemon in Your Armpit=lemon in armpit=lemon under armpit,Sheep\'s Lungs=sheep lungs=sheep lung,Rabbit Dropping Tea=rabbit droppings=rabbit poop,Eel=raw eel=bitter almonds and eel,Amethyst'],
['drinking-game','Name a drinking game',
'Beer Pong=beirut,Flip Cup,King\'s Cup=kings=ring of fire=circle of death,Never Have I Ever,Quarters','Rage Cage,Truth or Drink=truth or dare,Power Hour,Drunk Jenga=jenga,Most Likely To,Beer Die=snappa,Shotgunning=shotgun=shotgun a beer',
'Edward Fortyhands=edward 40 hands,Slap Cup,Ride the Bus,Fuck the Dealer=screw the dealer,Civil War,Stump=hammerschlagen,Flippy Cup,Pong,Case Race,Beer Bong=funnel,Boat Race=boat races,Waterfall,Thumper,Cornhole,Baseball=baseball beer pong,Horse Race=horse races,Drunk Driver,Beer Olympics,Two Truths and a Lie,Centurion=century club,Asshole=president,Up the River Down the River=up and down the river,Would You Rather,Keg Stand,Battleshots=battleship,Bullshit=bs=cheat,Movie Drinking Game,Uno,Twister,Spin the Bottle,Mario Kart=beerio kart,Roxanne,Drunk Uno,Beer Darts,Kan Jam,Higher or Lower,Fingers=chalice,Paranoia',
'Fuzzy Duck,Zoom Schwartz Profigliano=zoom schwartz,Buffalo=buffalo club,Mexico=mexican dice,Three Man=threeman,Liar\'s Dice,Categories,Dizzy Bat,Wizard Staff=wizard staffs=wisest wizard,Sociables,Pyramid,Bizz Buzz=fizz buzz=buzz,Drunk Pirate,Cheers to the Governor=cheers governor=21,Medusa,Tippy Cup,Bite the Bag,Suck and Blow,Indian Poker=forehead poker,Wine Pong=champagne pong,Beer Ball=beerball,Drink While You Think=name game,Odds,Irish Poker,Beer Hockey,Snakes=snake eyes,Shot Roulette=russian roulette,Jackbox,Goon of Fortune,Speed Pong,Dirty Pint,Taps,Bus Driver,Flunkyball,I\'m Going to a Picnic=im going on a picnic,Matchbox,Fives=spoof,Tower of Power,International Drinking Rules,Landmines=landmine,Chandeliers=chandelier,Beer Checkers=shot checkers,Moose,Ibble Dibble=ibble dibble,Survivor Flip Cup',
'Titanic=the titanic game,Baskin Robbins 31=baskin robbins,Beer Mile,Three Six Nine=369,Seven Eleven Doubles=7-11 doubles,Pennying=penny,Viking Master=vikings,Dudo,Cardinal Puff,Beersbie=polish horseshoes=beer frisbee,Nunchi=nunchi game,Louisville Chugger,Hi Bob=bob newhart,Kinito=quinito,Dado,Whale\'s Tails=whales tails=prince of wales,Meiern=mia=maxle=mäxchen,Passatella,Sevens=lucky sevens,Captain Paralytic Mungo,Chinchirorin=chinchiro',
'Kottabos=cottabos,Morra,Jiuling,Toepen'],
['bloody-mary','Name something that goes in or on a Bloody Mary',
'Tomato Juice=tomato,Vodka,Celery=celery stick=celery stalk,Hot Sauce=tabasco,Ice','Olives=olive,Pepper=black pepper,Salt,Worcestershire Sauce=worcestershire=worcester sauce=worchestershire,Bacon=bacon strip,Lemon=lemon juice=lemon wedge,Lime=lime juice=lime wedge',
'Horseradish,Pickle=pickles=pickle spear,Celery Salt,Shrimp=prawn,Pickle Juice=pickle brine,Olive Brine=olive juice,Clamato=clam juice,Old Bay,Jalapeno=jalapenos,Cheese=cheese cube=cheddar,Pepperoncini=peppers=pepperoncinis,Cocktail Onion=onion=pearl onion=onions,Tajin,Sausage=meat stick=slim jim=beef stick,Beef Jerky=jerky,Burger=slider=mini burger=cheeseburger,Cayenne=cayenne pepper,Sriracha',
'Pickled Green Beans=green bean=green beans=dilly beans,Garlic=garlic powder,Paprika=smoked paprika,Cucumber,Dill,Cherry Tomato,Crab=crab claw=crab leg,Salami=salumi,Pickled Okra=okra,Asparagus=pickled asparagus,Fried Chicken=chicken wing=chicken wings=chicken,Soy Sauce,Oyster=oysters,Parsley,Gin,Beer=beer chaser,Lobster=lobster tail,Mozzarella=mozzarella ball,Banana Pepper=banana peppers,Onion Rings=onion ring,Hard-Boiled Egg=egg=hard boiled egg=quail egg,Sugar,Cilantro,Tequila,Basil,Pizza=pizza slice,Corn Dog=hot dog,Lemon Pepper,Chili Powder=chili,Grilled Cheese,Radish,Pepperoni,Blue Cheese=blue cheese olive,V8,Mustard=dijon,Rosemary,Bell Pepper,Artichoke=artichoke heart',
'Beef Broth=beef bouillon=beef consomme=bouillon,Sherry=fino sherry,Wasabi,Fish Sauce,Kimchi,Cornichon=gherkin,Capers=caper,Caper Berry,Pickled Beet=beet=beets,Brussels Sprout=brussels sprouts=pickled brussels sprout,Red Wine=port,Balsamic Vinegar=balsamic,Gochujang,Orange Juice=orange,Maggi=maggi seasoning,Celery Bitters=bitters,Cumin,Tater Tots=tater tot,Pickled Mushroom=mushroom=mushrooms,Aquavit,Mezcal,Carrot=carrots=pickled carrot,Chives=chive,Scallion=green onion=spring onion,Steak Sauce=a1=a1 sauce,Fennel,Harissa,Marmite',
'Anchovy=anchovies=anchovy paste,Sake,Cheese Curds=cheese curd,Pickled Herring=herring,Sea Urchin=uni,Lovage=lovage stem,Whole Chicken=whole fried chicken,Sun-Dried Tomato=sundried tomato,Nori=seaweed,Mussel=mussels=smoked mussel,Celeriac'],
['canned','Name a hard seltzer, cider or canned cocktail brand',
'White Claw,Truly,High Noon,Angry Orchard,Mike\'s Hard Lemonade=mikes=mikes hard,Twisted Tea','Smirnoff Ice,Four Loko,Bud Light Seltzer,Cutwater,Surfside,Strongbow,BuzzBallz=buzzball',
'Vizzy,Topo Chico=topo chico hard seltzer,Corona Seltzer=corona hard seltzer,Bon V!V=bon and viv=bon viv,Nutrl=nütrl,Arctic Summer,Happy Dad,Mom Water,Long Drink=the long drink=finnish long drink,Simply Spiked=simply,Arnold Palmer Spiked,Seagram\'s Escapes=seagrams,Bacardi Breezer=breezer,WKD,Magners=bulmers,Kopparberg,Somersby,Austin Eastciders,Woodchuck,Ace=ace cider,Downeast,Fresca Mixed,Hard Mtn Dew=hard mountain dew,Jack and Coke,On the Rocks=otr,Cayman Jack,Bartles and Jaymes,Redd\'s=redds apple ale,Not Your Father\'s Root Beer,Zima,Hooch,Sunny D Vodka Seltzer=sunny d,Jose Cuervo Margarita=jose cuervo,Stella Cidre,Thatchers,Rekorderlig,Aspall,Henry Weinhard=henrys hard soda=henrys,Carbliss,Lone River=lone river ranch water,Press,Beatbox,Clubtails',
'Crook and Marker,Golden Road,Crown Royal Cola,Canteen,Onda,Spindrift Spiked,Bold Rock,2 Towns=two towns,Schilling,Stowford Press,Westons=henry westons,Frosty Jack\'s=frosty jacks,Old Rosie,Savanna=savanna dry,Hunters,Strike Out,Loverboy,Social Hour,Fishers Island Lemonade=fishers island,Tip Top,Truly Vodka Seltzer,Mighty Swell,Wild Basin,Willie\'s Superbrew,Barefoot Hard Seltzer=barefoot,Cacti,Pabst Hard Coffee,Jiant,Nude,White Star,Moth=moth drinks,Funkin,Gordon\'s,Smirnoff Seltzer,Suntory -196=minus 196=-196=strong zero,Horoyoi,Hard Solo=hard rated,Vodka Cruiser=cruiser,Bundaberg Rum and Cola,Woodstock,Juneshine,Flying Embers,Sparks,Joose,Seattle Cider,Original Sin,Blake\'s=blakes hard cider,Citizen Cider,Shacksbury,Virtue=virtue cider,Dragon Soop=dragon soop,MD 20/20=mad dog=mad dog 20 20,Tilt,Hornsby\'s,Sidra Mundial,Au Vodka',
'Volley,Two Chicks,Post Meridiem,Straightaway,Livewire,Hoxie,Aval,Eric Bordelet,Isastegi,Sidra Trabanco=trabanco,Eve\'s Cidery,Farnum Hill,Black Widow,Portland Cider=portland cider company,Reverend Nat\'s,Tieton,Golden State Cider,Nine Pin,Graft,Wolffer=wolffer estate,Westward,Sheppy\'s,Hogan\'s,Lilley\'s,Orchard Pig,Angry Balls,Nectar=nectar hard seltzer,San Juan Seltzer=san juan,Pura Still,Served,Chu-hi=chuhai,Cardinal Spirits,Drnxmyth,Novo Fogo,Etienne Dupont=dupont,Hyoketsu',
'Oliver\'s,Ross-on-Wye,Little Pomona,Txopinondo,Petritegi,Zapiain,Snowdrift,Find and Foster'],
['aperitif','Name a vermouth, amaro or bitter liqueur by brand or name',
'Campari,Aperol,Martini and Rossi=martini,Jagermeister=jager,Fernet-Branca=fernet','Angostura=angostura bitters,Cinzano,Averna=amaro averna,Dolin,Carpano Antica=antica formula=carpano,Noilly Prat',
'Montenegro=amaro montenegro,Cynar,Lillet=lillet blanc,Cocchi=cocchi americano=cocchi vermouth di torino,Punt e Mes,Suze,Pimm\'s,Nonino=amaro nonino,Dubonnet,Ramazzotti,Select=select aperitivo,Gallo,Peychaud\'s=peychauds bitters,Tribuno,Stock',
'Lucano=amaro lucano,Meletti=amaro meletti,Ciociaro=amaro ciociaro,Braulio=amaro braulio,Sfumato=amaro sfumato,Nardini=amaro nardini,Zucca=rabarbaro zucca,Cappelletti,Bonal,Salers,Byrrh,Lo-Fi=lofi,Gran Classico,Contratto,Vya,Imbue,Branca Menta=brancamenta,Unicum=zwack,Becherovka,Underberg,Luxardo Bitter=luxardo=luxardo bitter bianco,Lustau,Chartreuse,Italicus,Vecchio Amaro del Capo=amaro del capo,Regans=regans orange bitters,Mancino,Alpe,Yzaguirre,Miro,Casals,Cardamaro,Boissiere,Tempus Fugit,St. Agrestis=st agrestis,Forthave,Bruto Americano,Leopold Bros,Ferro-Kina=ferro china,Riga Black Balsam=riga balsam=black balsam',
'Santa Maria al Monte,Dell\'Etna=amaro dell etna,Pasubio=amaro pasubio,Sibilla=amaro sibilla,Abano=amaro abano,Tosolini=amaro tosolini,Rucolino,Amara=amara arancia,Bigallet=china china=bigallet china-china,Picon=amer picon,Elisir Novasalus=novasalus,Cocchi Dopo Teatro=dopo teatro,Scarpa,Alessio,Quinquina,Pio Cesare,Margerum,Eda Rhyne,High Wire,Fred Jerbis,Bordiga,Rinomato,Kina L\'Aero d\'Or=kina laero dor,Lacuesta,Perucchi,Quintinye,Belsazar,Sacred,Oscar 697=oscar.697,Gammel Dansk',
'Bäska Snaps=baska snaps,Malört=malort=jeppsons malort,Kina Lillet,Boker\'s=bokers bitters,Vergano=mauro vergano,Atxa,Partida Creus'],
['wine-country','Name a country that makes wine',
'France,Italy,Spain,USA=united states=america=us=united states of america','Australia,Argentina,Chile,Germany,Portugal,New Zealand,South Africa',
'Greece,Austria,Hungary,Canada,Mexico,Switzerland,Brazil,China,Georgia,Israel,Lebanon,England=uk=united kingdom=great britain',
'Croatia,Slovenia,Romania,Bulgaria,Moldova,Turkey=turkiye,Uruguay,Japan,India,Peru,Morocco,Cyprus,Serbia,Czech Republic=czechia,Slovakia,Ukraine,Russia,Armenia,Tunisia,Algeria,Egypt,Luxembourg,Belgium,Netherlands=holland,Denmark,Poland,Wales',
'North Macedonia=macedonia,Montenegro,Bosnia and Herzegovina=bosnia,Albania,Malta,Azerbaijan,Jordan,Syria,Palestine,Bolivia,Thailand,Vietnam,Indonesia,Kosovo,Liechtenstein,Kazakhstan,Uzbekistan,Zimbabwe,Kenya,Tanzania,Ethiopia,Madagascar,South Korea=korea,Sweden,Norway,Ireland,Namibia,San Marino,Lithuania,Latvia,Colombia,Venezuela,Ecuador,Taiwan,Paraguay,Turkmenistan,Tajikistan,Estonia,Finland,Scotland',
'Cape Verde=cabo verde,Myanmar=burma,Cuba,Reunion,Andorra,Vatican City=vatican,Bhutan,French Polynesia=tahiti,Dominican Republic,Nepal,Sri Lanka,Guatemala'],
['wine-type','Name a type or style of wine',
'Red=red wine,White=white wine,Rose=rosé=pink wine,Champagne,Prosecco,Sparkling=sparkling wine','Moscato,Chardonnay,Merlot,Cabernet Sauvignon=cabernet,Pinot Noir,Pinot Grigio=pinot gris,Sauvignon Blanc,Riesling,Port=port wine=porto',
'Dessert Wine,Sangria,Orange Wine=orange=skin contact wine=skin contact,Cava,Sherry,Malbec,Syrah=shiraz,Zinfandel=white zinfandel,Chianti,Bordeaux,Burgundy,Rioja,Natural Wine=natural,Ice Wine=eiswein,Mulled Wine,Lambrusco,Marsala,Boxed Wine=box wine,Beaujolais=beaujolais nouveau,Barolo,Cooking Wine,Sake=rice wine,Vermouth,Fortified Wine=fortified,Sweet Wine,Dry Wine,Table Wine,Blend=red blend=super tuscan,Sancerre,Chablis,Fruit Wine,Organic Wine=organic,Non-Alcoholic Wine=non alcoholic',
'Madeira,Pet-Nat=petillant naturel=pet nat,Sauternes,Cremant,Brut,Amarone,Vinho Verde,Late Harvest,Tokaji=tokay,Brunello=brunello di montalcino,Asti=asti spumante=spumante,Vin Santo=vinsanto,Biodynamic,Montepulciano,Gruner Veltliner,Gewurztraminer,Albarino,Cotes du Rhone,Chateauneuf-du-Pape,Gavi,Soave,Franciacorta,Blanc de Blancs,Blanc de Noirs,Muscadet,Valpolicella,Barbaresco,Sekt,Plum Wine,Mead=honey wine,Piquette,Pinotage,Tempranillo,Sangiovese,Grenache,Chenin Blanc,Vouvray,Extra Dry,Kosher Wine=kosher,Retsina,Tawny Port=tawny,Ruby Port,Demi-Sec,Frizzante',
'Amontillado,Fino,Oloroso,Manzanilla,Pedro Ximenez=px,Palo Cortado,Recioto,Ripasso,Vin Jaune,Banyuls,Maury,Passito,Beerenauslese,Trockenbeerenauslese,Spatlese,Kabinett,Auslese,Vin Gris,Vin de Paille=straw wine,Vin Doux Naturel,Muscat de Beaumes-de-Venise,Barsac,Txakoli=txakolina,Commandaria,Vernaccia,Brachetto,Cerasuolo,Clairet,Claret,Malmsey,Bual=boal,Sercial,Monbazillac,Rancio,Amber Wine=qvevri wine,Chiaretto,Macon,Sparkling Shiraz,Sparkling Red,Constantia=vin de constance,Rutherglen Muscat,Cream Sherry,Tavel,Moscatel,Colheita',
'Schilcher,Tokaji Eszencia=eszencia,Federweisser=sturm,Schillerwein,Gemischter Satz,Falernian,Blue Wine,Pineau des Charentes,Macvin=macvin du jura,Sciacchetra,Picolit,Strohwein,Rosso Conero,Vino de Tea,En Rama,Lacryma Christi,Bugey Cerdon,Hippocras'],
];

// ---- Second batch, dealt from menu 3 on. Add later batches the same way (see DECKS in index.html),
// so menus people have already played never change. In FROM_COCKTAILS tags, "1" means a one-word name and "^AE" a name starting with A or E.
const FROM_COCKTAILS_2 = [
 ['letter-c','Name a cocktail that starts with C','^C'],
 ['letter-g','Name a cocktail that starts with G','^G'],
 ['letter-r','Name a cocktail that starts with R','^R'],
 ['letter-t','Name a cocktail that starts with T','^T'],
 ['vowel','Name a cocktail that starts with a vowel','^AEIOU'],
 ['one-word','Name a cocktail with a one-word name','1'],
];
const BY_HAND_2 = [
['sweetener','Name something used to sweeten a cocktail',
'Simple Syrup=sugar syrup=syrup,Sugar=white sugar=sugar cube,Honey=honey syrup,Agave=agave syrup=agave nectar,Grenadine',
'Maple Syrup=maple,Triple Sec=cointreau=orange liqueur,Brown Sugar=brown sugar syrup,Fruit Juice=juice=orange juice=pineapple juice,Soda=coke=sprite=lemonade',
'Demerara=demerara syrup=demerara sugar,Vanilla Syrup=vanilla,Orgeat=almond syrup,Raspberry Syrup=raspberry,Stevia,Cream of Coconut=coconut cream=coco lopez,Ginger Syrup=ginger,Cinnamon Syrup=cinnamon,Strawberry Syrup=strawberry,Splenda=sucralose=artificial sweetener,Molasses,Lavender Syrup=lavender,Elderflower=st germain=elderflower syrup,Cane Sugar=cane syrup,Chocolate Syrup=chocolate,Caramel=caramel syrup',
'Falernum=velvet falernum,Passion Fruit Syrup=passion fruit=passion fruit puree,Lime Cordial=roses lime=cordial,Jam=marmalade=preserves,Rosemary Syrup=rosemary,Mint Syrup=mint,Maraschino=maraschino liqueur=luxardo,Turbinado=turbinado sugar=sugar in the raw,Peach Puree=peach syrup=peach,Pomegranate Syrup=pomegranate molasses,Honey Ginger Syrup,Condensed Milk=sweetened condensed milk,Corn Syrup,Hibiscus Syrup=hibiscus,Muscovado,Coconut Sugar,Monk Fruit,Rose Syrup=rose,Blackberry Syrup=blackberry,Sweet Vermouth,Amaretto,Apple Cider,Mango Puree=mango,Chartreuse,Curacao=blue curacao',
'Gomme Syrup=gum syrup=gomme,Oleo Saccharum=oleo,Pineapple Gum Syrup=pineapple gum,Dons Mix=don\'s mix,Honey Mix=dons honey mix,Piloncillo=panela,Erythritol,Tamarind Syrup=tamarind,Allspice Syrup=pimento dram,Lychee Syrup=lychee,Date Syrup=dates,Cassis=creme de cassis,Orange Marmalade,Pistachio Syrup=pistachio,Macadamia Nut Syrup=macadamia orgeat,Cardamom Syrup=cardamom,Earl Grey Syrup,Black Pepper Syrup,Benedictine,Pandan Syrup=pandan,Fig Syrup=fig,Xylitol',
'Capillaire=capillaire syrup,Kuromitsu=okinawan black sugar,Sorghum Syrup=sorghum,Jaggery,Sirop de Batterie,Fassionola,Allulose,Miel de Maguey,Raspberry Gomme,Cola Syrup'],
['venue','Name a kind of place where you can order a drink',
'Bar,Restaurant,Club=nightclub,Pub,Brewery','Hotel=hotel bar,Casino,Airport=airport bar,Lounge,Winery=vineyard,Sports Bar,Stadium=ballpark=arena',
'Dive Bar,Tavern,Speakeasy,Airplane=plane,Beach Bar=beach club,Cruise Ship=cruise=ship,Concert=concert venue,Rooftop Bar=rooftop,Beer Garden=biergarten,Wine Bar,Cocktail Bar,Karaoke Bar=karaoke,Bowling Alley,Strip Club,Golf Course=clubhouse,Pool Bar=swim up bar=pool,Theater=theatre,Wedding,Taproom=tap room,Cafe,Inn,Resort,Saloon,Festival=music festival,Movie Theater=cinema',
'Distillery,Tiki Bar,Gay Bar,Piano Bar,Jazz Club,Izakaya,Gastropub,Cantina,Bistro,Country Club,Train=bar car=dining car,Arcade Bar=barcade=arcade,Comedy Club,Cabaret,Social Club=members club=private club,Pool Hall,Brewpub,Honky Tonk,Ski Lodge=apres ski=ski bar,Beer Hall,Discotheque=disco,Minibar,Food Hall,Cigar Bar=cigar lounge,Irish Pub,Museum,Racetrack,Hookah Bar=hookah lounge,Biker Bar,Roadhouse,Cidery,Champagne Bar,Tapas Bar,Steakhouse,Boat=yacht,Ice Bar,Beer Tent',
'Tasting Room=cellar door,Taverna,Bodega,Brasserie,Alehouse,Whisky Bar=whiskey bar,Shebeen,Kissaten,Pojangmacha,Enoteca,Legion Hall=american legion=vfw=veterans hall,Working Men\'s Club,Pulqueria,Airport Lounge,Officers Mess=mess hall,Student Union,Listening Bar=vinyl bar,Hawker Centre,Juke Joint,Supper Club,Opera House,Axe Throwing Bar=axe throwing,Night Market,Ryokan,Botanical Bar,Snack Bar,Tabac,Off Track Betting',
'Heuriger=heurige=buschenschank,Tachinomi=standing bar,Micropub,Ruin Bar=ruin pub,Bacaro,Guinguette,Mescaleria=mezcaleria,Boteco,Bouchon,Estaminet,Pivnice,Osteria'],
['bar-snack','Name a bar snack',
'Peanuts=nuts=mixed nuts,Pretzels=pretzel=soft pretzel,Chips=crisps=potato chips,Wings=chicken wings=buffalo wings,Fries=french fries,Nachos','Popcorn,Mozzarella Sticks,Sliders=burger=burgers,Olives=olive,Onion Rings,Chicken Tenders=chicken fingers=chicken strips,Pizza',
'Jalapeno Poppers,Chips and Salsa=salsa,Chips and Guac=guacamole,Potato Skins=loaded potato skins,Pickles=fried pickles=pickle chips,Beef Jerky=jerky,Quesadilla,Hot Dog=corn dog,Spinach Dip=spinach artichoke dip,Chex Mix=snack mix=trail mix=bar mix,Calamari=fried calamari,Tater Tots=tots=loaded tots,Queso=cheese dip,Cheese Fries=loaded fries=chili cheese fries,Tacos=taco,Beer Cheese=beer cheese dip,Fish and Chips,Garlic Bread,Cheese Board=charcuterie=cheese plate=charcuterie board,Hummus,Popcorn Chicken=chicken nuggets=nuggets,Meatballs,Almonds,Cashews',
'Pork Scratchings=pork rinds=chicharrones=pork cracklings,Pickled Eggs=pickled egg,Scotch Egg=scotch eggs,Cheese Curds,Pistachios,Edamame,Deviled Eggs,Fried Mushrooms=mushrooms,Wasabi Peas,Egg Rolls=spring rolls,Bacon Wrapped Dates=dates,Sausage Roll=sausage rolls,Pigs in a Blanket,Poutine,Shrimp Cocktail=shrimp=popcorn shrimp,Oysters,Corn Nuts,Goldfish=goldfish crackers,Bruschetta,Fried Cheese,Slim Jim=slim jims,Empanadas,Cheese and Onion Crisps,Doritos,Cheetos,Bavarian Pretzel,Loaded Potato Wedges=potato wedges=wedges,Tapas=patatas bravas,Croquettes=croquetas,Dumplings=potstickers=gyoza,Prawn Crackers,Sweet Potato Fries,Flatbread,Chicken Satay=satay',
'Bombay Mix,Pickled Sausage=pickled sausages,Hush Puppies,Boiled Peanuts,Toasted Ravioli,Ploughman\'s=ploughmans lunch,Welsh Rarebit,Pork Pie=pork pies,Whitebait,Marcona Almonds,Boquerones=anchovies,Gilda=gildas,Fried Okra,Bacon Fries,Scampi Fries,Twiglets,Bitterballen,Kaki no Tane=rice crackers=senbei,Karaage,Yakitori,Obatzda,Cockles,Pickled Herring=herring,Blistered Shishitos=shishito peppers=shishitos=padron peppers,Fried Ravioli,Rocky Mountain Oysters,Lupini Beans=lupini,Taralli,Currywurst,Totchos,Pretzel Bites,Biltong,Papadums=poppadoms,Crostini,Roasted Chickpeas=chickpeas',
'Pickled Pigs Feet=pigs feet=pickled pigs\' feet,Dried Squid=squid jerky,Turkey Gizzards=pickled gizzards=gizzards,Tremoços=tremocos,Utopenci,Nakladany Hermelin=nakladany hermelin,Kibbeling,Jellied Eels=eels,Zakuski,Cicchetti,Limburger Sandwich,Chapulines=grasshoppers,Salted Limpets=limpets'],
['celeb-booze','Name a celebrity who has their own alcohol brand',
'Ryan Reynolds,George Clooney=clooney,Dwayne Johnson=the rock=dwayne the rock johnson,Kendall Jenner=kendall,Snoop Dogg=snoop','Jay-Z=jay z,Diddy=sean combs=p diddy=puff daddy,Conor McGregor=mcgregor,Matthew McConaughey=mcconaughey,Post Malone,Kylie Jenner=kylie,Brad Pitt',
'Nick Jonas,Bruno Mars,Kevin Hart,Beyonce,Sammy Hagar,David Beckham=beckham,Drake,Cameron Diaz,Blake Lively,Travis Scott,Bob Dylan,Channing Tatum,LeBron James=lebron,Bryan Cranston,Aaron Paul,Kate Hudson,Jennifer Lopez=j lo=jlo,Francis Ford Coppola=coppola,Sarah Jessica Parker=sjp,Nick Cannon,Rita Ora,Guy Fieri,Martha Stewart,Michael Jordan,Pharrell=pharrell williams,50 Cent=fifty cent,Cardi B,Eva Longoria,Elon Musk,Donald Trump=trump,Pitbull,John Legend,Snooki',
'Dan Aykroyd,Justin Timberlake,Mark Wahlberg,Gordon Ramsay,Kylie Minogue,Jon Bon Jovi=bon jovi,Sting,Drew Barrymore,Danny DeVito,Bethenny Frankel,Kenny Chesney,Toby Keith,Lisa Vanderpump,Rande Gerber,Emma Watson,Margot Robbie,Idris Elba,Gary Barlow,Graham Norton,Ian Somerhalder,Paul Wesley,Mary J. Blige=mary j blige,E-40=e40,Lil Jon,Ludacris,Nicki Minaj,Metallica,Motorhead=lemmy,Iron Maiden,AC/DC=acdc,Dave Matthews,Zac Brown,Eric Church,Blake Shelton,Miranda Lambert,Peyton Manning,John Elway,Dwyane Wade,Charles Woodson,Wayne Gretzky=gretzky,Greg Norman,Ernie Els,Jack Nicklaus,Jeremy Clarkson=clarkson,Sam Heughan,Ed Sheeran,Jason Momoa,Shay Mitchell,Vanessa Hudgens,Jamie Foxx,Scottie Pippen,Dr. Dre=dr dre,Lionel Messi=messi,Marilyn Manson',
'Santana=carlos santana,Tony Parker,Yao Ming,Andres Iniesta=iniesta,Andrea Pirlo=pirlo,James May,Ian Botham,Shane Warne,Sam Neill,Antonio Banderas,Gerard Depardieu=depardieu,John Malkovich,Kyle MacLachlan,Maynard James Keenan=maynard,Les Claypool,Fergie,Boz Scaggs,Mick Fleetwood,Olivia Newton-John,Cliff Richard,Ron White,Terry Bradshaw,Jeff Gordon,Mario Andretti,Jenson Button,Lewis Hamilton,Slipknot,Nick Offerman,Neil Patrick Harris,Ciara,Travis Kelce,Darius Rucker,Michael Buble=michael buble,Michael Strahan,Guy Ritchie,Jon Taffer',
'Vera Wang,Raymond Burr,Fess Parker,Joe Montana,Tom Seaver,Peggy Fleming,Bill Murray,Hanson'],
['drink-measure','Name a word for an amount or container of alcohol',
'Shot,Pint,Glass,Bottle,Can,Keg','Pitcher=jug,Six Pack=6 pack,Case,Fifth,Handle,Double,Barrel,Ounce',
'Half Pint=half,Magnum,Liter=litre,Gallon,Flask,Cup,Mug,Tall Boy=tallboy,Growler,Dram,Finger=fingers,Splash,Stein,Box=box of wine,Twelve Pack=12 pack=30 rack=thirty rack=rack,Jigger,Forty=40=40 oz,Single,Nip=mini=airplane bottle=shooter=miniature,Cask,Carafe,Flight,Round,Dash,Yard,Quart,Milliliter=ml,Tap=draft=draught,Barspoon,Teaspoon,Tablespoon,Drop,Bucket,Tower=beer tower',
'Hogshead,Jeroboam,Schooner,Split,Decanter,Snifter,Tumbler,Pony,Measure,Slug,Swig,Tot,Tankard,Goblet,Crate,Nightcap,Pinch,Sixth Barrel=sixtel,Half Barrel,Pony Keg=quarter barrel,Unit=standard drink,Demi=half bottle,Gill,Peck,Sip,Gulp,Firkin,Cocktail Glass,Mickey,Twenty-Sixer=two six,Twofer=two four,Stubby,Longneck,Crowler,Vat,Butt,Tun,Kilderkin,Puncheon,Thimble,Snort,Belt,Chaser,Bumper,Minikeg,Centiliter=cl',
'Methuselah,Nebuchadnezzar,Salmanazar,Balthazar,Rehoboam,Piccolo,Pottle,Rundlet,Tierce,Pin,Polypin,Demijohn,Carboy,Middy,Pot,Marie-Jeanne,Slab,Bomber,Corny Keg=cornelius keg,Quarter Cask,Barrique,Amphora,Texas Fifth,Texas Mickey,Noggin,Nipperkin,Skinful,Wee Dram=wee nip,Chopine,Seidel,Pichet,Skin=wineskin',
'Melchizedek,Solomon,Melchior,Primat=goliath,Sovereign,Clavelin,Jennie,Fillette,Anker,Balthus,Mutchkin,Puttony=puttonyos,Go=gō,Feuillette,Tregnum,Gyle,Schoppen,Maß=mass=mas'],
['alcohol-job','Name a job that involves alcohol',
'Bartender=barman=barmaid,Brewer=beer maker,Waiter=waitress=server,Winemaker=vintner','Sommelier,Distiller,Bouncer=doorman,Barback,Liquor Store Clerk=liquor store owner=liquor store worker,Mixologist',
'Bar Owner=pub owner,Beer Taster=taster,Wine Taster,Master Distiller,Nightclub Promoter=promoter=club promoter,DJ,Flight Attendant=stewardess=air hostess,Cocktail Waitress,Bottle Girl=bottle service girl,Vineyard Worker=grape picker=grape harvester,Bartending Instructor,Delivery Driver=truck driver=beer delivery driver,Liquor Rep=sales rep=brand ambassador,Caterer,Publican=landlord=innkeeper,Host=hostess,Security Guard,Bar Cleaner=dishwasher,Police Officer=cop,Musician',
'Cooper=barrel maker,Cicerone,Winery Owner=vineyard owner,Master Blender=blender,Wine Critic=wine writer=wine journalist,Importer=wine importer,Hop Farmer,Farmer=grape grower=grower=barley farmer,Butler,Chef,Beverage Director,Food and Beverage Manager,Bootlegger=rum runner,Moonshiner,Tavern Keeper=barkeep=barkeeper,Bottler=bottling line worker,Label Designer,Bar Consultant,Event Planner,Barista,Casino Worker=casino host,Glassblower,Restaurant Manager=restaurateur,Customs Officer,Beertender=taproom manager,Maitre D=maitre d hotel,Cellar Worker=cellarman=cellarhand,Tour Guide=distillery tour guide,Addiction Counselor=rehab counselor,Bar Inspector=health inspector,Social Media Manager=influencer,Wine Educator',
'Oenologist=enologist,Viticulturist=viticulturalist,Maltster,Malt Master,Cellar Master=chef de cave,Negociant=wine merchant,Jimador,Brewery Owner,Brewing Scientist=fermentation scientist,Draught Technician=beer line cleaner=draft technician,Quality Control Tester=quality control,Zymologist,Excise Officer=revenuer=exciseman,Stillman=still operator,Mashman,Liquor Lawyer=alcohol lawyer=beverage lawyer,Nose=master nose,Vineyard Manager,Auctioneer=wine auctioneer,Agronomist,Hop Merchant,Brewmaster Monk=monk=trappist monk,Head Brewer,Flair Bartender,Wine Steward,Sabreur,Cork Harvester=cork cutter,Beer Historian',
'Remueur=riddler=bottle riddler,Coppersmith=still maker,Toji=sake brewer=kurabito,Ale Conner=ale taster,Drayman=dray driver,Cupbearer,Tapster,Potboy=pot boy,Gauger,Mezcalero=maestro mezcalero,Tequilero=maestro tequilero,Brewster=alewife'],
['drinking-screen','Name a movie or show about drinking, bars, or with a drink in the title',
'The Hangover=hangover,Cheers,Beerfest,Cocktail,It\'s Always Sunny in Philadelphia=its always sunny=always sunny,Superbad','Coyote Ugly,Sideways,How I Met Your Mother=himym,Project X,Bar Rescue,Drunk History,Another Round,Old School',
'Animal House,The World\'s End=worlds end,Leaving Las Vegas,Peaky Blinders,Bad Moms,Moonshiners,Wine Country,A Star Is Born,Mad Men,Shameless,Strange Brew,21 & Over=21 and over,Smokey and the Bandit,The Simpsons=simpsons,American Pie,Road House=roadhouse,Bad Santa,Arthur,Blue Mountain State,The Lost Weekend,Boardwalk Empire,Dazed and Confused,Casablanca,Lawless,Jersey Shore,Vanderpump Rules,Drink Champs,The Big Lebowski,Barfly,Van Wilder',
'Days of Wine and Roses,Flight,Shaun of the Dead,Emily in Paris,Drinking Buddies,Bottle Shock,Somm,A Good Year,The Girl on the Train,Withnail and I=withnail & i,Trees Lounge,Crazy Heart,When a Man Loves a Woman,28 Days,Smashed,The Ranch,Drink Masters,Brew Masters,The Tender Bar,Tequila Sunrise,Whisky Galore,Whiskey Tango Foxtrot,Under the Volcano,Black Books,The Roaring Twenties,The Untouchables,Cat Ballou,Everything Must Go,Uncorked,Factotum,The Spectacular Now,Father Ted,Booze Traveler,Three Sheets,Loudermilk,Bojack Horseman,Last Call,Beer League,The Iceman Cometh,Still Game,Grabbers,Single Drunk Female,Fleabag,Whisky,The House Bunny,Party Down',
'The Angels\' Share=angels share,Red Obsession,Sour Grapes,The Philadelphia Story,The Thin Man,Ice Cold in Alex,Merry Christmas Mr. Lawrence,Rio Bravo,The Verdict,My Name Is Joe,Clean and Sober,Rachel Getting Married,Drops of God,Brewmaster,Beer Wars,Blood into Wine,Barolo Boys,The Birth of Sake,Kampai! For the Love of Sake=kampai for the love of sake,Neat,Agave Is Life,Bacchanalia,Rum Diary=the rum diary,Drunken Angel,Drunken Master,Wake in Fright,Bartender,Phoenix Nights,Two Pints of Lager and a Packet of Crisps=two pints of lager,Early Doors,Mondovino,A Heavenly Vintage,This Earth Is Mine,The Secret of Santa Vittoria=secret of santa vittoria,Tampopo,The Vintner\'s Luck,Hey Bartender,Dinner for One,The Fatal Glass of Beer=fatal glass of beer,Ten Nights in a Barroom=ten nights in a bar room,Autumn Tale',
'The Legend of the Holy Drinker=legend of the holy drinker,Un Singe en Hiver=a monkey in winter'],
['nyc-bar','Name a bar in New York City',
'McSorley\'s=mcsorleys old ale house,PDT=please dont tell,Death & Co=death and company,Attaboy,The Dead Rabbit=dead rabbit',
'Employees Only,Coyote Ugly,Bemelmans=bemelmans bar,Stonewall Inn=stonewall,Marie\'s Crisis,230 Fifth',
'Double Chicken Please,Katana Kitten,Overstory,Dante=caffe dante,Superbueno,The Campbell=campbell apartment=the campbell apartment,The Spotted Pig,White Horse Tavern=white horse,Rudy\'s=rudys bar and grill,Angel\'s Share,Milk & Honey=milk and honey,Pete\'s Tavern,Union Pool,The Box,Le Bain,House of Yes,Fraunces Tavern,Dutch Kills,Maison Premiere,Westlight,King Cole Bar,Apotheke,Please and Thank You,Amor y Amargo,Fresh Kills=fresh kills bar,Welcome to the Johnsons,Barcade,The Rum House=rum house,Beauty Bar',
'Pegu Club,Little Branch,Raines Law Room,Jimmy\'s Corner,Julius\'=julius,169 Bar,The Long Island Bar=long island bar,Bar Goto,Mace,Clover Club,Leyenda,Sunny\'s=sunnys bar,Old Town Bar=old town,Ear Inn=the ear inn,Minetta Tavern,Sunken Harbor Club,Schmuck,Martiny\'s,Sip & Guzzle,The Library,Turkey\'s Nest=turkeys nest tavern,The Back Room=back room,Arlene\'s Grocery,Pianos,Mr. Purple=mr purple,The Standard Biergarten=standard biergarten,Radegast=radegast hall,Bohemian Hall=bohemian hall and beer garden,Tom & Jerry\'s=tom and jerrys,Sophie\'s,Lucy\'s,Holiday Cocktail Lounge,The Roxy Bar=roxy bar,The Flower Shop,Ray\'s=rays bar,Josie Woods Pub=josie woods,The Smith,The Up & Up=up and up,Sake Bar Decibel=decibel,Dear Irving,Thief=the thief,Nublu,Henrietta Hudson,Cubbyhole,The Eagle,Gold Bar,Paul\'s Baby Grand=pauls baby grand,The Jane=the jane hotel,The Nines,Bar Snack,Seed Library,Rockwood Music Hall',
'International Bar,Milano\'s=milanos bar,Double Down Saloon,7B Horseshoe Bar=vazacs=7b=horseshoe bar,The Alibi=alibi,Brooklyn Ice House,Tip-Top Bar & Grill=tip top,Johnny\'s Bar,Aunt Ginny\'s,The Punch Bowl,Canal Bar,Ryan\'s Daughter,The Gate,Skylark=skylark bar,Botanica=botanica bar,Montero\'s=montero bar and grill=montero,Undercurrent,Golden Ratio,Oddball,Bar Kabawa,Tigre,The Portrait Bar=portrait bar,Sugar Monk,Bar Chimera,Bar Blondeau,Kinda Nice,Folk,Saint Tuesday,The Ten Bells=ten bells,Athena Keke\'s,Nothing Really Matters,The Bronx Beer Hall=bronx beer hall,Talea=talea beer co,Fish Market,The Bar Room at the Beekman=the beekman=beekman bar,Shania\'s Max Bet,Kabin,Sunn\'s,Subway Inn,Blue & Gold=blue and gold tavern,Spring Lounge=the spring lounge,Mona\'s,Manitoba\'s,Mars Bar,Max Fish,The Four-Faced Liar=four faced liar,Kettle of Fish,Fanelli=fanelli cafe,Corner Bistro,Middle Branch,Mother\'s Ruin,Existing Conditions,Booker & Dax=booker and dax,Weather Up,The Richardson,Hotel Delmano,Achilles Heel,Grand Army,Donna,Brandy Library,Blind Tiger,Rattle N Hum=rattle and hum,Peculier Pub,Swift,Lobby Bar,Cienfuegos,Mayahuel,Silver Lining,Tooker Alley',
'Hinsch\'s,Neir\'s Tavern=neirs,Teddy\'s=teddys bar and grill,Lucky 13 Saloon,Hank\'s Saloon,Farrell\'s=farrells bar and grill,O\'Connor\'s,Jackie\'s 5th Amendment,Smith\'s Bar,Holland Bar,Bill\'s Gay Nineties,Chumley\'s,Flatiron Lounge,Lenox Lounge,Siberia,Pfaff\'s,CBGB,Kelly\'s Tavern,Irish Haven,Keens=keens steakhouse,The Hi-Life'],
['boston-bar','Name a bar in or around Boston',
'Cheers=bull and finch=bull and finch pub=cheers beacon hill,Drink,Bell in Hand=bell in hand tavern,Lansdowne Pub=the lansdowne,Beer Works=boston beer works,Cask \'n Flagon=cask and flagon=the cask n flagon','Yvonne\'s=yvonnes,The Black Rose=black rose,Warren Tavern=the warren tavern,Union Oyster House,Trillium=trillium brewing,Coogan\'s,Green Dragon=green dragon tavern=the green dragon',
'Hong Kong=the hong kong,The Tam=tam,Carrie Nation=carrie nation cocktail club,The Harp,Lucky\'s=luckys lounge,Tavern in the Square,Lookout Rooftop=lookout rooftop bar=lookout,The Point,Scholars,Harpoon=harpoon brewery=harpoon beer hall,Night Shift=night shift brewing,The Burren=burren,JJ Foley\'s=foleys=jj foleys cafe,Beehive=the beehive,jm Curley=jm curley=curleys,Sullivan\'s Tap,Hurricane O\'Reilly\'s=hurricanes at the garden=hurricanes,The Banshee,Lolita,Loretta\'s Last Call=lorettas,Delux Cafe=delux,Beacon Hill Pub,Top of the Hub,Legal Harborside,Mr. Dooley\'s=mr dooleys,Shore Leave,Equal Measure,Eastern Standard,Lincoln Tavern=lincoln,Hennessy\'s,Beantown Pub,Wild Rover,Kings',
'backbar,The Hawthorne=hawthorne,Wusong Road,Blossom Bar,The Baldwin Bar=baldwin bar,Hecate,Offsuit,Wally\'s=wallys cafe,Brick & Mortar=brick and mortar,OAK Long Bar=oak long bar and kitchen=oak bar,The Last Hurrah=last hurrah,Model Cafe=the model,Silhouette Lounge=the silhouette,Sligo Pub=sligo,Phoenix Landing=the phoenix landing,Middlesex=middlesex lounge,The Middle East=middle east,Lizard Lounge,Cantab Lounge=the cantab,Charlie\'s Kitchen,Bukowski\'s=bukowski tavern=bukowskis tavern,Sissy K\'s,Durty Nelly\'s=durty nellys,Biddy Early\'s=biddys,Clery\'s,Wig Shop=the wig shop,Trina\'s Starlite Lounge=trinas,Estella,No. 9 Park,Island Creek Oyster Bar,Grendel\'s Den=grendels,Shay\'s,Publick House=the publick house,Sunset Grill=sunset grill and tap,Lord Hobo,Scorpion Bar,Club Cafe,Jacques=jacques cabaret,Murphy\'s Law,L Street Tavern=l street,The Playwright,Stats,Tia\'s,Bijou,Roxy\'s=roxys arcade,State Park,Contessa,ManRay=manray club,Bostonia Public House=bostonia,Emmet\'s=emmets,Solas,The Pour House=pour house,Crossroads,Whiskey\'s,Lir,McGreevy\'s,Dillon\'s,Toad,Sinclair=the sinclair,Aeronaut=aeronaut brewing',
'Farmacia,89 Charles,Extra Dirty,haley.henry=haley henry,Temple Records,Marcelino\'s,Brendan Behan=brendan behan pub=the behan,Next Door,Mahaniyom,Longfellow Bar=the longfellow bar,Parla,Earnest Drinks,Shannon Tavern,Irish Village,Eddie C\'s,Toms English Cottage=toms english,Paddy\'s Lunch=paddys,Corner Pub,Croke Park=whiteys=croke park whiteys,The Alley Bar=alley bar,Boston Sail Loft=sail loft,Caveau,Mariel=mariel underground,Roxane\'s=roxannes,West End Johnnies=west end johnnys,White Bull=white bull tavern,Cityside=cityside tavern,Hopewell,O\'Brien\'s=obriens pub,City Bar,Anchovies,Burro Bar,Cathedral Station,Darryl\'s=darryls corner bar,Trophy Room,Sally O\'Brien\'s=sally obriens,Highland Kitchen,The Jungle,Parlor Sports,Caffe Paradiso,Dbar,The Haven,Midway Cafe=the midway,Shojo,Amrheins,The Gallows=gallows,Highball Lounge,Alden & Harlow=alden and harlow,Straight Law,Tavern Road,West Bridge,The Druid=druid,The Plough and Stars=plough and stars,The Field,Bully Boy=bully boy distillers,GrandTen=grandten distilling,The Independent,Saloon,Casa B,Spoke=spoke wine bar,Dorchester Brewing,Notch,Lamplighter,Winter Hill=winter hill brewing,Cambridge Common,Doyle\'s=doyles cafe,The Eagle,Goodbar',
'Slade\'s=slades bar and grill,Galway House,Drinkwater\'s Tavern,The Quiet Few=quiet few,Eugene O\'Neill\'s,The Littlest Bar=littlest bar,The Rathskeller=the rat,Triple D\'s,Whitney\'s,Jeanie Johnston=the jeanie johnston,Sonny Noto\'s,Lower Mills Tavern,Eire Pub=the eire pub,Peggy O\'Neil\'s,Matt Murphy\'s,Harry\'s,Twelve Bens=the twelve bens'],
['no-menu-bar','Name a no-menu or bartender’s-choice cocktail bar, anywhere in the world',
'Attaboy=attaboy nyc,Drink=drink boston=drink fort point','Milk & Honey=milk and honey,Fresh Kills=fresh kills bar,Little Branch',
'Dutch Kills,Angel Face,Attaboy Nashville=attaboy east nashville',
'Bryant\'s=bryants cocktail lounge,Bar High Five=high five,Bar Benfiddich=benfiddich=ben fiddich,Middle Branch,The Everleigh=everleigh',
'Needle & Thread=needle and thread,Bar Stories,Caretaker,Ounce=ounce taipei,Bitters & Love=bitters and love,J. Boroski=j boroski=joseph boroski,Boadas=boadas cocktail bar',
'Bisou=bisou paris,Booze Bar=booze bar berlin,Tandem=tandem cocktail bar,Negroni=negroni cocktail bar,D.Bespoke=d bespoke'],
['bubbly-occasion','Name an occasion where people pop champagne',
'New Year\'s Eve=new years=nye,Wedding,Birthday,Graduation,Anniversary','Engagement=proposal,Promotion=new job,Winning a Championship=winning a game=championship=super bowl,Baby Shower=birth=new baby=having a baby,Brunch,Christmas,Bachelorette Party=bachelorette=hen party=bachelor party',
'Retirement,Valentine\'s Day,Housewarming=new house=buying a house,Formula 1=f1 podium=winning a race=grand prix=podium,Bridal Shower,Date Night=date,Winning the Lottery=lottery,Thanksgiving,Party=nightclub=club,Yacht Party=yacht,Easter,Divorce,Honeymoon,Business Deal=closing a deal=deal,Reunion=family reunion,Award Show=oscars=winning an award,Girls Night=girls night out,World Series,Mother\'s Day,Locker Room Celebration,Fourth of July=4th of july,Gala',
'Ship Launch=launching a ship=christening a ship=ship christening,Grand Opening=opening night=opening,Bar Mitzvah=bat mitzvah,Christening=baptism,Quinceanera,IPO=going public,Product Launch=launch party,Passing an Exam=passing the bar=exam results=finals,Kentucky Derby=derby,Sweet 16=21st birthday=turning 21,Cast Party=wrap party,Art Opening=gallery opening=art show,Election Win=winning an election=election night,Fashion Show=fashion week,Prom,Gender Reveal,Rehearsal Dinner,Going Away Party=farewell party,Book Launch=book release,First Class Flight=first class,Wimbledon=tennis,Polo Match=polo,Opera,Paying Off Debt=paying off student loans=paying off mortgage,Mardi Gras,Bastille Day,Jubilee=coronation,Hot Air Balloon Ride=hot air balloon,Citizenship=becoming a citizen',
'Royal Ascot=ascot=horse racing,Tour de France=cycling,Le Mans,Company Milestone,World Cup,Masters=golf tournament,Chinese New Year=lunar new year,Quitting a Job=quitting,Groundbreaking,Olympic Win=olympics,Record Deal=signing a contract=album release,Cancer Free=ringing the bell,End of a War=v e day=ve day,Finishing a Marathon=marathon,Thesis Defense=phd=defending a thesis,Vow Renewal,Space Launch=rocket launch=splashdown,Tax Refund,Regatta=boat race=americas cup,Glyndebourne,Bridge Opening,Burning Man,Topping Out',
'Beaujolais Day,May Ball,Repeal Day,Saint Vincent=saint vincents day,Cresting the Line=crossing the equator,Varnishing Day=vernissage,The Millennium=y2k,Sabrage=sabering'],
['german-beer','Name a German beer or brewery',
'Beck\'s=becks,Paulaner,Hofbrau=hofbrauhaus,Lowenbrau=loewenbrau','Warsteiner,Spaten,Erdinger,St. Pauli Girl=st pauli girl,Bitburger,Weihenstephaner=weihenstephan',
'Franziskaner,Augustiner,Krombacher,Hacker-Pschorr=hacker pschorr,Radeberger,Ayinger,Veltins,Schofferhofer=schoefferhofer,Holsten',
'Konig Ludwig=koenig ludwig,Kostritzer=koestritzer,Schneider Weisse=schneider,Berliner Kindl=kindl,Berliner Pilsner,Jever,Flensburger,Rothaus=tannenzapfle,Tegernseer,Gaffel=gaffel kolsch,Fruh=fruh kolsch,Reissdorf=reissdorf kolsch,Astra,Dinkelacker,Oettinger,Konig Pilsener=konig,Hasseroder,Sternburg=sterni,Schultheiss,Einbecker,Andechs=kloster andechs=andechser,DAB=dortmunder actien,Clausthaler,Maisel\'s=maisels weisse=maisel',
'Schlenkerla=aecht schlenkerla,Uerige=zum uerige,Fuchschen,Schumacher,Diebels,Frankenheim,Schlosser,Sion,Dom Kolsch=dom,Paffgen,Eichbaum,Stuttgarter Hofbrau,Schwaben Brau,Lubzer,Rostocker,Wernesgruner,Freiberger,Mahrs=mahrs brau,Bayreuther,Kulmbacher,Tucher,Zoigl,Chiemseer,Hacklberg,Alpirsbacher,Furstenberg,Licher,Binding,Henninger,Haake-Beck=haake beck,Ratsherrn,Unertl,Gutmann,Flotzinger,Celebrator,Ettaler=ettal,Salvator,Optimator,Dortmunder Union,Brinkhoff\'s,Kitzmann,Weltenburger=weltenburg',
'Spezial=brauerei spezial,Neuzeller=neuzeller kloster,Bayerischer Bahnhof,Ritterguts=ritterguts gose,Dollnitzer=dollnitzer gose,Schonram=schonramer,Keesmann,EKU=eku 28=eku,Buddelship,Vormann,Bolten'],
['belgian-beer','Name a Belgian beer or brewery',
'Stella Artois=stella,Hoegaarden,Leffe','Chimay,Duvel,Delirium Tremens=delirium,La Chouffe=chouffe',
'Orval,Westmalle,Rochefort=trappistes rochefort,Westvleteren=westvleteren 12,Kwak=pauwel kwak,Lindemans,St. Bernardus=saint bernardus,Jupiler,Tripel Karmeliet=karmeliet,Kasteel,Maredsous',
'Affligem,Grimbergen,Gulden Draak,Saison Dupont=dupont,Cantillon,Rodenbach,Vedett,Boon,Maes,De Koninck,Palm,Timmermans,Achel,Tripel de Garre,Straffe Hendrik,Brugse Zot,St. Feuillien=saint feuillien,Troubadour,Piraat,Petrus,Duchesse de Bourgogne=duchesse,Mort Subite,Liefmans,Belle-Vue=belle vue,Blanche de Bruxelles,Huyghe,Bosteels,Moortgat,Floris',
'3 Fonteinen=drie fonteinen,Tilquin,De Struise=struise=pannepot,Gouden Carolus=het anker,Oud Beersel,Girardin,De Cam,Hanssens,Brasserie de la Senne=de la senne=zinne bir=taras boulba,Verhaeghe,De Ranke=xx bitter,Fantome,Corsendonk,Augustijn,Omer,Urthel,Satan,Bush=scaldis,Lucifer,Barbar,Caulier,Cuvee des Trolls,St. Louis=saint louis,Steenbrugge,Dikke Mathile,Ename,Tongerlo,Primus,Cristal,Val-Dieu=val dieu,Bavik,Halve Maan=de halve maan,Pecheresse,Lupulus,Arend,Watou,De Dolle=oerbier,Cornet,Bacchus,Vieux Temps',
'Black Albert,Stille Nacht,Bersalis,Bieken,Paix Dieu,Hommelbier=poperings hommelbier,Vapeur=brasserie a vapeur,Rulles=la rulles,Jandrain,Saison de Pipaix,Dulle Teve,Tsjeeses,Lam Gods,Guldenberg,Witkap,Slaapmutske'],
['bourbon','Name a bourbon',
'Jim Beam,Maker\'s Mark=makers,Bulleit,Woodford Reserve=woodford,Buffalo Trace','Wild Turkey,Knob Creek,Four Roses,Evan Williams,Basil Hayden,Pappy Van Winkle=pappy=van winkle',
'Angel\'s Envy,Blanton\'s,Eagle Rare,Elijah Craig,Old Forester,Larceny,Weller=wl weller,Old Crow,Heaven Hill,1792=1792 small batch,Michter\'s,Booker\'s,Baker\'s,Russell\'s Reserve,Old Grand-Dad=old granddad=old grand dad,Longbranch,Jefferson\'s=jeffersons ocean,Kirkland,High West',
'Colonel E.H. Taylor=eh taylor=e h taylor=colonel taylor,George T. Stagg=stagg=stagg jr=george t stagg,Very Old Barton,Early Times,Ancient Age,Ezra Brooks,Rebel=rebel yell,Benchmark,Henry McKenna,Widow Jane,Redemption,Garrison Brothers,Breckenridge,Uncle Nearest,Penelope,Smoke Wagon,Rabbit Hole,Bardstown=bardstown bourbon,Hudson=hudson baby bourbon,Koval,Kentucky Tavern,Old Fitzgerald=old fitz,Parker\'s Heritage,Legent,Little Book,Ten High,Old Charter,Rock Hill Farms,Elmer T. Lee=elmer t lee,Barrell=barrell bourbon,Tincup,Clyde May\'s,Fighting Cock,Belle Meade,Noah\'s Mill,Rowan\'s Creek,Willett=willett pot still,Brother\'s Bond,Horse Soldier,Yellowstone,Blade and Bow,I.W. Harper=iw harper,Hirsch,Frey Ranch',
'New Riff,Wilderness Trail,Peerless=kentucky peerless,Johnny Drum,Pure Kentucky,Old Bardstown,Calumet=calumet farm,Balcones,Still Austin,Milam and Greene=milam & greene,FEW,Joseph Magnus,Remus=george remus,Old Scout=smooth ambler,Wyoming Whiskey,Kings County,Breuckelen,Corner Creek,Cooper\'s Craft,Old Ezra,JTS Brown=j t s brown,T.W. Samuels=tw samuels,J.W. Dant=jw dant,Cabin Still,Old Taylor,Hancock\'s=hancocks presidents reserve,Medley=medley brothers,Wathen\'s,Kentucky Owl,Kentucky Gentleman,Kentucky Vintage,Boone County,Heaven\'s Door,Nashville Barrel,Chicken Cock,Jeptha Creed,Bib & Tucker=bib and tucker,Three Chord,Luxco=lux row,David Nicholson,Blood Oath,Daviess County',
'A.H. Hirsch=ah hirsch,Stitzel-Weller=stitzel weller,Very Very Old Fitzgerald=vvof,LeNell\'s Red Hook,Double Eagle Very Rare,King of Kentucky'],
['scotch','Name a Scotch whisky or distillery',
'Johnnie Walker=johnny walker,Macallan,Glenlivet,Glenfiddich','Lagavulin,Laphroaig,Dewar\'s,Chivas Regal=chivas,Balvenie,Famous Grouse',
'Ardbeg,Talisker,Oban,Glenmorangie,Highland Park,Dalmore,Bowmore,J&B=j and b,Cutty Sark,Monkey Shoulder,Bruichladdich,Aberlour,Bell\'s,Ballantine\'s,Teacher\'s,Grant\'s',
'Caol Ila,Springbank,Glendronach,Dalwhinnie,Jura=isle of jura,Bunnahabhain,Auchentoshan,Cragganmore,Arran,Kilchoman,Cardhu,Glen Grant,Glenfarclas,Whyte and Mackay,Buchanan\'s,Old Parr,White Horse,Black & White=black and white,Haig=haig club,Glenkinchie,Tomatin,Glengoyne,Scapa,Tobermory,Ledaig,Benriach,Old Pulteney=pulteney,Compass Box,Royal Salute,Singleton,Clynelish,Glen Moray,Knockando,Big Peat,Naked Grouse=naked malt,Vat 69,Clan MacGregor,Smokehead,Aultmore,Port Charlotte,Tamdhu,Tomintoul',
'Mortlach,Craigellachie,Edradour,Balblair,Deanston,Glen Scotia,Glenrothes=the glenrothes,Linkwood,Glen Garioch,Ben Nevis,Tullibardine,Benromach,Loch Lomond,Ardmore,Fettercairn,Longmorn,Strathisla,Glenallachie,Glenglassaugh,Glencadam,Glen Ord,Royal Brackla,Royal Lochnagar,Blair Athol,Aberfeldy,Ardnamurchan,Raasay=isle of raasay,Torabhaig,Lochranza,Kilkerran=glengyle,Glen Elgin,Benrinnes,Dailuaine,Inchgower,Teaninich,Speyburn,Tormore,Octomore,Glenburgie,Miltonduff,Knockdhu=ancnoc,Mannochmore,Pittyvaich,Cu Bocan,Bladnoch,Wolfburn,Lindores=lindores abbey,Kingsbarns,Daftmill,Ailsa Bay,Longrow,Hazelburn,Girvan,Invergordon,Lismore,William Lawson\'s,Black Bottle,Douglas Laing',
'Port Ellen,Brora,Rosebank,St. Magdalene=st magdalene=linlithgow,Lochside,Glenury Royal,Millburn,Glenugie,Dallas Dhu,Littlemill,Convalmore,Banff,Kinclaith,Ladyburn,Caperdonich,Imperial,Glen Mhor,Glen Albyn,Hillside,Coleburn,Allt-a-Bhainne=allt a bhainne,Auchroisk,Braeval,Strathmill,Glentauchers'],
['japanese-drink','Name a Japanese alcoholic drink or brand',
'Sake,Asahi,Sapporo,Kirin','Suntory,Yamazaki,Plum Wine=umeshu,Hibiki,Roku,Highball=whisky highball,Sake Bomb',
'Shochu,Toki,Hakushu,Nikka,Chu-Hi=chuhai=chu hi,Haku,Yebisu,Orion,Midori,Strong Zero=minus 196=-196,Echigo,Hitachino=hitachino nest,Coedo,Awamori,Nigori,Junmai,Daiginjo,Ginjo,Dassai,Gekkeikan,Ozeki,Horoyoi,Choya,Iwai,Mars=mars whisky',
'Yoichi,Miyagikyo,Kikori,Ki No Bi=kinobi,Kakubin=kaku,Takara=sho chiku bai=takara sake,Kubota,Hakkaisan,Junmai Daiginjo,Honjozo,Happoshu,Yuzushu=yuzu sake,Akashi,Chichibu,Fuji=fuji whisky,Kaiyo,Kurayoshi,Tenjaku,Premium Malts,Lemon Sour,Mizuwari,Hyoketsu,Iichiko,Sparkling Sake,Nikka Coffey=nikka coffey grain,Taketsuru,Ohishi,Namazake,Futsushu,Amazake,Kikusui,Denki Bran,Bamboo,Japanese Whisky=japanese whiskey,Hakutsuru,Koshu Wine=koshu,Yona Yona=yona yona ale,Baird,Sui,Chita',
'Karuizawa,Hanyu,Ichiro\'s Malt,Kura,Shinju,Born=born gold,Juyondai,Tokubetsu Junmai,Koshu Sake=koshu aged sake,Kimoto,Yamahai,Muroka,Genshu,Mugi Shochu=mugi,Imo Shochu=imo,Kome Shochu=kome,Soba Shochu=soba,Kokuto Shochu=kokuto,Aragoshi=aragoshi momo,Habushu=habu sake=snake sake,Hoppy,Minoh=minoh beer,Zuisen,Kuro Kirishima=kirishima,Kumejima no Kumesen=kumesen,Oolong Hai=oolongcha hai,Kirin Ichiban=ichiban shibori,Sudachi Chuhai,Tamanohikari,Tatenokawa,Aramasa,Masumi,Otokoyama,Wakatake,Suigei,Nabeshima,Dewazakura,Kamoshibito Kuhei,Cassis Oolong,Akkeshi,Ryukyu 1429,Etsu,Kozue,9148,Wa Bi Gin,Kijoshu',
'Doburoku,Toso,Shirozake,Hirezake=fugu fin sake=fugu sake,Kuchikamizake=kuchikami no sake,Kusu,Mirin,Tamagozake=egg sake,Homeishu=yomeishu,Mamushizake=mamushi sake'],
['gin-botanical','Name a botanical or flavor found in gin',
'Juniper=juniper berries=juniper berry,Lemon=lemon peel,Lime=lime peel,Cucumber,Citrus','Orange=orange peel,Coriander=coriander seed,Rose=rose petals,Lavender,Grapefruit=grapefruit peel,Pine,Mint',
'Angelica=angelica root,Cardamom,Cinnamon,Licorice=licorice root=liquorice,Elderflower,Ginger,Pepper=black pepper=peppercorn,Rosemary,Basil,Chamomile,Thyme,Star Anise=anise,Strawberry,Rhubarb,Hibiscus,Raspberry,Blackberry,Vanilla,Green Tea=tea',
'Orris Root=orris,Cassia=cassia bark,Almond=bitter almond,Grains of Paradise,Fennel=fennel seed,Nutmeg,Cubeb=cubeb berries=cubeb pepper,Lemongrass,Butterfly Pea Flower=butterfly pea,Saffron,Sage,Bay Leaf=bay,Yuzu,Honeysuckle,Jasmine,Bergamot,Pink Pepper=pink peppercorn,Sloe=sloe berries,Olive=olives,Honey,Violet,Hops,Allspice,Cumin,Clove=cloves,Caraway=caraway seed,Lychee,Apple,Pear,Cranberry,Elderberry,Blood Orange,Mandarin=tangerine,Baobab,Heather,Eucalyptus,Dill,Cilantro=coriander leaf,Turmeric,Kaffir Lime Leaf=lime leaf=makrut lime',
'Lemon Verbena=verbena,Gorse=gorse flower,Seaweed=sea kelp=kelp=dulse,Sansho=sansho pepper,Cherry Blossom=sakura,Gentian=gentian root,Savory,Lemon Balm,Meadowsweet,Yarrow,Rowan=rowan berries,Bog Myrtle,Birch=birch leaves=silver birch,Douglas Fir=fir,Spruce=spruce tips,Hawthorn,Nettle,Lingonberry,Cloudberry,Sea Buckthorn,Lemon Myrtle,Finger Lime,Tasmanian Pepperberry=pepperberry,Wattleseed,Samphire=sea fennel=rock samphire,Dandelion,Tonka Bean=tonka,Dragon Eye=longan,Pomelo,Kumquat,Pistachio,Frankincense,Rooibos,Buchu,Hyssop,Acacia,Milk Thistle,Sweet Cicely,Wormwood,Oregano,Tarragon,Fynbos,Marigold=calendula,Poppy=poppy seed,Mace,Long Pepper,Sarsaparilla,Gunpowder Tea',
'Ants=red wood ants=ant=green ants,Elephant Dung=elephant poo,Oyster Shell=oyster shells=oysters,Truffle,Lobster,Myrrh,Devil\'s Claw,Blessed Thistle,Creeping Thistle,Whey,Ambergris,Mugwort,Wood Sage,Water Mint'],
['wine-cheese','Name a cheese you’d eat with wine',
'Cheddar,Brie,Gouda,Parmesan=parmigiano reggiano=parmigiano,Goat Cheese=goat=chevre,Swiss','Mozzarella,Blue Cheese=blue,Camembert,Manchego,Gruyere,Feta,Pepper Jack',
'Burrata,Havarti,Gorgonzola,Asiago,Provolone,Monterey Jack=jack,Pecorino=pecorino romano,Colby=colby jack,Fontina,Stilton,Roquefort,Boursin,Ricotta,Smoked Gouda,Halloumi,Cream Cheese,Muenster=munster,String Cheese,Edam,Mascarpone,White Cheddar=aged cheddar,Cottage Cheese,Laughing Cow,Emmental=emmentaler,American=american cheese',
'Comte,Raclette,Limburger,Taleggio,Grana Padano,Jarlsberg,Wensleydale,Dubliner,Queso Fresco,Oaxaca,Cotija,Red Leicester,Double Gloucester,Port Salut=port du salut,Reblochon,Humboldt Fog,Beemster,Epoisses,Morbier,Bucheron,Tete de Moine,Drunken Goat,Cambozola,Danish Blue=danablu,Scamorza,Saint Andre=st andre,Babybel=baby bel,Mimolette,Piave,Appenzeller,Merlot BellaVitano=bellavitano,Robiola,La Tur,Delice de Bourgogne,Triple Cream=triple creme,Neufchatel,Brillat-Savarin,Vacherin=vacherin mont dor,Cheshire,Paneer,Truffle Cheese,Tomme=tomme de savoie,Caciocavallo,Stracciatella',
'Cantal,Ossau-Iraty=ossau iraty,Idiazabal,Cabrales,Mahon,Garrotxa,Tetilla,Pont-l\'Eveque=pont leveque,Livarot,Langres,Chaource,Crottin=crottin de chavignol,Valencay,Saint-Nectaire=saint nectaire,Bleu d\'Auvergne,Fourme d\'Ambert,Beaufort,Abondance,Selles-sur-Cher,Sainte-Maure=sainte maure de touraine,Banon,Azeitao,Serra da Estrela,Zamorano,Torta del Casar,Castelmagno,Montasio,Caerphilly,Cashel Blue,Shropshire Blue,Lancashire,Stinking Bishop,Hooligan,Leerdammer,Leyden,Gjetost=brunost=brown cheese,Winnimere,Harbison,Rogue River Blue,Mt. Tam=mt tam=mount tam,Red Hawk,Cabot Clothbound=clothbound cheddar,Pleasant Ridge Reserve,Ubriaco,Tuma,Crescenza=stracchino,Kashkaval,Graviera,Manouri,Murcia al Vino,Point Reyes=point reyes blue,Midnight Moon',
'Vieux-Boulogne=vieux boulogne,Bitto,Salers,Casu Marzu=maggot cheese,Pule=donkey cheese,Moose Cheese=moose,Milbenkase=mite cheese,Olomoucke Tvaruzky=olomouc cheese,Hoch Ybrig,Challerhocker,Bethmale,Oscypek,Rocamadour,Gaperon,Boulette d\'Avesnes,Mothais-sur-Feuille,Picon Bejes-Tresviso'],
['tasting-word','Name a word people use to describe wine',
'Dry,Sweet,Fruity,Red,Full-Bodied=full bodied=full','Bitter,Oaky=oaked,Smooth,Crisp,Light=light bodied,Acidic=acidity,Sour',
'Earthy,Tannic=tannins,Bold,Rich,Tart,Buttery,Bubbly=sparkling,Aged,Floral,Spicy,Bright,Citrusy=citrus,Dark,Refreshing,Robust,Velvety,Aromatic,Medium-Bodied=medium bodied,Cheap,Expensive,Delicate,Strong,White,Smoky,Corked,Balanced,Fresh,Notes of Cherry=cherry,Woody,Complex,Funky,Vintage,Fine',
'Jammy,Minerally=mineral=minerality,Mellow,Silky,Legs=leggy,Vegetal=green,Herbaceous=herbal,Peppery,Juicy,Tangy,Zesty,Austere,Chewy,Flat,Leathery=leather,Tobacco,Finish=long finish,Nose=bouquet,Elegant,Creamy,Fermented,Tropical,Plummy=plum,Intense,Soft,Round=rounded,Sharp,Grassy,Nutty,Oxidized,Semi-Sweet=off dry=semi dry,Structured,Hint of Vanilla=vanilla,Supple,Toasty,Young,Musty,Vinegary,Chocolatey=chocolate,Blackcurrant=currant,Perfumed,Barnyard=barnyardy,Natural,Dense,Ripe,Harsh,Brut,Honeyed=honey,Decadent',
'Brooding,Flabby,Unctuous,Opulent,Flinty=flint,Petrol,Racy,Steely,Chalky,Brambly=bramble,Foxy,Cedary=cedar,Forest Floor=wet leaves,Gamey=meaty,Hollow,Closed,Tight,Angular,Linear,Lean,Luscious,Lush,Saline=salty,Savory,Stewed,Quaffable=drinkable,Voluptuous,Muscular,Masculine,Feminine,Approachable,Restrained,Yeasty=bready=brioche,Hot,Inky,Fleshy,Rustic,Reductive,Volatile,Wet Dog,Wet Cardboard=cardboard,Bretty=brett,Crunchy,Gluggable=glou glou,Pruney=prune,Sulfuric=sulfur,Cloying,Firm,Nervy,Playful,Terroir=terroir driven,Heady,Cooked,Dusty,Hint of Graphite=graphite=pencil lead=pencil shavings,Jam',
'Cat Pee=cat piss=cats pee,Garrigue,Sauvage,Precocious,Lithe,Sinewy,Cassis,Eucalyptus,Tar=tar and roses,Wet Stone=wet slate=slate=wet rocks,Lanolin,Gunflint=gunsmoke,Bandaid=band aid,Pyrazine=pyrazines,Botrytized=botrytis=noble rot,Petrichor,Maderized=maderised,Blowsy=blousy,Backward,Coulant,Sweaty Saddle=saddle leather,Gooseberry,Umami,Iodine,Tennis Ball=tennis balls,Rubber Hose'],
['in-a-bar','Name something you’d see inside a dive bar',
'Beer,Stools=bar stools=stool,Pool Table=pool,Bartender,Dartboard=darts=dart board,TV=tv=television,Jukebox','Neon Sign=neon=neon signs=beer sign,Drunk People=drunks=drunk guy,Bottles=alcohol=liquor,Bathroom Graffiti=graffiti,Glasses,Peanuts=nuts',
'Sticky Floor=sticky floors,Christmas Lights=string lights,Karaoke,Pinball Machine=pinball,Bathroom=toilet=restroom,Regulars=old men=old guy,Stickers,Dollar Bills=dollar bills on the wall,ATM,Bouncer,Slot Machine=video poker,Pretzels,Tip Jar,Arcade Game=arcade games=pacman,Cash Register,Booths=booth,Dance Floor,License Plates,Foosball Table=foosball,Napkins,Coasters=coaster,Keg=kegs,Mirror,Condom Machine=condom dispenser,Beer Taps=taps,Smokers=ashtray=cigarettes,Sports Memorabilia=jerseys=jersey,Cheap Beer=pbr,Flags=flag,Menu=chalkboard,Live Band=band=stage,Vomit=puke',
'Taxidermy=deer head=moose head=antlers,Cigarette Machine,Popcorn Machine=popcorn,Pickled Eggs=jar of pickled eggs,Shuffleboard,Dog=bar dog,Fight=bar fight,Bras=bras on the ceiling=underwear,Photo Booth,Mechanical Bull,Bell,Broken Glass,Lost Credit Cards=credit cards=credit card,Cockroach=roach=roaches=mice,Motorcycle=bikers=biker,Banned List=wall of shame=banned photos,Wood Paneling,Buck Hunter=big buck hunter=golden tee,Sawdust,Shot Glasses,Cat=bar cat,Playing Cards,Bar Rag=rag,Neon Beer Clock=clock,Urinal Cake=urinal=trough urinal,Megatouch=touchscreen game,Scratch-Offs=scratch offs=lottery machine=keno,Bumper Stickers,Skee-Ball=skee ball,Vinyl Seats=ripped seats=duct tape,Potato Chips=chips,No Smoking Sign,Ice Bucket,Bachelorette Party,Local Band Posters=posters=flyers,Fire Exit=exit sign,Hot Dog Roller=hot dogs,Fishbowl of Matches=matches=matchbooks,Old Photos=photos',
'Big Mouth Billy Bass=billy bass=singing fish,Spittoon,Claw Machine,Cat Clock,Peep Hole,Leg Lamp,Pull Tabs=pull tab machine,Meat Raffle,Bowling Machine,Pickle Jar,Jello Shots,Love Tester=love tester machine,Payphone=phone,Breathalyzer=breathalyzer machine,Crockpot=slow cooker,Dusty Bottle of Galliano=galliano,Snowmobile Trophy=trophies=trophy,Mounted Fish=fish on the wall,Disco Ball,Toaster Oven=microwave,Bullet Holes=bullet hole,Lava Lamp,Parrot,Beer Can Collection=beer cans,Velvet Painting,Piano,Fish Tank=aquarium,Santa=year round santa,Wooden Indian,Ring Toss=ring the bull=hook and ring,Hubcaps,Drop Ceiling,Fortune Teller Machine=zoltar,Confiscated Fake IDs=fake ids=fake id',
'Jackalope,Two-Headed Calf=two headed calf,Shuffle Alley,Urn=ashes of a regular,Stuffed Armadillo=armadillo,Mummy=mummified finger=human toe,Beer Helmet,Whale Bone=whale penis bone,Peanut Shells=peanut shells on the floor,Bowling Trophies,Fiberglass Shark=shark,Human Skull=skull'],
['bar-game','Name a game you can play in a bar',
'Pool=billiards=8 ball,Darts,Trivia=pub quiz=trivia night,Beer Pong,Foosball=table football','Pinball,Shuffleboard,Karaoke,Cards=card games=poker,Cornhole=bags,Jenga=giant jenga,Bingo',
'Air Hockey,Skee-Ball=skee ball,Arcade Games=arcade=pacman=pac man,Connect Four=connect 4=giant connect four,Ping Pong=table tennis,Slots=slot machines=slot machine,Bowling=mini bowling,Dominoes,Chess,Flip Cup,Checkers=draughts,Axe Throwing,Uno,Cards Against Humanity,Golden Tee,Big Buck Hunter=buck hunter,Mini Golf=putt putt,Quarters,Board Games=scrabble=monopoly,Backgammon,Cribbage,Blackjack,Video Games=mario kart,Mechanical Bull=bull riding,Heads Up,Never Have I Ever,Truth or Dare,Basketball=pop a shot=hoops,Keno',
'Snooker,Bocce=bocce ball,Ring Toss=ring on a string=hook and ring,Hammerschlagen=stump=nail game,Liar\'s Dice=liars dice,Euchre,Battleship,Yahtzee,Rummy=gin rummy,Horseshoes,Arm Wrestling,Drag Bingo,Curling,Dice=bar dice=shake a day,Crokinole,Rock Paper Scissors,Crossword,Hearts,Spades,Go Fish,Egyptian Rat Screw=egyptian rat slap,Name That Tune=music bingo=singo,Coin Pusher,Claw Machine,Dance Dance Revolution=ddr,Guitar Hero,Mahjong,Horse Racing=horse race betting,Pull Tabs,Bumper Pool,Cutthroat,9 Ball=nine ball,Kan Jam,Duckpin Bowling=duckpin,Sudoku,Street Fighter,Galaga,Pictionary,Two Truths and a Lie,Spin the Wheel,Roulette,Meat Raffle,Cricket',
'Skittles=pub skittles=nine pins,Shove Ha\'penny=shove hapenny=shove halfpenny,Bar Billiards,Aunt Sally,Quoits,Devil Among the Tailors=table skittles,Ringing the Bull=ring the bull,Toad in the Hole,Pachinko,Petanque=boules,Carrom,Mega Touch=megatouch=photo hunt,Shut the Box,Ship Captain Crew=ship captain and crew,Dwile Flonking,Shuffle Alley,Bagatelle,Nine Men\'s Morris,Dominoes 42=42,Pitch,Sheepshead,Pinochle,Klask,Mölkky=molkky,Mus,Subbuteo,Mia,Spoof,Farkle,Bunco,Feather Bowling',
'Bat and Trap,Knur and Spell,Conkers,Pitch Penny,Daddlums,Northamptonshire Skittles=hood skittles,Sjoelen=sjoelbak,Trou Madame'],
['sangria','Name something that goes in sangria',
'Red Wine=wine,Oranges=orange,Apples=apple,Lemon=lemons,Lime=limes,Strawberries=strawberry','White Wine,Orange Juice=oj,Brandy,Sugar,Ice,Berries,Peaches=peach,Pineapple',
'Triple Sec=orange liqueur,Raspberries=raspberry,Blueberries=blueberry,Sprite=7up=lemon lime soda,Club Soda=soda water=soda=sparkling water,Cinnamon=cinnamon stick,Mango,Rum,Grapes=grape,Cherries=cherry,Rose=rose wine,Pears=pear,Watermelon,Cointreau,Mint,Blackberries=blackberry,Lemonade,Ginger Ale,Vodka,Simple Syrup=syrup,Kiwi,Prosecco=champagne=sparkling wine=cava,Honey',
'Grand Marnier,Cognac,Peach Schnapps=schnapps,Pomegranate,Cranberries=cranberry,Cranberry Juice,Apple Juice=apple cider=cider,Pineapple Juice,Grapefruit,Nectarine=nectarines,Plum=plums,Grape Juice,Cloves=clove,Tempranillo,Rioja,Star Anise,Merlot,Melon=cantaloupe=honeydew,Passion Fruit,Ginger,Agave=agave syrup,Orange Soda=fanta,Bourbon=whiskey,Tequila,Gin,Garnacha=grenache,Pinot Grigio,Sauvignon Blanc,Basil,Banana,Guava,Apricots=apricot,Papaya,Limoncello,Grenadine,Pomegranate Juice,Malbec,Cabernet=cabernet sauvignon,Lemon Juice,Lime Juice,Zinfandel,Figs=fig,Peach Nectar=peach juice',
'Elderflower=st germain,Rosemary,Thyme,Nutmeg,Vanilla,Cardamom,Vermouth=sweet vermouth,Licor 43=licor cuarenta y tres,Chambord=raspberry liqueur,Apple Brandy=calvados=applejack,Cucumber,Lychee,Dragon Fruit,Starfruit=star fruit,Persimmon,Hibiscus,Campari,Aperol,Amaretto,Kombucha,Monastrell=mourvedre,Beaujolais,Lambrusco,Moscato,Albarino,Verdejo,Lavender,Tea=iced tea,Rhubarb,Kumquat=kumquats,Cherry Brandy=kirsch,Edible Flowers=flowers,Maple Syrup,Gaseosa=casera=la casera,Sage,Coconut Water,Port,Blood Orange=blood oranges,Allspice,Midori,Jalapeno',
'Pisco,Quince,Orujo,Pacharan,Black Pepper=peppercorns,Bay Leaf=bay leaves,Lemon Verbena,Tonka Bean,Tamarind,Prickly Pear,Saffron,Mezcal,Soursop,Sherry'],
['tiki','Name a tiki drink',
'Mai Tai,Pina Colada,Zombie,Rum Punch','Blue Hawaiian=blue hawaii,Painkiller,Hurricane,Scorpion Bowl=scorpion,Bahama Mama,Planter\'s Punch',
'Jungle Bird,Singapore Sling,Fog Cutter,Navy Grog,Rum Runner,Daiquiri,Swizzle=rum swizzle,Blue Lagoon,Miami Vice,Lava Flow,Chi Chi,Volcano Bowl=volcano,Tropical Itch,Mojito,Dark \'n\' Stormy=dark and stormy',
'Three Dots and a Dash,Suffering Bastard,Saturn,Queen\'s Park Swizzle,Missionary\'s Downfall,Cobra\'s Fang,Nui Nui,Jet Pilot,Test Pilot,Hemingway Daiquiri,Bermuda Rum Swizzle,Mystery Bowl=mystery drink,Shrunken Head,Pearl Diver=pearl divers punch,Port Light,Tiki Bowl,Coffee Grog,Barrel O\'Rum=barrel of rum,Rum Barrel,Yellow Bird,Bushwacker,Hinky Dinks Fizzy,Headhunter=head hunter,Kona Swizzle,Chartreuse Swizzle',
'Ancient Mariner,Donga Punch,Doctor Funk=dr funk,Vicious Virgin,Beachcomber,Beachcomber\'s Gold,Demerara Dry Float,Lapu Lapu=lapu-lapu,Sidewinder\'s Fang,Hawaiian Sunset,Royal Hawaiian,Halekulani,Honi Honi,Eastern Sour,Samoan Fog Cutter,El Diablo,Tortuga,Tahitian Rum Punch,Tradewinds=trade winds,Tonga Punch,Kava Bowl,Undead Gentleman,Montego Bay,Mr. Bali Hai=mr bali hai,Luau Coconut,Banana Cow,Q.B. Cooler=qb cooler,Puka Punch,Expedition,2070 Swizzle,Black Magic,Aku Aku,Gold Cup,Ray\'s Mistake,Uh Oa=uh oa!,Krakatoa,Hippopotamus=hippopota-mai-tai,Trader Vic\'s Grog=trader vic grog',
'Penang Afrididi,Molokai Mike,Martinique Swizzle,Von Tiki,Noa Noa,Ankle Breaker,Don\'s Own Grog,Colonel Beach\'s Plantation Punch=colonel beachs plantation punch,Never Say Die,Jasper\'s Jamaican,Shark\'s Tooth=sharks tooth,Sumatra Kula,Tabu Tale,Pi Yi=pi yi,Skull and Bones,Captain\'s Grog,Mara Amu,Rum Keg'],
['shooter','Name a shot or shooter',
'Tequila Shot=tequila,Lemon Drop,Jagerbomb=jager bomb=jager,Fireball,Vodka Shot=vodka,Jello Shot=jello shots=jell o shot,Kamikaze','Green Tea Shot=green tea,Pickleback,Whiskey Shot=whiskey=jameson,B-52=b52,Buttery Nipple,Irish Car Bomb=car bomb=irish slammer,Blow Job=blowjob,Baby Guinness,Rumple Minze',
'Washington Apple,Mind Eraser,Cinnamon Toast Crunch,Red Headed Slut=redheaded slut,Four Horsemen=4 horsemen,Three Wise Men=3 wise men,White Tea Shot=white tea,Purple Hooter,Surfer on Acid,Alabama Slammer,Vegas Bomb,Birthday Cake Shot=birthday cake,Prairie Fire,Slippery Nipple,Scooby Snack,Body Shot,Woo Woo,Sambuca,Goldschlager,Melon Ball,Tequila Slammer,Liquid Marijuana,Sake Bomb,Mexican Candy=mexican lollipop=paleta,Pineapple Upside Down Cake=pineapple upside down,Sex on the Beach,Boilermaker,Snaquiri,Royal Flush,Lunch Box=lunchbox',
'Oatmeal Cookie,Brain Hemorrhage,Liquid Cocaine,Jolly Rancher,Flaming Dr Pepper=flaming doctor pepper=dr pepper shot,Hand Grenade,Gummy Bear=white gummy bear,Snowshoe,Duck Fart,Peanut Butter and Jelly=pb&j=pb and j,Kentucky Chrome,Nuts and Berries,Chocolate Cake,Starburst=pink starburst,Skittle Bomb=skittles bomb,Little Beer=mini beer,Wet Pussy,Bazooka Joe,Key Lime Pie,Tic Tac=tic tac shot,Polar Bear,Broken Down Golf Cart,Statue of Liberty,Swedish Fish,Apple Pie=apple pie shot,Mini Margarita,Blue Kamikaze,Cement Mixer,Flatliner,Cucaracha,Gorilla Fart,Dirty Girl Scout=girl scout cookie=thin mint,Bloody Brain,Breakfast Shot=irish breakfast=jameson breakfast,Water Moccasin,Fernet=ferrari,Vampire Kiss,Lit City,Butterball,Screaming Orgasm=orgasm,Paralyzer,Oyster Shooter,Black Tooth Grin,Chuck Norris',
'Snake Bite,Stoplight=traffic light,Liquid Steel,Rattlesnake,Tequila Popper,Trash Can,Bart Simpson,Burt Reynolds,Harbor Light=harbor lights,Quick Fuck,Squashed Frog=frog in a blender,Alien Brain Hemorrhage=alien brain,Astropop,Three Leaf Clover,Nutty Irishman,Mad Dog=wsciekly pies=polish mad dog,Bandera=mexican flag=banderita,Death Row,Kool-Aid=kool aid shot,Soco and Lime=soco lime=southern comfort and lime,Bubblegum=bubble gum,Fuzzy Nipple,Tootsie Roll,Angel\'s Tit=angels tit,Terminator,M-16=m16,Italian Stallion,Red Snapper,Windex,Smurf=smurf piss,Hooter Shooter,Orange Tic Tac',
'Pousse-Cafe=pousse cafe,Nikolaschka,Tapeworm,Smoker\'s Cough=smokers cough,Sourtoe Cocktail=sourtoe=sour toe,Eggermeister,Flaming Homer,Motor Oil,Buffalo Sweat,Hot Damn,Stuntman=tequila stuntman=suicide tequila'],
['mocktail','Name a non-alcoholic drink you could order at a bar',
'Water,Shirley Temple,Coke=diet coke=cola=pepsi,Soda,Virgin Pina Colada=pina colada,Lemonade','Ginger Ale,Club Soda=soda water=seltzer=sparkling water,Virgin Mojito=nojito,Virgin Margarita,Sprite=7up,Juice=orange juice=cranberry juice,Virgin Mary=virgin bloody mary,Heineken 0.0=heineken zero=non alcoholic beer=na beer',
'Arnold Palmer,Roy Rogers,Coffee=espresso,Red Bull=energy drink,Iced Tea=tea,Athletic Brewing=athletic,Tonic Water=tonic,Virgin Daiquiri=strawberry daiquiri=virgin strawberry daiquiri,Ginger Beer,Root Beer,Mocktail,Kombucha,Dr Pepper,Soda Water and Lime=soda and lime=club soda with lime,Tomato Juice,Topo Chico,Cranberry and Soda=cranberry soda,Pineapple Juice,Milk,Perrier=pellegrino=san pellegrino,Hot Chocolate,Apple Juice,Guinness 0=guinness zero=guinness 0.0,O\'Doul\'s=odouls,Budweiser Zero,Virgin Mule=virgin moscow mule,Virgin Mimosa',
'Bitters and Soda=soda and bitters=soda water and bitters,Cream Soda,Coconut Water,Grapefruit Juice,Phony Negroni=na negroni=virgin negroni=nogroni,Non-Alcoholic Wine=na wine=dealcoholized wine,Becks Blue,St. Agrestis=st agrestis,Seedlip and Tonic=seedlip,Ghia=ghia spritz,Clausthaler,Hop Water=hoplark=lagunitas hop water,Virgin Sangria,Virgin Paloma,Lemon Lime and Bitters=lemon lime bitters=llb,Cherry Coke,Fanta,Grape Juice=sparkling grape juice=martinellis=sparkling cider,Virgin Spritz=na spritz,Peroni 0.0=peroni zero,Lime Rickey=raspberry lime rickey,Virgin Cosmo,Mountain Dew,Squirt=jarritos,Virgin Sunrise,Elderflower Pressé=elderflower presse=elderflower and soda,Fever-Tree=fever tree,Smoothie,Agua Fresca=horchata,Cider=apple cider,Kin=kin euphorics,Liquid Death,Lyre\'s,Corona Cero,Egg Cream,Virgin Gin and Tonic=na g&t',
'Cinderella,Safe Sex on the Beach,Gunner,Appletiser,J2O,Virgin Michelada,Crodino,Sanbitter=san bitter,Chinotto,Pussyfoot,Shrub=shrub and soda,Everleaf,Pentire,Three Spirit,Wilderton,Ritual Zero Proof=ritual,Best Day Brewing=best day,Partake,Lucky Saint,Britvic,Orangina,Switchel,Big Tom,Virgin Espresso Martini=na espresso martini,Kvass,De Soi,Casamara Club=casamara,Curious Elixirs=curious elixir,Bitburger Drive,Dirty Soda,Italian Soda,Ribena,St Clements,Tepache,Dry Sparkling=dry soda',
'Transfusion Virgin=virgin transfusion,Rock Shandy,Horse\'s Neck,Boston Cooler,Atomic Cat,Florida=florida cocktail,Parson\'s Special=parsons special,Afterglow,Cardinal Punch,Saratoga=saratoga cooler,Phosphate=cherry phosphate'],
['vodka-flavor','Name a flavor of flavored vodka',
'Vanilla,Lemon=citron=citrus,Raspberry=blue raspberry,Cherry,Strawberry,Orange,Watermelon','Blueberry,Peach,Lime,Mango,Whipped Cream=whipped,Apple=green apple,Pineapple,Coconut,Cranberry,Grape',
'Cucumber,Grapefruit=ruby red,Pink Lemonade=lemonade,Birthday Cake=cake=cotton candy,Caramel=salted caramel=kissed caramel,Pear,Mandarin=mandrin,Pomegranate,Kiwi,Passion Fruit,Sweet Tea=tea,Jalapeno,Espresso=coffee,Mint=peppermint,Banana,Blackberry,Chocolate,Tropical Punch=fruit punch,Cinnamon,Pepper=peppar,Pickle=dill pickle,Marshmallow=fluffed marshmallow,Melon,Dragon Fruit,Acai,Bacon,Red White and Berry=red white and blue,Tangerine,Honey',
'Black Cherry,Basil,Guava,Lychee,Fig,Apricot,Black Currant=kurant=blackcurrant,Lavender,Ginger,Elderflower,Pumpkin=pumpkin pie=pumpkin spice,Root Beer,Bubblegum=bubble gum,Peanut Butter=peanut butter and jelly,Swedish Fish,Iced Cake Pop=iced cake=cake pop,Cookie Dough,Cinnamon Roll,Gummy Bear=gummy=sour gummy,Rose,Spicy Tamarind=tamarind,Papaya,Plum,Orange Cream=creamsicle=orange dream,Lemon Drop,Strawberry Lemonade,Hazelnut,Honeydew,Candy Cane=candy corn,Donut=glazed donut=glazed,Key Lime=key lime pie,Red Velvet,Butterscotch,Chili=hot pepper,Cola,Starfruit,Toffee=toffee nut=english toffee,Hibiscus,Almond,Chocolate Cake,Popcorn=butter popcorn,Blood Orange,Tomato,Coconut Water,Horseradish,Meyer Lemon,Maple=maple syrup,Lemongrass,Cocoa,Cherry Limeade,Sriracha,Snow Cone,Waffle',
'Bison Grass=bison,Smoked Salmon=salmon,Garlic,Cilantro=cilandro,Rhubarb,Gingerbread,Yuzu,Beet,Cardamom,Tobacco,Violet,Quince,Persimmon,Rowan Berry=rowanberry,Horchata,Olive,Rosemary,Saffron,Electric Pink Lemonade,Black Tea,Caraway=caraway seed,Oat,Wasabi,Truffle,Hemp=cannabis,Buttered Rum,Fruit Loops=froot loops=loopy,Boysenberry,Lemon Cake,Bloody Mary,S\'mores=smores,Pecan=pecan pie,Cantaloupe,Chili Chocolate,Prickly Pear,Sea Salt,Huckleberry,Marionberry,Lemonberry,Sorrel,Nettle,Cloudberry,Fennel',
'Scorpion,Dutch Caramel,Birch,Dill,Cedar=cedar nut=pine nut,Sea Buckthorn,Lingonberry'],
['craft-brewery','Name an American craft brewery',
'Sierra Nevada,Samuel Adams=sam adams=boston beer company=boston beer,Lagunitas,Dogfish Head,New Belgium=fat tire,Blue Moon,Goose Island','Stone=stone brewing,Brooklyn Brewery=brooklyn,Tree House=treehouse,Trillium,Ballast Point,Yuengling,Harpoon,Bell\'s=bells brewery',
'Founders,Oskar Blues=oscar blues,Allagash,Firestone Walker=firestone,Russian River,Deschutes,Victory,Anchor=anchor brewing=anchor steam,The Alchemist=alchemist,Other Half,Shiner=spoetzl,Kona,Three Floyds=3 floyds,Troegs,Great Lakes,Elysian,Rogue,21st Amendment,Night Shift,Jack\'s Abby,Lord Hobo,Bronx Brewery=the bronx brewery,Montauk,Sixpoint,Boulevard,Leinenkugel=leinenkugels,Magic Hat,Shipyard,Long Trail,Cigar City,Sweetwater,Abita,Widmer=widmer brothers,10 Barrel,Flying Dog,Wicked Weed,Athletic=athletic brewing',
'Hill Farmstead,Fremont,Maine Beer Company=maine beer co,Toppling Goliath,Revolution=revolution brewing,Left Hand,Avery,Ommegang=brewery ommegang,Smuttynose,Ninkasi,Hopworks,Surly,Summit,New Glarus=spotted cow,Modern Times,The Bruery=bruery,AleSmith=alesmith,Green Flash,Half Acre,Two Brothers,Odell,Great Divide,Karbach,Saint Arnold=st arnold,Schlafly,Rhinegeist,MadTree=madtree,Jolly Pumpkin,Short\'s,Narragansett,Captain Lawrence,Southern Tier,Peak Organic,Lawson\'s=lawsons finest liquids,Fiddlehead,Bissell Brothers,Mast Landing,Foundation,Threes=threes brewing,Finback,Grimm,Talea,KCBC=kings county brewers collective,Hudson Valley=hudson valley brewery,Industrial Arts,Aeronaut,Cambridge Brewing=cambridge brewing company,Notch,Lamplighter,Idle Hands,Mystic,Wormtown,Drake\'s,Fieldwork,Almanac,Cellarmaker,Fort Point,Highland,Terrapin,Creature Comforts,Monday Night,Funky Buddha,Breckenridge,Ska,Big Sky,Alaskan=alaskan brewing,Maui=maui brewing,Lost Abbey=the lost abbey,Mother Earth,Coronado,Golden Road,Angel City,Beachwood,Port Brewing,Duck-Rabbit',
'Tired Hands,Monkish,Side Project,Perennial,Jester King,Live Oak,Austin Beer Garden=abgb,Heist,Burial=burial beer,Fonta Flora,Hi-Wire,Trophy,Ardent,The Veil=veil,Hardywood,Triple Crossing,Bluejacket,DC Brau,Aslin,Ocelot,Yards,Sly Fox,Weyerbacher,Vermont Pub=vermont pub and brewery,Foam=foam brewers,Zero Gravity,Oxbow,Urban South,Parish,Great Notion,Breakside,Cascade,de Garde,Upright,pFriem=pfriem,Hair of the Dog,Holy Mountain,Reuben\'s=reubens brews,Cloudburst,Georgetown=mannys,Melvin,TRVE,Bierstadt=bierstadt lagerhaus,WeldWerks=weldwerks,Casey,Crooked Stave,Fair State,Modist,Indeed,Central Waters,Lakefront,Ale Asylum,Hop Butcher,Dovetail,Pipeworks,Marz,Off Color,Sun King,Upland,Taxman,Jackie O\'s,Hoof Hearted,Platform,Fat Head\'s=fat heads,Pizza Port,Societe,Pure Project,Alvarado Street,Sante Adairius,Moonraker,Humble Sea,Alpine,Voodoo=voodoo brewing,Suarez Family=suarez,Equilibrium,LIC Beer Project,Evil Twin,Interboro,Folksbier,Vitamin Sea,Spencer=spencer trappist',
'New Albion,Anderson Valley,Mikkeller San Diego,Grain Belt,Redhook,Pyramid,Mendocino,Buffalo Bill\'s,Bert Grant\'s=yakima brewing,Catamount,Geary\'s=dl geary,Kuhnhenn,Dark Horse,Free Will,Forest & Main=forest and main,Tilted Barn,Scratch=scratch brewing,Fullsteam,Wolves and People=wolves & people,Mill City,Santa Fe=santa fe brewing,La Cumbre,Bow & Arrow=bow and arrow,Black Raven,Kern River'],
['order-style','Name a way to order a drink, like “on the rocks”',
'On the Rocks,Neat,Shaken Not Stirred=shaken,Straight,Double=make it a double,Dirty','Stirred,With a Twist=twist=twist of lemon,Frozen=blended,Straight Up=up,Virgin,Extra Dry=dry,On Tap=draft=draught,With Lime=with a lime=squeeze of lime',
'Chilled,Tall,Extra Dirty=filthy,Single,Splash of Water=with a splash=splash of soda,With a Chaser=chaser=with a coke back,Light Ice=easy ice=less ice,Strong,No Ice,With Salt=salted rim=salt rim=salt,Shot=as a shot,Skinny,Hot,Spicy,Bone Dry,Extra Olives=with olives,To Go,With a Splash of Cranberry,On the House,Sugar Rim=sugared rim=sugar,By the Glass,By the Bottle=bottle,Pitcher,Well=rail,Top Shelf,Bartender\'s Choice=surprise me=dealers choice,Room Temperature,Sweet,Extra Ice,No Garnish',
'With a Water Back=water back=soda back,With a Float=float=floater,Wet,Extra Strong=stiff,Perfect,Over Ice,Dirty and Dry,Burnt,With a Pickle Back=pickleback,No Salt,Half and Half=half pint,Call,Light,Short,Topped with Soda=topped off,Muddled,With Milk,Garnished,No Sugar=less sweet=not too sweet,In a Tall Glass=tall glass,With One Big Cube=big cube=large rock=one rock,In a Coupe=coupe,Naked,With an Umbrella,Decanted,Flight=as a flight,Sour,Spiced,Smoked,Set It on Fire=flaming,Keep Them Coming,The Usual=usual,Another Round=same again,Open a Tab=put it on my tab,With Fruit,50/50=fifty fifty,Nightcap,For the Table,With a Beer Back=beer back,Warm,Non-Alcoholic=na,Upside Down,In a Can,Bitters',
'Bruised,Back,Down,Reverse,In and Out,Thrown,Rolled,Dressed,With a Snit=snit,Long,Press=pressed,Swizzled,Crushed,Rinsed=with a rinse=absinthe rinse,Built,Fat Washed=fat washed,Nitro,Layered,Dry Shaken=dry shake,Boilermaker,Split Base,Clarified,Mizuwari,With a Side Car,Mist,Dash of Bitters,Clean,Depth Charge=bomb,Cask Strength,With a Bump=caviar bump,Regal Shake=regal',
'Flamed,Oyuwari,Montgomery=montgomery style,Churchill=churchill style=glance at the vermouth,Whisper=with a whisper of vermouth,Louched=louche,Bohemian Style=burning sugar'],
['famous-drink','Name a drink made famous by a movie, show, book or game',
'Butterbeer,Vesper Martini=vesper=martini=shaken not stirred=james bond martini,White Russian,Duff=duff beer,Cosmopolitan=cosmo','Moloko Plus=milk plus=moloko,Pan Galactic Gargle Blaster,Blue Milk,Nuka-Cola=nuka cola,Slurm,Chianti,Appletini,Flaming Moe=flaming homer',
'Fight Milk,Old Fashioned,Felix Felicis,Firewhisky=firewhiskey=fire whiskey,Romulan Ale,Wine from Game of Thrones=arbor gold=dornish wine,Polyjuice Potion,Skooma,Tranya,Alamo Beer=alamo,Schraderbrau=schrader brau,Dharma Initiative Beer=dharma beer,Estus Flask=estus,Tequila Sunrise,Zubrowka,Mint Julep,French 75,Elvish Wine=miruvor=elven wine,Ent-Draught=ent draught,Soylent Cola,True Blood=tru blood,Bloody Mary,Grasshopper,Red Eye,Rum=pirate rum,Buzz Beer,Pawtucket Patriot=pawtucket patriot ale,Rum Ham,Raktajino,Mead,Singapore Sling,Aperol Spritz=negroni sbagliato=sbagliato,Champagne,Espresso Martini,Pumpkin Juice,Sazerac',
'Synthehol,Bloodwine=klingon bloodwine,Samarian Sunset,Saurian Brandy,Tea Earl Grey Hot=earl grey,Heisler=heisler beer,Kanar,Spotchka,Jawa Juice,Corellian Whiskey=corellian brandy,Nuka-Cola Quantum,Sunset Sarsaparilla,Shirley Temple,Gimlet=raymond chandler gimlet,Hemingway Daiquiri,Boilermaker,Scotch=ron burgundy scotch=scotch scotch scotch,Dude\'s Caucasian=caucasian,Grog=monkey island grog,Black-Briar Mead=black briar mead=honningbrew mead,Lon Lon Milk,Soma,Victory Gin,Chateau Romani,Screaming Viking,Manhattan,Absinthe,The Green Fairy=green fairy,Brawndo=brawndo the thirst mutilator,Tubby Custard,Ambrosia,Philosopher\'s Mead=mulled mead,Ecto Cooler',
'Old Winyard=old toby wine,Bajoran Spring Wine=spring wine,Tarkalean Tea,Aldebaran Whiskey,Chateau Picard=picard wine,Andorian Ale,Prune Juice=warrior\'s drink,Mudder\'s Milk=mudders milk,Forget-Me-Shot=forget me shot,Snake Juice=snakejuice,Cosmo Canyon=seventh heaven cosmo canyon,Scumble,Winkle\'s Old Peculiar=winkles old peculiar,Old Janx Spirit=janx spirit=ol janx spirit,Vitameatavegamin,Metheglin,Drink Me Potion=drink me,Fizzy Lifting Drink=fizzy lifting drinks',
'Shade of the Evening,Klah,Klatchian Coffee,Milk of the Poppy,Splosh'],
];
