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
