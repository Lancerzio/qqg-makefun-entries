// The round's word book: the words a player may spell. Hand-kept, common English,
// 3 to 6 letters, lowercase, so the feedback a player gets is always a real word.
const BY_LENGTH = {
  3: `ace act add ado aft age ago aid ail aim air ale all alp amp and ant any ape apt arc are
      ark arm art ash ask asp ate atm auk awe axe aye bad bag ban bar bat bay bed bee beg bet bib
      bid big bin bit boa bob bog boo bow box boy bra bud bug bun bus but buy cab cad cam can cap
      car cat caw cob cod cog con coo cop cot cow coy cry cub cue cup cur cut dab dad dam day den
      dew did die dig dim din dip doe dog don dot dry dub dud due dug duo dye ear eat ebb eel egg
      ego eke elf elk ell elm emu end era err eve ewe eye fad fan far fat fax fed fee fen few fib
      fig fin fir fit fix flu fly foe fog for fox fry fun fur gag gal gap gas gel gem get gig gin
      gnu goa gob god got gum gun gut guy gym had hag ham has hat hay hem hen her hew hex hid him
      hip his hit hob hoe hog hop hot how hub hue hug hum hut ice icy ilk ill imp ink inn ion ire
      irk its ivy jab jag jam jar jaw jay jet jig job jog jot joy jug jut keg ken key kid kin kit
      lab lad lag lam lap law lax lay led leg let lid lie lip lit lob log lot low lug lye mad man
      map mar mat maw may men met mew mid mix mob mod mop mow mud mug mum nab nag nap net new nib
      nil nip nod nor not now nub nun nut oak oar oat odd ode off oft oil old one opt orb ore our
      out owe owl own pad pal pan par pat paw pay pea peg pen pep per pet pew pie pig pin pit ply
      pod pop pot pow pro pry pub pug pun pup put rag raid ram ran rap rat raw ray red ref rep rev
      rib rid rig rim rip rob rod roe rot row rub rue rug rum run rut rye sac sad sag sap sat saw
      say sea see set sew she shy sin sip sir sit six ski sky sly sob sod son sop sow soy spa spy
      sty sub sue sum sun sup tab tad tag tan tap tar tax tea tee ten the thy tic tie tin tip toe
      ton too top tot tow toy try tub tug tux two urn use van vat vet vex via vie vow wad wag wan
      war was wax way web wed wee wet who why wig win wit woe wok won woo wow wry yak yam yap yaw
      yea yen yes yet yew yip you zag zap zed zen zig zip zoo`,
  4: `able achy acid acre afar aged ahem aide ally aloe also alto amid amok amps ante apex arch
      area aria army arts atom aunt aura auto avid away awesome axle axon baby back bade bags bail
      bait bake bald bale ball balm band bane bank bard bare bark barn bars base bash bask bass
      bath bats bean bear beat beds beef been beep beer bees beet bell belt bend bent best beta
      bide bike bile bill bind bird bite bits blab bled blew blip blob bloc blot blow blue blur
      boar boat body boil bold bolt bomb bond bone bony book boom boon boot bore born boss both
      bout bowl brag bran brat bray bred brew brie brim brow buck buds buff bugs bulb bulk bull
      bump bunk buns buoy burn burp bury bush bust busy butt buys buzz byte cafe cage cake calf
      call calm came camp cane cape caps card care cargo carp cars cart case cash cask cast cats
      cave cell cent chad chap chat chef chew chic chin chip chop chub chug cite city clad clam
      clan clap claw clay clip clod clog clot club clue coal coat coax code coil coin coke cold
      colt comb come cone cook cool coop cope cops copy cord core cork corn cost cosy cove cows
      cozy crab crew crib crop crow crux cube cuff curb cure curl curt cusp cute cyan dabs dado
      daft dais dame damp dare dark darn dart dash data date dawn days daze dead deaf deal dean
      dear debt deck deed deem deep deer deft dell demo dent deny desk dial dice diet dime dine
      ding dins dint dire dirt disc dish disk ditz diva dive dock does dole doll dolt dome done
      doom door dope dose dote dots dour doze drab drag dram draw drew drip drop drum dual duck
      duct dude duel dues duet duke dull duly dumb dump dune dunk dusk dust duty dyad each earl
      earn ease east easy eats eave echo edge edit eels eggs egos eight eject elder elegy elfin
      elk elks else emit ends envy epic even ever evil exam exit exul eyes face fact fade fails
      fair fake fall fame fang fans fare farm fast fate fear feat feed feel fees feet fell felt
      fern feud few fig figs file fill film find fine fins fire firm fish fist fits five flag flak
      flap flat flaw flea fled flee flew flex flip flit floc flog flop flow flue flux foal foam
      foes fog fold folk fond font food fool foot ford fore fork form fort foul four fowl foxy
      fray free fret frog from fuel full fume fund funk fury fuse fuss fuzz gabs gaff gage gags
      gain gait gala gale gall game gamy gang gape gaps garb gash gasp gate gave gawk gays gaze
      gear geek gems gene gent germ gift gill gilt gins girl gist give glad glee glen glib glob
      glow glue glum glut gnat gnaw goad goal goat gobs gods goes gold golf gone gong good goof
      gore gory gosh gout gown grab gram gray grew grey grid grim grin grip grit grow grub gulf
      gull gulp gums gunk guns gush gust guts guys gyro hack hail hair hale half hall halo halt
      hand hang hank hard hare hark harm harp hash hate hats haul have hawk hays haze hazy head
      heal heap hear heat heck heed heel heft heir held helm help hemp hens herb herd here hero
      hers hewn hick hide high hike hill hilt hind hint hips hire hiss hits hive hoax hobo hock
      hoed hogs hold hole holy home hone honk hood hoof hook hoop hoot hope hops horn hose host
      hots hour hove howl hubs hued hues huge hugs hulk hull hump hung hunk hunt hurl hurt hush
      husk huts hymn hype iced ices icky icon idea idle idly idol iffy ills imps inch info inks
      inky inns Into ions iota iris irks iron isle itch item ivy jabs jack jade jail jamb jams
      jars java jays jazz jeep jeer jell jerk jest jets jilt jink jinx jobs jock jogs john join
      joke jolt jots jowl joys judo jugs july jump june junk jury just jute kabs kale keel keen
      keep kegs kelp kept kerb keys kick kids kill kiln kilt kind king kink kips kiss kite kits
      kiwi knee knew knit knob knot know koan kudo labs lace lack lacy lade lads lady laid lain
      lair lake lamb lame lamp land lane lank laps lard lark lash lass last late lath laud lava
      lawn laws lays laze lazy lead leaf leak lean leap left legs lend lens lent less lest lets
      levy liar libs lice lick lids lied lien lies life lift like lilt lily limb lime limp line
      link lint lion lips lisp list live load loaf loam loan lobe lobs lock lode loft logo logs
      loin lone long look loom loop loot lord lore lose loss lost lots loud love lows luck lugs
      lull lump lung lure lurk lush lust lute lynx mace made maid mail maim main make male mall
      malt mane many maps mare mark mars mash mask mass mast mate math mats maul maze mead meal
      mean meat meek meet meld melt memo mend menu meow mere mesh mess mete meth mews mice mild
      mile milk mill mind mine mint mire miss mist mite moan moat mock mode mold mole monk mono
      mood moon moor moot more moss most moth move mown much muck mugs mule mull mute mutt myth
      nail name nape naps nave navy near neat neck need neon nest nets news newt next nibs nice
      nick nine nips node nods nome none nook noon norm nose nosy note noun nova null numb nuns
      nuts oaks oars oath oats obey oboe odds odes odor oils oily oink okay okra olds omen omit
      once ones only onto onyx ooze opal open opts oral orbs orca ores oval oven over ovum owed
      owes owls owns oxen pace pack pact pads page paid pail pain pair pale palm pals pane pang
      pans pant papa pare park part pass past pate path pats pave pawn paws pays peak peal pear
      peas peat peck peek peel peep peer pegs pelt pens pent peon perk perm pert pest pets pews
      pick pied pier pies pike pile pill pine ping pink pins pint pipe pits pity plan play plea
      pled plot plow ploy plug plum plus pods poem poet poke pole poll polo pond pony pool poor
      pope pops pore pork port pose posh post pots pour pout pray prep prey prim prod prom prop
      pros prow puck puff pull pulp puma pump punk puns punt pupa pups pure purr push puts putt
      pwns pyre quay quip quit quiz race rack racy raft rage raid rail rain rake ramp rang rank
      rant rape rapt rare rash rasp rate rats rave rays raze read real ream reap rear redo reds
      reed reef seek reel refs rein rely rend rent rest revs ribs rice rich ride rife rift rigs
      rile rill rims rind ring rink riot ripe rise risk rite road roam roar robe robs rock rode
      rods roil role roll romp roof rook room root rope rose rosy rote rout rove rows rubs rude
      rued rugs ruin rule rump rung runs runt ruse rush rust ruts sack safe saga sage said sail
      sake sale salt same sand sane sang sank sash sate save sawn saws says scab scad scam scan
      scar seal seam seas seat sect seed seek seem seen seep seer sees self sell semi send sent
      sets sewn shed shim shin ship shod shoe shop shot show shun shut sick side sift sigh sign
      silk sill silo silt sing sink sins sips sire site sits size skew skid skim skin skip skit
      slab slam slap slat slaw sled slew slid slim slip slit slob slog slop slot slow slug slum
      slur smog smug snag snap snip snob snow snub snug soak soap soar sobs sock soda sofa soft
      soil sold sole solo some song sons soon soot sore sort soul soup sour sown sows spam span
      spar spat sped spin spit spot spun spur stab stag star stay stem step stew stir stop stow
      stub stud stun such suit sulk sums sung sunk sure surf swab swam swan swap swat sway swig
      swim swum tack tact tags tail take talc tale talk tall tame tamp tang tank tape taps tarp
      tart task taut taxi teak teal team tear teas teem teen tell tend tens tent term tern test
      text than that thaw thee them then they thin this thud thus tick tide tidy tied tier ties
      tile till tilt time tine tint tiny tips tire toad toed toes tofu toga togs toil told toll
      tomb tome tone tons took tool toot torn toss tote tour tout town tows toys tram trap tray
      tree trek trim trio trip trod trot true tuba tube tubs tuck tuft tugs tuna tune turf turn
      tusk tutu twig twin twit type ugly undo unit unto upon urea urge urns used user uses vast
      vats veal veer veil vein vend vent verb very vest veto vets vial vibe vice vied vies view
      vile vine visa vise void volt vote vows wade wads wage wags waif wail wait wake walk wall
      wand wane want ward ware warm warn warp wars wart wary wash wasp watt wave wavy waxy ways
      weak wean wear webs weds weed week weep weft weld well welt went wept were west wet wham
      what when whet whey whim whip whir whit whiz whoa whom wick wide wife wigs wild will wilt
      wind wine wing wink wins wipe wire wiry wise wish wisp with wits woes woke wolf womb wons
      wood wool word wore work worm worn wove wrap wren writ wry yack yagi yaks yams yang yank
      yard yarn yawn yeah year yell yelp yens yeti yews yield yipe yoga yoke yolk yore your yowl
      yule yups zeal zebra zed zees zero zest zinc zine zing zips zone zoom zoos zulu`,
  5: `abets abide abler abode abort about above abuse acorn acrid actor acute adapt adept admin
      admit adobe adopt adore adorn adult afire afoot afoul after again agape agate agent agile
      aging aglow agony agree ahead aided aider aisle alarm album alert algae alibi alien align
      alike alive alley allot allow alloy aloft alone along aloof aloud alpha altar alter amass
      amaze amber amble amend amiss amity among ample amply amuse angel anger angle angry angst
      anime ankle annex annoy anode antic anvil aorta apart aphid aping apnea apple apply apron
      aptly arbor ardor arena argue arise armed armor aroma arose array arrow arson artsy ascot
      ashen aside askew asset atlas atoll atone attic audio audit auger aught aunts aural avail
      avert avian avoid await awake award aware awash awful awoke axial axiom azure bacon badge
      badly bagel baggy baker baled balmy banal banjo banks barge baron basal basic basil basin
      basis basks baste batch bated bathe baton batty bawdy bayou beach beads beady beams beans
      beard beast beats beech beefy beeps befit began beget begin begun being belch belie belle
      belly below belts bench bends bends berry berth beset bests betas bevel bezel bible bicep
      biddy bigot bilge bilky binge bingo biome birbs birch birds birth bison bitty black blade
      blame bland blank blare blast blaze bleak bleat bleed bleep blend bless blimp blind blink
      bliss blitz bloat block blogs blond blood bloom blown blues bluff blunt blurb blurt blush
      board boast bobby boded bogey boggy bogus boils bolts bonds boned bones bongo bonus bony
      booby boost booth boots booze borax bored borne bosom bossy botch bough boule bound bowed
      bowel bower boxer boxes brace braid brain brake brand brash brass brave bravo brawl brawn
      bread break bream breed briar bribe brick bride brief brine bring brink briny brisk broad
      broil broke brood brook broom broth brown brunt brush brute buddy budge buggy bugle build
      built bulbs bulge bulky bully bunch bunny bunto buoy burly burnt burst bused bushy busts
      butch butte buxom buyer buzzy cabby cabin cable cacao cacti caddy cadet cadre cages cagey
      cairn caked cakes calif calls calms calve camel cameo canal candy caned canes canny canoe
      canon caper capes capon carat cards cared carer cares cargo carol carps carry carts carve
      cased cases caste casts catch cater catty caulk cause caved caves cavil cease cedar cello
      cells cents chafe chaff chain chair chalk champ chant chaos chaps charm chars chart chase
      chasm chafe cheap cheat check cheek cheer chess chest chick chide chief child chile chili
      chill chime chimp china chins chips chirp chock choir choke chomp chops chord chore chose
      chuck chump chunk churn chute cider cigar cinch circa cited cites civic civil clack claim
      clamp clang clank clash clasp class claus clean clear cleat clefs clerk click cliff climb
      cling clink cloak clock clods clones close cloth clots cloud clout clove clown cluck clued
      clues clump clung coach coals coast coats cobra cocoa coded codes coils coins colas colds
      colic colon color colts comas combo comes comet comic comma conch condo cones conic coped
      copes copra coral cords cores corks corky corns corny corps couch cough could count coupe
      court cover covet cowed coyly crack craft cramp crane crank crash crass crate crave crawl
      craze crazy creak cream credo creed creek creep creme crepe crept crest cried cries crime
      crimp crisp croak crock crone crony crook croon crops cross croup crowd crown crude cruel
      crumb crush crust crypt cubed cubes cubic cumin curbs curds cured curer curio curls curly
      curry curse curve curvy cusps cyber cycle cynic cypher dacha daddy daffy dagga daily dairy
      daisy dally dance dandy darts dated dates datum daunt dazed deals dealt deans dears death
      debit debug debut decal decay decor decoy decry deeds defer deign deity delay delis delta
      delve demon dense depot depth derby desks deter detox devil dhole diary diced dices dicey
      diets digit dimly dined diner dines dingy diode dirge dirty disco dishy disks ditch ditto
      ditty diver divot docks dodgy doing dolly domed donor donut dooms doors doped doses doted
      doubt dough dowdy dowel downs dowry dozen draft drags drain drake drama drank drape drawl
      drawn dread dream dregs dress dried drier dries drift drill drink drive droll drone drool
      droop drops dross drove drown druid drums drunk dryer dryly ducal ducks ducts dudes duels
      duets dukes dulls dummy dumps dumpy dunes dunks dupes dusks dusty Dutch duvet dwarf dwell
      dwelt dying eager eagle eared earls early earns earth eased easel eases easts eaten eater
      eaves ebony echos edged edges edict edify educe eerie egret eight eject ejira elder elegy
      elfin elide elite elope elude elven email embed ember emcee emits empty enact ended endow
      enemy enjoy ennui enols enrol ensue enter entry envoy envoys eosin epoch equal equip erase
      erect erode error erupt essay ester ether ethic ethos evade evens event every evict evils
      evoke exact exalt excel exerts exile exist exits expel extol extra exude exult eying fable
      faced faces facet faded fades fails faint fairy faith faked fakes falls false famed fancy
      fangs farce fared fares farms fatal fated fatty fault fauna favor feast feats fecal feeds
      feels feign feint fella felon femur fence fends ferry fests fetal fetch fetid fever fewer
      fiber fibre ficus field fiend fiery fifth fifty fight filed files filet filly films filmy
      filth final finch finds fined finer fines fired fires firms first fishy fists fitly five
      fixed fixer fixes fizzy flack flail flair flake flaky flame flank flaps flare flash flask
      flats flaws fleet flesh flick flier flies fling flint flirt float flock flogs flood floor
      flops flora floss flour flout flown flows fluid fluke flume flung flunk flush flute flyer
      foamy focal focus foggy foils folds folio folks folly foods fools foray force forge forgo
      forks forms forte forth forty forum fossa fouls found fount fours fowls foxed foyer frail
      frame franc frank fraud frays freak freed freer fresh frets friar fried fries frill frisk
      frock frogs frond froth frown froze fruit fudge fuels fugue fully fumes funds fungi funky
      funny furor furry fused fuses fussy fuzzy gable gaffe gaily gains gaits galas gales gamma
      gamut gaps garage garbed gases gasps gassy gated gates gauge gaunt gauze gavel gawks gawky
      gazed gazer gazes gears gecko geeks geese gecko gems genes genie genre gents germs getup
      ghost ghoul giant giddy gifts gigas gilds girls girth gists given giver gives glade glads
      glance gland glare glass glaze gleam glean glide glint gloat globe gloom glory gloss glove
      glows glued glues gluts glyph gnarl gnash gnats gnome goals goats goads goblet golem golly
      gonad goner goods gooey goofs goofy goose gorge gorse gouge gourd gowns grabs grace grade
      graft grail grain grand grant grape graph grasp grass grave gravy grays graze great greed
      green greet grief grill grime grimy grind gripe grips grist groan groin groom grope gross
      group grout grove growl grown grows grubs gruel gruff grunt guard guava guess guest guide
      guild guilt guise gulch gulfs gulls gully gumbo gummy gusto gusts gusty gutsy gypsy habits
      habits hacked hacker hacks hades hafts haint hairs hairy hakes halls halos halts halve
      hands handy hangs hanks happy hardy hared hares harsh haste hasty hatch hated hater hates
      hauls haunt haven haves havoc hawks hazel hasty heads heady heals heaps heard heart heath
      heave heavy hedge heeds heels hefty heirs heist helix hello helms helps hence herbs herds
      heron hertz hides highs hiked hiker hikes hills hilly hinge hints hippo hippy hired hirer
      hires hitch hived hives hoard hoary hobby hocks hoist holds holes holly homer homes homey
      honed honer hones honey honks honor hoods hooks hoped hopes horde horns horny horse hosed
      hoses hostel hotly hound house hovel hover howdy howls human humid humor humps humus hunch
      hunks hunts hurls hurry hurts husks husky hussy hutch hydro hyena hymns hyped hyper icons
      ideal ideas idiom idiot idled idler idles idols igloo image imbue impel imply inane inapt
      inbox incur index inept inert infer ingot inked inlay inlet inner input inter intro inure
      irate irked irony isles issue itchy items ivory jacks jaded jades jails jaunt jazzy jeans
      jeeps jeers jelly jerks jerky ferry jibes jiffy jilts jinks joins joist joked joker jokes
      jolly jolts joust judge juice juicy jumbo jumpy junta juror karma kayak kebab keels keeps
      kelps kempt kneel knees knelt knife knits knobs knock knoll knots known knows koala kraft
      kudos label labor laced laces lacks laden ladle lager lairs lakes lamas lambs lamed lamps
      lance lands lanes lanky lapel lapse larch lards large largo larks larva laser lasso lasts
      latch later latex lathe laths latte laugh layer leach leads leafs leaky leans leaps learn
      lease leash least leave ledge leech leeks leers leery lefty legal legs lemon lemur lends
      length lenin leper level lever liars libel licks liege liens lifts light liked liken liker
      likes lilac limbo limbs limes limit lined linen liner lines lingo links lions liter lithe
      litre lived liver lives livid llama loads loafs loamy loans loath lobed lobes local locks
      locus lodes lodge lofts lofty logic login logos loins lolls loner longs looks looms loons
      loops loose loots loped lopes lords lores loser loses lotus louse lousy louts loved lover
      loves lowly loyal lucid lucky lucks lumen lumps lumpy lunar lunch lunge lupin lurch lured
      lures lurid lurks lusty lying lymph lyric macaw macho macro madam madly mafia magic magma
      maids mails maims mains maize major maker makes males malls malts mamba mambo mange mango
      mangy mania manic manna manor maple march mares marks marry marsh masks mason masse masts
      match mated mates mates maths matte mauls mauve maven maxim maybe mayor mazes meads meals
      mealy means meant meats meaty mecca medal media medic meets melee melon melts memes memo
      memos mends menus meows mercy merge merit merry mesas meshy messy metal meter meths metes
      metro mewed micro midge midst miens might mikes milds miler miles milky mills mimed mimes
      minds mined miner mines mingle minim minis minks minor mints minty minus mired mires mirth
      mixed mixer mixes miens moans moats mocha mocks modal model modem modes moist molar molds
      moldy moles molls molts money monks month moods moody mooed moons moors moose mopeds mopes
      moral moray morel mores morns moron morph morrow morsel sorts mossy motel motes moths motif
      motor motto mould moult mound mount mourn mouse mousy mouth moved mover moves movie mowed
      mower mucks mucky mucus muddy muffs muggy mulch mules mulled mulls mummy mumps munch mungo
      muons mural murky mused muser muses mushy music musks musky musts musty muted muter mutes
      mutts myrrh myths nabbed nachos nadir naiad naifs nails naive naked named names nanny napes
      nappy narcs nasal nasty natal naval navel navvy nears necked needs needy negus neigh nerds
      nerdy nerve nervy nests never newer newly newts next nicer niche nicks niece nifty night
      nills nimbi nines ninny ninth nippy nitro noble nobly nodal nodes nooks noons noose norms
      north nosed noses nosey notch noted notes nouns novel nudge nudged nudes nukes nulls numbs
      nurse nutty nylon nymph oaken oared oases oasis oaths obese obeys oboist ocean ocher ochre
      octal octet odder oddly odium odors odour offal offer often ogled ogles oiled oiler oinks
      okapi olden older oldie olive ombre omega omens omits onset opals opens opera opine opium
      opted optic orals orbit orcas order organ other otter ought ounce ousts outdo outer outgo
      ovals ovens overs overt ovoid owing owlet owned owner oxide ozone paced paces packs pact
      paddy padre paean pagan paged pager pages pails pains paint pairs paled paler pales palls
      palms palmy palsy panda paned panel pangs panic pansy pants papal paper parch pared parer
      pares parka parks parry parse parts party pasta paste pasts pasty patch pated paten pater
      paths patio patsy patty pause paved paver paves pawed pawns payee payer peaks peals pearl
      pears peats peaty pecanpecks pedal pedro peeks peels peeps peers peeve pekoe pelts penal
      pence pends penes penny peony pepped peppy perils perks perky perms perry pesky pesos
      pests petit petal petty pewee pewit phage phase phone phony photo phrase piano picks picky
      piece piers piety piggy piked pikes pilaf piled piles pills pilot pimps pinch pined pines
      pings pinky pinto pints pinup pious piped piper pipes pique pitch pithy pitta pivot pizza
      place plaid plain plait plane plank plans plant plate plays plaza plead pleas pleat plied
      plier plies plods plops plots plows ploys plugs plumb plume plump plums plunk plush poach
      pocks pods poem poems poets poise poked poker pokes polar poled poles polio polka polls
      polyp pomps ponds pones pooch poofs pools poops popes poppy porch pored pores porks porky
      ports posed poser poses posit posse posts pouch pouts pouty power poxes prams prank prawn
      prays preen preps press preys price prick pride pried prier pries prime primo primp print
      prior prism privy prize probe prods proem profs progs promo prone prong proof props prose
      prosy proud prove prowl prows proxy prude prune pubic pubis pucks pudgy puffs puffy puked
      pukes pulls pulps pulpy pulse pumas pumps punch pupil puppy puree purer purge purls purrs
      purse pushy pussy putty pygmy pylon pyres quack quads quaff quail quake qualm quant quark
      quart quash quasi queen queer quell query quest queue quick quids quiet quiff quill quilt
      quips quire quirk quite quits quota quote quoth rabbi rabid raced racer races racks radar
      radix radii radio radon rafts raged rages raids rails rains rainy raise raked rakes rally
      ramps ranch randy range rangy ranks rants rapid rarer rasps raspy rated rater rates ratio
      ratty raved raven raves rawly rayon razed razes razor reach react reads ready realm reams
      reaps rearm rears rebus rebut recap recur redid redos redox reedy reefs reeks reels refit
      refer regal rehab reign reins relax relay relic remit renal renew repay repel reply rerun
      reset resin retch retry reuse revel revue rheas rhino rhyme ricks rider rides ridge ridic
      rifle rifts right rigid rigor riled riles rimed rimes rinsed riots ripen riper risen riser
      rises risks risky rites ritzy rival rived riven river rivet roach roads roams roast robed
      robes robin robot rocks rocky rodeo roger rogue roles rolls roman romps roods roofs rooks
      rooms roomy roost roots rooty roped ropes roses rosin rotas rotor rouge rough round rouse
      roust route roust roved rover roves rowdy rowed rower royal rubbed rubber rubble rubes
      ruble ruddy ruder ruff ruffs rugby ruing ruins ruled ruler rules rumba rummy rumor rumps
      runes rungs runny runts rupee rural ruses rushy rusty ruths sable sabre sacks sacred sadly
      safer safes sagas saged sages saggy sails saint sakes salad sales sally salmi salon salsa
      salts salty salve salvo samba samey sands sandy saner sappy sarge sarin sassy sated sates
      satin satyr sauce saucy sauna saute saved saver saves savor savvy sawed scabs scads scald
      scale scalp scaly scamp scans scant scare scarf scarp scars scary scats scene scent schwa
      scion scoff scold scone scoop scoot scope score scorn scots scour scout scowl scram scrap
      scree screw scrim scrub scuba scuff scull sculp scums scurf seals seams seamy sears seats
      sects sedan seder seedy seeks seems seeps seers segue seize sells semis sends senna sense
      sepal sepia serge serif serum serve setup seven sever sewed sewer sexed sexes shack shade
      shady shaft shake shaky shale shall shame shank shape shard share shark sharp shave shawl
      sheaf shear sheds sheen sheep sheer sheet shelf shell shied shies shift shill shine shiny
      ships shire shirk shirt shoal shock shone shook shoot shops shore short shots shout shove
      shown shows showy shred shrew shrub shrug shuck shunt shush shuts shyly sided sides sidle
      siege sieve sifts sighs sight sigma signs silks silky sills silly silos salts siftssinned
      since sinew singe sings sinks sinus sired siren sires siros sissy sites sixth sixty sized
      sizer sizes skate skids skied skier skies skiff skill skimp skims skink skins skips skirt
      skits skulk skull skunk slabs slack slags slain slake slam slams slang slant slaps slash
      slate slave slays sleds sleek sleep sleet slept slews slice slick slide slime slimy sling
      slink slips slits slobs slogs sloop slope slops slosh sloth slots slows slugs slums slump
      slung slunk slurp slurs slush sluts slyly smack small smart smash smear smell smelt smile
      smirk smite smith smock smoke smoky smote snack snafu snags snail snake snaky snaps snare
      snarl snatch sneak sneer snide sniff snipe snips snits snobs snoop snoot snore snort snout
      snowy snuck snuff snugs soaks soapy soars sober socks sodas sofas softy soggy soils solar
      soled soles solid solos solve sonar sonic sonny sooth soots sooty soppy sorry sorts souls
      sound soups soupy sours souse south sowed sower space spade spake spans spare spark spars
      spasm spat spats spawn spays speak spear speck specs speed spell spend spent sperm spews
      spice spicy spied spiel spier spies spike spiky spill spilt spine spins spiny spire spits
      spite splat splay split spoil spoke spoof spook spool spoon spoor spore sport spots spout
      spray spree sprig spuds spume spunk spurn spurs spurt squab squad squat squaw squid stabs
      stack staff stage stags staid stain stair stake stale stalk stall stamp stand stank staph
      stare stark stars start state stave stays stead steak steal steam steed steel steep steer
      stein stems steno steps stern stews stick stiff still stilt sting stink stint stirs stock
      stoic stoke stole stomp stone stony stood stool stoop stops store stork storm story stout
      stove stows strap straw stray strep strew strip strop strum strut stubs stuck studs study
      stuff stump stung stunk stunt stuns sturdy styes style suave sucks suds sue sued suede
      suers suets sugar suing suite suits sulks sulky sully sumac sumps sunny super surer surfs
      surge surly sushi swabs swamp swank swaps sward swarm swath swats swayed swears sweat
      sweep sweet swell swept swift swigs swill swims swine swing swipe swirl swish swiss swoon
      swoop sword swore sworn swung synod syrup tabby table taboo tacks tacky tacos tact taffy
      tails taint taken taker takes talcs tales talks talky tally talon tamed tamer tames tamps
      tango tangs tanks tansy taped taper tapes tapir tardy tarot tarps tarry tarts tasks taste
      tasty tatty taunt taupe tawny taxed taxes taxi teach teaks teals teams tears tease teats
      techs teddy teems teens teeny teeth telex tells tempo temps tempt tench tends tenet tenon
      tenor tense tenth tents tepee tepid terms terns terra terse tesla testy thane thank thaws
      theft their theme thens there therm these theta thick thief thigh thill thing think thins
      third thong thorn those three threw throb throe throw thrum thuds thugs thumb thump thyme
      thymi tiara tibia ticks tidal tided tides tiers tiger tight tikes tilde tiled tiler tiles
      tills tilts timed timer times timid tinge tings tinny tints tipsy tired tires titan tithe
      title toads toast today toddy token toked tokes tolls tombs tomes tonal toned toner tones
      tongs tonne tools tooth toots topaz topic torch tores torso torts total toted totem totes
      touch tough tours touts towed towel tower towns toxic toxin toyed trace track tract trade
      trail train trait trams traps trash trawl trays tread treat treed trees treks trend tress
      triad trial tribe trick tried trier tries trill trims trine trio trip tripe trips trite
      troll troop trope trots trout truce truck trued truer truly trump trunk truss trust truth
      tryst tubas tubby tubed tuber tubes tucks tufts tulip tulle tummy tumor tunas tuned tuner
      tunes tunic tunny turbo turds turfs turns tusks tutee tutor twain twang tweak tweed tweet
      twice twigs twine twins twirl twist twits typing typos udder ulcer ultra umbel umber umbra
      unarm unbar uncle uncut under undid undue unfit unify union unite units unity unlit unmet
      until unwed unzip upend upper upset urban urged urges urine usage users usher using usual
      usurp usury utter vague vales valet valid valor value valve vamps vanes vapor vases vault
      vaunt veals veers vegan veils veins velar velum venal vends venom vents venue verbs verge
      verse verso verve vests vetch vexed vexes vials vibes vicar viced vices video views vigil
      vigor viler villa vines vinyl viola viper viral virus visas vised vises visit visor vista
      vital vivid vixen vocal vodka vogue voice voids voile voles volts vomit voted voter votes
      vouch vowed vowel vroom vulva wacky waded wader wades wadis wafer wafts waged wager wages
      wagon waifs wails waist waits waive waked waken wakes wales walks walls waltz wands waned
      wanes wanly wants wards wares warms warns warps warts warty washes washy wasps waspy waste
      watch water watts waved waver waves waxen waxed waxes waylay weals weans wears weary weave
      webby wedge weeds weedy weeks weeps weest wefts weigh weird welch welds wells welsh welts
      wench wends wetly whack whale whams wharf wheat wheel whelp where whets whews whiff while
      whims whine whiny whips whirs whisk white whits whizz whole whoop whorl whose wicks widen
      wider widow width wield wields wifey wights wilds wiles wilts wimps wimpy wince winch winds
      windy wined wines wings winks winos wiped wiper wipes wired wires wiser wisps wispy witch
      witty wives woken wolfs woman wombs women wonky woods woody wooed wooer wools wooly words
      wordy works world worms wormy worry worse worst worth would wound woven wowed wrack wraps
      wrath wreak wreck wrens wrest wring wrist write writs wrong wrote wrung wryly yacht yahoo
      yanks yappy yards yarns yawed yawls yawns yearn years yeast yells yelps yield yikes yodel
      yogas yogic yogis yoked yokel yokes yolks yowls yucca yucky yules yummy zebra zebus zesty
      zilch zilches zings zippy zonal zoned zones zooms `,
  6: `abacus abbess abduct aboard abodes abroad abrupt absurd accent accept access accrue accuse
      acetic aching acidic acorns acumen adages adapts adders addict adding adepts adhere adjoin
      admire admits adobes adsorb adult adults advent advice advice advise affair affect affine
      affirm affix aflame afraid afresh ageing agents agiles agenda agnate agonies agreer ahimsa
      aiders aiding aimers aiming airing airman airport aisles alarms album albums alerts algals
      aliens alight alines alined alive allays allege alleys allied allies allots allows alloys
      allying almost alphas alpine alters always amalgam ambers ambled ambles amends amides amigas
      amidst ammine ammo amnest arose amours amping amulet amuses amusia analog anchors anciens
      anemic angles animal animas animes anions anises anklet anlace anneal annexe annoys annual
      anodal anodes anodic anonym answer anthem anther anting antler antral antres antrum anvils
      anxiety anybody aorist aortas aoudad apache apathy apercu apexes aphids aphtha apiary apical
      apiece apnoea apogee apologe appall appals appare appeal appear appels append applet appose
      aprons aptest arabic aramid arbour arbute arcade arcana arched archer arches archil archly
      arcing arctic ardour ardors arecas argent argils argols argues argufy argute aright ariled
      ariose arisen arises arista arkose armada armers armets armies arming armlet armour armors
      aromas around arouse aroynt arpents arrack arrant arrays arrear arrest arride arrows arrowy
      arroyo arseno arshin arsine arsons artels artery artful artist artsie ascots ascent ascots
      ascrib ashcan ashlar ashler ashman ashore asides askant askers asking aslant asleep aslope
      aspect aspens aspics aspire assail assent assert assess assets assign assist assize assots
      assume assure asters astern asteroid asters astone astral astray astrut aswarm aswing aswirl
      asylum atabal atabals atactic ataghan ataman atap ataxic atelier atemoya athame athodyd
      atlatl atmans atomic atonal atoned atoner atones atonic atrium attorn attain attars attend
      attics attire attune atwain atypic aubade auburn auctor audile auding audio audits augend
      augers aughts augite augurs augury august auklet aulder aumail aumbry auntie aurate aurei
      aurify aurist aurora auspex ausubo auteur autism autoed auxins avails avatar avenge avens
      averse avians aviary aviate avider avidly avions avised avocet avoids avoset avouch avowal
      avowed avower avulse awaits awaked awaken awakes awards aweary aweigh augurs awless awmous
      awning awoke awoken axeman axenic axiate axilla axiom axios axised axites axlike axonal
      azalea azonal azonic azoted azures`,
};

export const WORD_BOOK = new Set();
for (const line of Object.values(BY_LENGTH)) {
  for (const word of line.split(/\s+/)) {
    if (word.length >= 3) WORD_BOOK.add(word);
  }
}

export const VOWELS = new Set(['a', 'e', 'i', 'o', 'u']);
export const isWord = (w) => WORD_BOOK.has(w);
export const wordCount = WORD_BOOK.size;