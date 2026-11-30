'use strict';

/* ==========================================================================
   Brain Music — Focus Studio
   High-performance Vanilla JS SPA · cached views · zero build step
   ========================================================================== */

/* --------------------------------------------------------------------------
   1 · Bibliothek
   Format: [name, genre, bpm, audioUrl]
   -------------------------------------------------------------------------- */
const TRACKS_RAW = [
    ["Active Galaxy", "Electronic", null, "https://www.dropbox.com/scl/fi/oniovbl2uyd9pxm6a4z84/Active-Galaxy-Chris-Electronic-Session8_1.8_Nrmlzd2-1_VBR5.mp3?rlkey=gyohp16j4x3m9v8bsoy29wbun&st=tnlkmhky&raw=1"],
    ["Active Matrix", "Focus", null, "https://www.dropbox.com/scl/fi/yyqpbsx53d4ptr4i3wcia/Active-Matrix.mp3?rlkey=cvmfd7zw6ak02g46psqkfh61l&st=tnix3do1&raw=1"],
    ["All Day", "Electronic", null, "https://www.dropbox.com/scl/fi/0ro7idg1ifjnovliafy98/All-Day-Chris-Electronic-Session1_1.2_Nrmlzd2-1_VBR5.mp3?rlkey=bf9qbcjzz8iz7wtc4f7xbrw7v&st=8a9jlrme&raw=1"],
    ["All Systems", "Cinematic", null, "https://www.dropbox.com/scl/fi/deuvsnbigmtyg6ngwgee2/All-Systems-Go-ChrisCinematicRealityHackersSession3_1.8_Nrmlzd2_VBR5.mp3?rlkey=75cqwzptgaf6ipegd6e088pb7&st=zvazitzp&raw=1"],
    ["Allin Focus", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/j4606gq4j0pr87d8kwg9g/AllIn_Focus_DeepWork_Lofi_30_90bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=luqereax6yf9bu3v2wprgi5h9&st=a5cfrqdr&raw=1"],
    ["Aqua Focus", "Grooves", 95, "https://www.dropbox.com/scl/fi/7mz3lcawnc44abfjlqeai/Aqua_Focus_Deep_Work_Grooves_30_95bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=b0e0phdwriofzt45p0xf3q46m&st=a9sj61ja&raw=1"],
    ["Becoming Whole", "Lo-Fi", 83, "https://www.dropbox.com/scl/fi/p7nbjk7yu7p3h3hyt89yt/BecomingWhole_Focus_DeepWork_LoFi_30_83bpm_Nrmlzd2_VBR5.mp3?rlkey=wuqrapjdmdar7phaojjsrrto8&st=gbeifqtr&raw=1"],
    ["Below the Ocean", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/jj5cdwvf3qsndqfvv037v/Below-the-Ocean-Deep-Work-Lofi-Focus-Chris-Session-3-90bpm_VBR5.mp3?rlkey=x51318db51itlsa0ykl4e0evu&st=s1xhw320&raw=1"],
    ["Bridges", "Grooves", 110, "https://www.dropbox.com/scl/fi/74ahdy6reqxk64ojvkf1u/Bridges_Focus_DeepWork_Grooves_30_110bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=8e2p2umvmushn6fybzadjvgs2&st=dyeg1sbt&raw=1"],
    ["Bright", "Grooves", null, "https://www.dropbox.com/scl/fi/t4uehwt1mcpkxmzsjdshz/Bright-Groove-Chris-Hip-Hop-Session-9_1.4_Nrmlzd2_VBR5.mp3?rlkey=24anl1o9z4tr2ufa3eficlx9z&st=020yadv3&raw=1"],
    ["Circadian Balance", "Lo-Fi", 80, "https://www.dropbox.com/scl/fi/7kuwfrax3kq63xs1e4ii4/CircadianBalance_Focus_DeepWork_Lofi_30_80bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=7nc5t02yx8jbsdmqz5az8bqh4&st=st2cy6ce&raw=1"],
    ["Cloud Machine", "Grooves", 120, "https://www.dropbox.com/scl/fi/p5spfcp2gxiohh4telrm7/CloudMachine_Focus_DeepWork_Grooves_30_120bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=yydkivatux2n18ihv0ifk5b2e&st=y2llx18r&raw=1"],
    ["Common Ground", "Hip-Hop", null, "https://www.dropbox.com/scl/fi/r04tv0ihhv2vu3hbfdkl8/Common-Groud-Chris-Hip-Hop-Session-8_1.5_Nrmlzd2_VBR5.mp3?rlkey=z6g6rgi2qb7by06hrk26f4km8&st=gg38p8gp&raw=1"],
    ["Crossroads", "Focus", 90, "https://www.dropbox.com/scl/fi/kpq40o7e5uufg47sig2wm/Crossroads-Lo-Fi-Deep-Work-Focus-Conor-90bpm_1.1_Nrmlzd2_VBR5.mp3?rlkey=3boffkpzgws0qftwsxeobzh08&st=adyb76pj&raw=1"],
    ["Cruising Altitude", "Focus", null, "https://www.dropbox.com/scl/fi/rfrid69gvh1nngugicwnt/Cruising-Altitude.mp3?rlkey=e4rrngohoxbieddou24tmkr9e&st=z50zeo6d&raw=1"],
    ["Day Dreams", "Lo-Fi", 85, "https://www.dropbox.com/scl/fi/u0fmnji0rsyx73ot4053a/Day-Dreams-LoFi-Deep-Work-Focus-Conor-85bpm_Nrmlzd2_VBR5.mp3?rlkey=u1jz6ff0dz0djhkvnm09zocbx&st=9gqzbs1q&raw=1"],
    ["Days Ahead", "Grooves", 90, "https://www.dropbox.com/scl/fi/alkqt2nbfdvtyzt3nvrqw/Days-Ahead-Grooves-Focus-Deep-Work-Conor-90bpm_1.8_Nrmlzd2_VBR5.mp3?rlkey=sdlghc7sxtudj11wqvdn3u0ui&st=trkcpt8r&raw=1"],
    ["Detroit Love", "Techno", 114, "https://www.dropbox.com/scl/fi/i44m22bys442sm9ui48zi/DetroitLove_Focus_DeepWork_Techno_30_114BPM_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=n7we32p7hv7mv464rf9z8dnjd&st=zwrpfl1q&raw=1"],
    ["Down Low", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/8i0gxbtuagtiakihdxma1/Down-Low-Deep-Work-Lofi-Focus-Chris-Session-5-90bpm_VBR5.mp3?rlkey=bdbdchuzqe3wv4ztk4dxinjup&st=iri64qyl&raw=1"],
    ["Dust Bowl", "Electronic", 125, "https://www.dropbox.com/scl/fi/wbixjn09y2leo9n6t2n26/Dust-Bowl-Deep-Work-Electronic-Conor-125bpm_1.2_Nrmlzd2_VBR5.mp3?rlkey=ef7ke7iomk69o0iihjp28969b&st=m7q17x15&raw=1"],
    ["Easy Breezy", "Lo-Fi", 85, "https://www.dropbox.com/scl/fi/hsxac8x2g353usb8ppb0f/EasyBreezy_Focus_DeepWork_LoFi_30_85bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=cxhg2acsa8aybgz9csdkcfnb8&st=1mtx0q00&raw=1"],
    ["Ellipsis", "Focus", 90, "https://www.dropbox.com/scl/fi/ihdkxmodxiczvi6vv1iod/Ellipsis-Lo-Fi-Deep-Work-Focus-Conor-90bpm_1.7_Nrmlzd2_VBR5.mp3?rlkey=d0nh7q39oajf6qv07rnj2ku7w&st=d1ce57x0&raw=1"],
    ["Empty Rooms", "Grooves", 120, "https://www.dropbox.com/scl/fi/hztefb06ddqc5f4izbiil/Empty-Rooms-Grooves-Focus-Deep-Work-Conor-120bpm_Nrmlzd2_VBR5.mp3?rlkey=kujci1lmedrjkr4udt6zgc1ke&st=rhs6gt89&raw=1"],
    ["Evening Lights", "Lo-Fi", 120, "https://www.dropbox.com/scl/fi/g5ele5nyh5657v1bftv2l/EveningLights_Focus_DeepWork_Lofi_30_120bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=t7tenwax7q13b5v86awm26oti&st=ujfyibye&raw=1"],
    ["Expressions", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/vdnq51afthetm4wvo5ori/Expressions_Focus_DeepWork_LoFi_30_90bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=hxgsl3t5nlvvr3i5bqg3cxj7l&st=50ki81eb&raw=1"],
    ["Fault Lines", "Grooves", 90, "https://www.dropbox.com/scl/fi/7ghm8h8lub4th7paiz256/Fault-Lines-Grooves-Focus-Deep-Work-Conor-90bpm_1.3_Nrmlzd2_VBR5.mp3?rlkey=6e2p6bu84wnhkke91k321s8m9&st=z3bvxfq3&raw=1"],
    ["Following the Energy", "Electronic", null, "https://www.dropbox.com/scl/fi/igwi00ixym4j00ohux5nd/Following-the-Energy-Chris-Electronic-Focus-Session-13_1.7_Nrmlzd2-1_VBR5.mp3?rlkey=06ehekd73sfwl1wvzi14ua0p4&st=o7mrf7lx&raw=1"],
    ["Fortuitous", "Grooves", 120, "https://www.dropbox.com/scl/fi/ce97lcvehaakkk4rwg1p3/Fortuitous_Focus_DeepWork_Grooves_30_120bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=8740etvi78k2iqm02qmtne83n&st=5go4he7a&raw=1"],
    ["Foundations", "Lo-Fi", 88, "https://www.dropbox.com/scl/fi/ub4mtjx9qedfvn9ysd2ye/Foundations_Focus_DeepWork_Lofi_30_88bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=jt3h4nfnu6bnw7f51l5p5k1yn&st=7ougvpz5&raw=1"],
    ["Freestyle Flow", "Hip-Hop", null, "https://www.dropbox.com/scl/fi/7hcharlng8rmipv0klgw5/Freestyle-Flow-Chris-Hip-Hop-Session4_1.4_Nrmlzd2_VBR5.mp3?rlkey=a4fwrnfu5vqs3qsn35nt92oy0&st=hro97itt&raw=1"],
    ["Geode", "Grooves", 100, "https://www.dropbox.com/scl/fi/l0z67388cd3wqdeiqssa3/Geode-Grooves-Focus-Deep-Work-Conor-100bpm_Nrmlzd2_VBR5.mp3?rlkey=31apfv3oknlm7hojlkjjjwdpg&st=0g5abbty&raw=1"],
    ["Gold Ground", "Grooves", 75, "https://www.dropbox.com/scl/fi/ni8308kwibb0a1ipezx2c/Gold-Ground-Grooves-Focus-Deep-Work-Conor-75bpm_Nrmlzd2_VBR5.mp3?rlkey=wznb6zb73br2stvhdia12d526&st=6wisodfw&raw=1"],
    ["Gold Coast", "Grooves", 100, "https://www.dropbox.com/scl/fi/1k7a5p3gjke2vfagw9vah/Gold_Coast_Focus_Deep_Work_Grooves_30_100bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=kb4wqwwh3yhm8j7q4njd28cfy&st=eq35ai68&raw=1"],
    ["Goodnight Mood", "Lo-Fi", 84, "https://www.dropbox.com/scl/fi/151g4qv1uhbs9bebtrw0i/GoodnightMood_Focus_DeepWork_LoFi_30_84bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=3yjei7myak4ytf7592i1qricu&st=fgwg3fin&raw=1"],
    ["Gradual Connection", "Grooves", 115, "https://www.dropbox.com/scl/fi/vd47qpkalukonicznop4k/GradualConnection_Focus_DeepWork_Grooves_30_115bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=f66moz0m3ppw25ce11n2uaedb&st=ehwzczr7&raw=1"],
    ["Gravel Road", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/pjfsjo1lyxio34zkul3w7/Gravel-Road-LoFi-Focus-Deep-Work-Conor-90bpm_Nrmlzd2_VBR5.mp3?rlkey=z4pj2g0wqvjpyx3yd34d0zn8j&st=yp9e0n9y&raw=1"],
    ["Hold the Phone", "Grooves", 120, "https://www.dropbox.com/scl/fi/h6v7mc6gn9nsz2qn56tm7/HoldthePhone_Focus_DeepWork_Grooves_30_120bpm_MedNELNrmlzd2_VBR5.mp3?rlkey=nytnd7va8jmy8tbfmmji8kh77&st=cfdqb9n5&raw=1"],
    ["Husk", "Grooves", 95, "https://www.dropbox.com/scl/fi/0x85lh42olelab3mmzf6d/Husk-Grooves-Focus-Deep-Work-Conor-95bpm_Nrmlzd2_VBR5.mp3?rlkey=434rj2c6mp4ftdfinultcrtsa&st=tfuont4h&raw=1"],
    ["Inner Eye", "Electronic", 125, "https://www.dropbox.com/scl/fi/3sb22atjj4fvcaqocxk5m/Inner-Eye-Deep-Work-Electronic-Conor-125bpm_1.2_Nrmlzd2_VBR5.mp3?rlkey=mn5uw1xg06w7mhs1uqwsv2jg9&st=vicooyhb&raw=1"],
    ["Interference", "Electronic", 125, "https://www.dropbox.com/scl/fi/n7w1swig2tnrdngdv9tdf/Interference-Deep-Work-Electronic-Conor-125bpm_1.1_Nrmlzd2_VBR5.mp3?rlkey=obqm8syhy5da2kknp23wih18y&st=xyl9nt69&raw=1"],
    ["Krafty", "Electronic", 120, "https://www.dropbox.com/scl/fi/jz7vgxuoc8mhl11h3in2v/Krafty_Focus_Creativity_Electronic_30_120BPM_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=ukrkxe37nlfhweeaiee8fiybb&st=hcn4s160&raw=1"],
    ["Kyoto", "Grooves", 115, "https://www.dropbox.com/scl/fi/brbu04byo81ze2umh2o4n/Kyoto_Focus_DeepWork_Grooves_30_115bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=sl5dy54t9o2jcpw5zosng68fl&st=1wvewqut&raw=1"],
    ["Lagos", "Grooves", 100, "https://www.dropbox.com/scl/fi/3xzclru64gn8i580nzuzj/Lagos_Focus_DeepWork_Grooves_30_100bpm_LowNELNrmlzd2_VBR5.mp3?rlkey=rw1yg7do3to7xoa8xce1zj2eg&st=ubp1231b&raw=1"],
    ["Lantern", "Lo-Fi", 82, "https://www.dropbox.com/scl/fi/zitoh9kr599ixgxz4pi50/Lantern_Focus_DeepWork_LoFi_30_82bpm_Nrmlzd2_VBR5.mp3?rlkey=keirqqcznla8mwzohtowls2tz&st=c099r5cu&raw=1"],
    ["Leading Edge", "Focus", null, "https://www.dropbox.com/scl/fi/g3cy35lb11eiilyrdf2x4/Leading-Edge.mp3?rlkey=5wy78ov84y6shos6jrx3df6pv&st=yoxmj2wq&raw=1"],
    ["Lead the Way", "Grooves", 116, "https://www.dropbox.com/scl/fi/qc2rajox830x4dj3tscpb/LeadtheWay_Focus_DeepWork_Grooves_30_116bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=pw3zp08ygm0ms0ayfnpa5u77m&st=8tn1d95a&raw=1"],
    ["Leviathan", "Electronic", 125, "https://www.dropbox.com/scl/fi/cfb5jlqs1ziqvpkyuee9l/Leviathan-Electronic-Focus-Deep-Work-Conor-125bpm_1.2_Nrmlzd2_VBR5.mp3?rlkey=ih0a5uvyr6lnna0vpydqjssf6&st=z39oaclk&raw=1"],
    ["Limitless", "Electronic", 122, "https://www.dropbox.com/scl/fi/crrt78exo6k3iqqg5wmj3/Limitless_Focus_DeepWork_Electronic_30_122bpm_Nrmlzd2_VBR5.mp3?rlkey=v7s780hvony4xwpnzz4m6s67z&st=wqydm27n&raw=1"],
    ["Low Light", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/finyju2i01bv19k4jv3ct/Low-Light-Deep-Work-Lofi-Focus-Chris-Session-1-90bpm_VBR5.mp3?rlkey=7tngcn0xsg2jeom40oyk76q80&st=zgq0b27x&raw=1"],
    ["Luxet Tenebris", "Lo-Fi", 80, "https://www.dropbox.com/scl/fi/qo4n4c95duhflk6rpju3n/LuxetTenebris_Focus_DeepWork_LoFi_30_80bpm_Nrmlzd2_VBR5.mp3?rlkey=bvxy1xdmw006tl9wkqlqctpqx&st=2lr34dv2&raw=1"],
    ["Memento", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/vwf28i95jifjyhldg5h39/Memento_Focus_DeepWork_LoFi_30_90bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=mydznirq9587wv3vvn0mvqpia&st=ttg4tw7k&raw=1"],
    ["Midmorning", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/yhjokuo974x5q0km6xwwy/Midmorning_Focus_DeepWork_LoFi_30_90bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=i20a4ydawwh1cabrxfvst9itk&st=6nhbq18u&raw=1"],
    ["Monologue", "Grooves", 100, "https://www.dropbox.com/scl/fi/rnh2ejnhhg50vj5dznb3q/Monologue_Focus_Deep_Work_Grooves_30_100bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=w98ibnc8cj908qoplfuyh94vp&st=a50p9fkj&raw=1"],
    ["Moon Garden", "Lo-Fi", 80, "https://www.dropbox.com/scl/fi/wj9zevhsoeudgj1y17ote/MoonGarden_Focus_DeepWork_Lofi_30_80bpm_Nrmlzd2_VBR5.mp3?rlkey=k4j9x1thxz6nbugtp4rcf6so5&st=t7xkxepo&raw=1"],
    ["Natural Habit", "Lo-Fi", 86, "https://www.dropbox.com/scl/fi/dj7h1a3jp3iy6oz34p9z4/NaturalHabit_Focus_DeepWork_Lofi_30_86bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=m5oa1ah7irjtbpp003zxzr1or&st=cyzoxfhm&raw=1"],
    ["Nightshift", "Grooves", 110, "https://www.dropbox.com/scl/fi/igolg68oqqye1jux98gun/Nightshift_Focus_DeepWork_Grooves_30_110bpm_LowNELNrmlzd2_VBR5.mp3?rlkey=8ltx5jm4ufozl9ba1rouoykeo&st=ya9msn3i&raw=1"],
    ["Paralles", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/ds5rrra6pg6dzu1pxkgv1/Parallels_Focus_DeepWork_LoFi_30_90bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=7r8fw1ubeuseoge65kjhb2wek&st=mjiqgilm&raw=1"],
    ["Parasympathetic", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/jy3k0bfbuh2s3rovs8kzw/Parasympathetic_Focus_DeepWork_LoFi_30_90bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=8tszohbg7ssjcir0dffm504lm&st=cso2g7ye&raw=1"],
    ["Perfect Sights", "Focus", null, "https://www.dropbox.com/scl/fi/859xy7uasg7owtaz61bbn/Perfect-Sights.mp3?rlkey=ryfd296bwg4hxg94avrzbhqr7&st=66sdrrlx&raw=1"],
    ["Peridot", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/n18lthu20jqfjl3x46glc/Peridot_Focus_DeepWork_LoFi_30_90bpm_Nrmlzd2_VBR5.mp3?rlkey=k0mgni3c9bhtagjaa6fod7dgp&st=lncv702f&raw=1"],
    ["Prisms", "Lo-Fi", 84, "https://www.dropbox.com/scl/fi/dkbpgfwgtup389onoiafr/Prisms_Focus_DeepWork_LoFi_30_84bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=qoh5mfih5dk9ei6jo4gojqeqg&st=t5c2cira&raw=1"],
    ["Returning Purpose", "Grooves", 114, "https://www.dropbox.com/scl/fi/uaaomus7i1bfmlyr42wkz/ReturningPurpose_Focus_DeepWork_Grooves_30_114bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=bbay3daoq1h7o6e3y3hmxzva1&st=o1qkqkc8&raw=1"],
    ["Sacred Woods", "Lo-Fi", 86, "https://www.dropbox.com/scl/fi/wwq0dz0rjtygg73px346y/SacredWoods_Focus_DeepWork_Lofi_30_86bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=jjojtbrrwl2pt439qmcl9obz8&st=dfj0nq7p&raw=1"],
    ["Scattered Shapes", "Lo-Fi", 85, "https://www.dropbox.com/scl/fi/d3j3f3t7avx43g31kupcg/ScatteredShapes_Focus_DeepWork_LoFi_30_85bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=srx9vzsu6hdeohsriaad6a2zc&st=45mn7swk&raw=1"],
    ["Shifting Paradigms", "Focus", null, "https://www.dropbox.com/scl/fi/7pzojja740emo93wh76dn/Shifting-Paradigms.mp3?rlkey=nk88ov36uwsh7m6bgbsfzil7h&st=sxf5eett&raw=1"],
    ["Ships in the Night", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/hhbjwka8k0xgw1f5m4pky/Ships-in-the-Night-Deep-Work-Lofi-Focus-Chris-Session-4-90bpm_VBR5.mp3?rlkey=cs3h6urgyynmge3tddxc02dc8&st=oqjrl7mn&raw=1"],
    ["Smoke Machine", "Electronic", 130, "https://www.dropbox.com/scl/fi/gfq0ytkn2p3eg17r5omsj/SmokeMachine_Focus_DeepWork_Electronic_30_130BPM_MidNELNrmlzd2_VBR5.mp3?rlkey=xmp2rt3ty9kiaj9e92zvq6z49&st=yiugfz6d&raw=1"],
    ["Snow Day", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/dy478xvdo11hkvaooo4yh/Snow-Day-LoFi-Deep-Work-Focus-Conor-90bpm_Nrmlzd2_VBR5.mp3?rlkey=117qdk2uq7t4fr6b8i4ux2hut&st=c367xmyl&raw=1"],
    ["Soft Storm", "Electronic", 118, "https://www.dropbox.com/scl/fi/k87lw4667wca6dzbsshg2/SoftStorm_Focus_DeepWork_Electronic_30_118BPM_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=rkot3k9pnkgtqu5k3j8fq5oo5&st=gajnmpc7&raw=1"],
    ["Spica", "Lo-Fi", 86, "https://www.dropbox.com/scl/fi/wtwko9go3vcor4ok8sp4y/Spica_Focus_DeepWork_LoFi_30_86bpm_Nrmlzd2_VBR5.mp3?rlkey=ndi3sgq6xsijarvd6r1whvf0e&st=dt3ptewq&raw=1"],
    ["Spring Step", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/79d2p3513h2d785px7mw4/SpringStep_Focus_DeepWork_LoFi_30_90bpm_MedNEL_Nrmlzd2_VBR5.mp3?rlkey=i9dekpddittaxk6zared3zpnf&st=nlmucgif&raw=1"],
    ["Square One", "Lo-Fi", 80, "https://www.dropbox.com/scl/fi/05xkrvpiino4h2h59z8qc/SquareOne_Focus_DeepWork_LoFi_30_80bpm_Nrmlzd2_VBR5.mp3?rlkey=nn9uv5265fwvbk39u5d8cscul&st=twd407sr&raw=1"],
    ["Starseed", "Lo-Fi", 80, "https://www.dropbox.com/scl/fi/6hrujc6i15gjidzbxwrqu/Starseed_Focus_DeepWork_LoFi_30_80bpm_Nrmlzd2_VBR5.mp3?rlkey=cuxck4tob3gjrvc7b46xwud2a&st=bpotbagg&raw=1"],
    ["Steady State", "Grooves", 100, "https://www.dropbox.com/scl/fi/9r8w100ri5cegps35o1l7/SteadyState_Focus_DeepWork_Grooves_30_100bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=200hhq6njy7nslh6p90kxu52j&st=kqyi89bz&raw=1"],
    ["Substance", "Electronic", null, "https://www.dropbox.com/scl/fi/rewobwzy5t4e8y8a1ppkv/Substance-Chris-Electronic-Focus-Session-16_1.4_Nrmlzd2_VBR5.mp3?rlkey=8dssr2upxzk9vwfgn75ds9eh4&st=s9yhsbwf&raw=1"],
    ["Sunken Moon", "Grooves", 122, "https://www.dropbox.com/scl/fi/rw7pmxtninfyhwws2e4uj/Sunken-Moon-Grooves-Focus-Deep-Work-Conor-122bpm_Nrmlzd2_VBR5.mp3?rlkey=svumvj7ld1fksh35goq4no9j6&st=nl2u7o69&raw=1"],
    ["Supernova", "Focus", null, "https://www.dropbox.com/scl/fi/zu7qautj1vzsrf1s1rh3a/Supernova.mp3?rlkey=i3jt66ctp8zgi8s68vp5alkqs&st=mjmu0913&raw=1"],
    ["Switched On", "Lo-Fi", 85, "https://www.dropbox.com/scl/fi/nhff1fe7ihni8ckq5wr89/SwitchedOn_Focus_DeepWork_LoFi_30_85bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=ve3aw8alarlnvl4ccto04gwab&st=n1s23spa&raw=1"],
    ["Touchstone", "Lo-Fi", 90, "https://www.dropbox.com/scl/fi/jc7ad8fog5bc0ubim5ukk/Touchstone_Focus_DeepWork_LoFi_30_90bpm_LowNEL_Nrmlzd2_VBR5.mp3?rlkey=vlj7shoz0vl2ebikul4t3qkf3&st=o21z0cqi&raw=1"],
];

const COVERS = {
    deepWork: 'assets/covers/deep-work.jpg',
    lofi: 'assets/covers/lofi-sessions.jpg',
    ambient: 'assets/covers/ambient-space.jpg',
    night: 'assets/covers/night-drive.jpg',
    creative: 'assets/covers/creative-flow.jpg',
    coding: 'assets/covers/coding-focus.jpg'
};

const PRESETS = [15, 25, 50];
const DEFAULT_GOAL = 120;
const FAV_CHIP = '♥ Favoriten';

/* --------------------------------------------------------------------------
   2 · Helfer & einmalig erzeugte Formatter
   -------------------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));
const pad = (n) => String(n).padStart(2, '0');
const normalize = (str) => String(str).toLowerCase().replace(/[^a-z0-9äöüß]+/g, '');

const fmtClock = (seconds) => {
    seconds = Math.max(0, Math.round(seconds));
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
};

const fmtMinutes = (seconds) => {
    const m = Math.round(seconds / 60);
    if (m < 60) return `${m}`;
    const h = Math.floor(m / 60);
    const rest = m % 60;
    return rest ? `${h}:${pad(rest)}` : `${h}`;
};

let cachedDayKey = '';
let cachedDayStamp = 0;

const dayKey = (date) => {
    if (!date) {
        const now = Date.now();
        if (now - cachedDayStamp < 5000 && cachedDayKey) return cachedDayKey;
        const d = new Date(now);
        cachedDayKey = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
        cachedDayStamp = now;
        return cachedDayKey;
    }
    const d = date instanceof Date ? date : new Date(date);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const shiftDay = (offset) => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d;
};

/* Intl.DateTimeFormat einmalig erzeugen statt bei jedem Render/Schleifendurchlauf */
let FMT_LONG_DATE = null;
let FMT_WEEKDAY = null;
let FMT_CREATED = null;
try {
    FMT_LONG_DATE = new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' });
    FMT_WEEKDAY = new Intl.DateTimeFormat('de-DE', { weekday: 'short' });
    FMT_CREATED = new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'short', year: 'numeric' });
} catch (err) { /* Fallback greift unten */ }

const icon = (name, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#${name}"/></svg>`;

/* Direkte Inline-SVGs für dichte Listen (spart <use>-Shadow-DOM-Overhead) */
const ICONS = {
    play: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.4c0-.9 1-1.5 1.8-1l9 6.1c.8.5.8 1.6 0 2.1l-9 6.1c-.8.5-1.8-.1-1.8-1z" fill="currentColor"/></svg>',
    pause: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.6" y="4.5" width="3.6" height="15" rx="1.5" fill="currentColor"/><rect x="13.8" y="4.5" width="3.6" height="15" rx="1.5" fill="currentColor"/></svg>',
    heart: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.4-7.5-9.4A4.1 4.1 0 0 1 12 7.8a4.1 4.1 0 0 1 7.5 2.8c0 5-7.5 9.4-7.5 9.4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>',
    heartFill: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.5-4.4-7.5-9.4A4.1 4.1 0 0 1 12 7.8a4.1 4.1 0 0 1 7.5 2.8c0 5-7.5 9.4-7.5 9.4z" fill="currentColor"/></svg>',
    more: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><circle cx="5.5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="18.5" cy="12" r="1.6" fill="currentColor"/></svg>'
};

const heartIcon = (filled) => (filled ? ICONS.heartFill : ICONS.heart);

const hueFor = (str) => {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360;
    return h;
};

const gradientArt = (label) => {
    const hue = hueFor(label);
    return `<div class="grad-art" style="background:linear-gradient(150deg,hsl(${hue} 46% 34%),hsl(${(hue + 42) % 360} 38% 17%))">${esc(label.slice(0, 2).toUpperCase())}</div>`;
};

const favoritesArt = () => `<div class="grad-art" style="background:linear-gradient(150deg,#4a2c16,#1b130d)">${ICONS.heartFill}</div>`;

const THUMB_SIZES = { 96: '96', 200: '200@2x' };
const thumbFor = (src, size = 96) => {
    const match = /^(.*\/)covers\/([^/]+)\.jpg$/.exec(src);
    if (!match) return src;
    const [, prefix, name] = match;
    return `${prefix}covers/thumbs/${name}-${THUMB_SIZES[size] || size}.jpg`;
};

const artFor = (track) => {
    if (track.genre === 'Electronic' || track.genre === 'Techno') return COVERS.coding;
    if (track.genre === 'Cinematic') return COVERS.night;
    if (track.genre === 'Hip-Hop') return COVERS.creative;
    if (track.genre === 'Grooves') return (track.bpm || 90) > 105 ? COVERS.creative : COVERS.deepWork;
    if (track.genre === 'Lo-Fi') return (track.bpm || 90) >= 85 ? COVERS.lofi : COVERS.ambient;
    return COVERS.deepWork;
};

/* --------------------------------------------------------------------------
   3 · Daten & vorberechnete Suchindizes
   -------------------------------------------------------------------------- */
const TRACKS = TRACKS_RAW.map(([name, genre, bpm, src], index) => {
    const track = {
        id: index + 1,
        name,
        genre,
        bpm,
        src,
        cover: '',
        searchNorm: normalize(`${name} ${genre} ${bpm || ''}`),
        searchRaw: `${name} ${genre} ${bpm || ''}`.toLowerCase()
    };
    track.cover = artFor(track);
    return track;
});

const TRACK_BY_ID = new Map(TRACKS.map((t) => [t.id, t]));
const GENRES = [...new Set(TRACKS.map((t) => t.genre))].sort((a, b) => a.localeCompare(b, 'de'));

const sortedByBpm = (list) => [...list].sort((a, b) => {
    const ba = a.bpm || 90;
    const bb = b.bpm || 90;
    return ba - bb || a.name.localeCompare(b.name, 'de');
});

const TRACKS_ALPHA = [...TRACKS].sort((a, b) => a.name.localeCompare(b.name, 'de'));
const TRACKS_BPM = sortedByBpm(TRACKS);

const MIXES = [
    {
        id: 'deep-work',
        title: 'Deep Work',
        tagline: 'Der Fokus-Klassiker',
        cover: COVERS.deepWork,
        icon: 'i-target',
        desc: 'Der Kern von Brain Music: ruhige Grooves und tiefe Lo-Fi-Texturen, die den Fokus halten, ohne sich in den Vordergrund zu drängen.',
        pick: (t) => t.genre === 'Focus' || (t.genre === 'Grooves' && (t.bpm || 90) <= 105) || (t.genre === 'Lo-Fi' && (t.bpm || 90) >= 88)
    },
    {
        id: 'lofi-sessions',
        title: 'Lo-Fi Sessions',
        tagline: 'Warm & entspannt',
        cover: COVERS.lofi,
        icon: 'i-coffee',
        desc: 'Weiche Beats und warme Flächen. Die Sessions für lange Nachmittage, an denen die Arbeit einfach laufen soll.',
        pick: (t) => t.genre === 'Lo-Fi'
    },
    {
        id: 'ambient-space',
        title: 'Ambient Space',
        tagline: 'Weite & Stille',
        cover: COVERS.ambient,
        icon: 'i-moon',
        desc: 'Langsame, schwebende Klänge für Lesen, Nachdenken und die stillen Stunden am Rand des Tages.',
        pick: (t) => (t.genre === 'Lo-Fi' && (t.bpm || 90) < 85) || t.genre === 'Cinematic'
    },
    {
        id: 'night-drive',
        title: 'Night Drive',
        tagline: 'Für die späten Stunden',
        cover: COVERS.night,
        icon: 'i-waves',
        desc: 'Elektronische Texturen, die wie Scheinwerfer über nasse Straßen ziehen. Konzentration mit Nachdruck.',
        pick: (t) => t.genre === 'Electronic' || t.genre === 'Techno'
    },
    {
        id: 'creative-flow',
        title: 'Creative Flow',
        tagline: 'Ideen in Bewegung',
        cover: COVERS.creative,
        icon: 'i-sparkles',
        desc: 'Mehr Feder in den Beats für Brainstorming, Design und alles, wo Gedanken Tempo brauchen.',
        pick: (t) => (t.genre === 'Grooves' && (t.bpm || 90) > 105) || t.genre === 'Hip-Hop'
    },
    {
        id: 'pulse',
        title: 'Pulse',
        tagline: 'Tempo für den Flow',
        cover: COVERS.coding,
        icon: 'i-flame',
        desc: 'Schnellere Grooves und klare Elektronik für die letzte Stunde vor der Deadline — Fokus mit Puls.',
        pick: (t) => ((t.genre === 'Electronic' || t.genre === 'Techno' || t.genre === 'Grooves' || t.genre === 'Hip-Hop') && (t.bpm || 90) >= 114)
    }
];

MIXES.forEach((mix) => {
    mix.tracks = sortedByBpm(TRACKS.filter(mix.pick)).map((t) => t.id);
});
const MIX_BY_ID = new Map(MIXES.map((m) => [m.id, m]));

/* --------------------------------------------------------------------------
   4 · Persistenz & Selbstheilung alter Daten
   -------------------------------------------------------------------------- */
const LS = {
    playlists: 'bm.playlists.v1',
    likes: 'bm.likes.v1',
    settings: 'bm.settings.v1',
    stats: 'bm.stats.v1',
    durations: 'bm.durations.v1',
    recent: 'bm.recent.v1',
    timer: 'bm.timer.v1'
};

const read = (key, fallback) => {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
        return fallback;
    }
};

const write = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (err) { /* Speicher voll oder privat — ignorieren */ }
};

const settings = Object.assign({
    volume: 0.8,
    shuffle: false,
    repeat: 'off',
    goal: DEFAULT_GOAL,
    preset: 25
}, read(LS.settings, {}));

/* Frühere Versionen speicherten Ambient-Pegel (Klangraum) — der ist entfernt. */
delete settings.ambients;

const saveSettings = () => write(LS.settings, settings);

const rawLikes = read(LS.likes, []);
let liked = new Set((Array.isArray(rawLikes) ? rawLikes : []).filter((id) => TRACK_BY_ID.has(id)));
const rawDurations = read(LS.durations, {});
let durations = rawDurations && typeof rawDurations === 'object' && !Array.isArray(rawDurations) ? rawDurations : {};
const rawRecent = read(LS.recent, []);
let recent = (Array.isArray(rawRecent) ? rawRecent : []).filter((id) => TRACK_BY_ID.has(id));

const stats = Object.assign({ days: {}, sessions: 0, plays: {} }, read(LS.stats, {}) || {});

/* Korrupte Tageswerte aus dem früheren performance.now()-Timer-Bug bereinigen */
if (stats.days && typeof stats.days === 'object') {
    let fixed = false;
    for (const [k, v] of Object.entries(stats.days)) {
        const n = Number(v);
        if (!isFinite(n) || n < 0) {
            delete stats.days[k];
            fixed = true;
        } else if (n > 86400) {
            stats.days[k] = (settings.preset || 25) * 60;
            fixed = true;
        }
    }
    if (fixed) write(LS.stats, stats);
}

let playlists = read(LS.playlists, null);
if (!Array.isArray(playlists)) {
    const legacy = read('musicAppPlaylists', []);
    playlists = [];
    if (Array.isArray(legacy)) {
        legacy.forEach((pl, i) => {
            if (!pl || !pl.name) return;
            const ids = (pl.songs || [])
                .map((s) => TRACKS.find((t) => t.src === s.src || t.name === s.name))
                .filter(Boolean)
                .map((t) => t.id);
            playlists.push({
                id: `pl-${Date.now()}-${i}`,
                name: String(pl.name).slice(0, 60),
                trackIds: ids,
                createdAt: Date.now()
            });
        });
    }
    write(LS.playlists, playlists);
} else {
    playlists = playlists
        .filter((pl) => pl && typeof pl === 'object' && pl.id && pl.name)
        .map((pl) => ({
            id: String(pl.id),
            name: String(pl.name).slice(0, 60),
            trackIds: Array.isArray(pl.trackIds) ? pl.trackIds.filter((id) => TRACK_BY_ID.has(id)) : [],
            createdAt: Number(pl.createdAt) || Date.now()
        }));
}

const savePlaylists = () => write(LS.playlists, playlists);
const saveStats = () => write(LS.stats, stats);
const saveRecent = () => write(LS.recent, recent);

function resolveMix(id) {
    if (id === 'favorites') {
        const ids = [...liked].filter((tid) => TRACK_BY_ID.has(tid));
        return {
            id: 'favorites',
            title: 'Deine Favoriten',
            tagline: 'Mit Herz gespeichert',
            cover: ids.length ? TRACK_BY_ID.get(ids[0]).cover : COVERS.deepWork,
            icon: 'i-heart-fill',
            desc: 'Alle Titel, die du als Favorit gespeichert hast — direkt abspielbar als persönlicher Fokus-Mix.',
            tracks: ids
        };
    }
    return MIX_BY_ID.get(id) || null;
}

/* --------------------------------------------------------------------------
   5 · DOM-Referenzen & View-Cache
   -------------------------------------------------------------------------- */
const view = $('#view');
const viewEls = {
    home: $('#view-home'),
    collections: $('#view-collections'),
    library: $('#view-library'),
    stats: $('#view-stats'),
    detail: $('#view-detail')
};
const playerEl = $('#player');
const focusModeEl = $('#focusMode');
const miniEl = $('#mini');
const audio = $('#audio');
const toastRoot = $('#toastRoot');
const modalRoot = $('#modalRoot');
const navLinks = $$('[data-nav]');
const playerToggleBtns = $$('[data-player="toggle"]');
const playerLikeBtns = $$('#miniLike, #playerLike');

const dirtyViews = new Set(['home', 'collections', 'library', 'stats', 'detail']);
const scrollPositions = { home: 0, collections: 0, library: 0, stats: 0 };
let currentRouteKey = '';
let detailRenderedKey = '';

function markDirty(...names) {
    names.forEach((n) => dirtyViews.add(n));
}

/* --------------------------------------------------------------------------
   6 · Playback-Engine (0 ms Klick-Reaktion + intelligentes Preloading)
   -------------------------------------------------------------------------- */
const playback = {
    queue: [],
    index: -1,
    context: null,
    shuffle: !!settings.shuffle,
    repeat: settings.repeat || 'off',
    history: [],
    errors: 0
};

const currentTrack = () => {
    const id = playback.queue[playback.index];
    return id ? TRACK_BY_ID.get(id) : null;
};

const saveNowPlaying = () => {
    const t = currentTrack();
    if (!t) return;
    recent = [t.id, ...recent.filter((id) => id !== t.id)].slice(0, 12);
    saveRecent();
};

const registerPlay = (track) => {
    const count = (stats.plays[track.id] || 0) + 1;
    stats.plays[track.id] = count;
    saveStats();
    markDirty('stats');
    $$(`[data-track-plays="${track.id}"]`).forEach((el) => {
        el.textContent = `${count}×`;
    });
    if (route.name === 'stats') renderRoute(true, true);
};

/* Sekundäres Audio-Objekt wärmt Metadaten/Verbindung des Folgetitels vor,
   erst nachdem der aktuelle Stream stabil läuft. */
let preloadTimer = 0;
let preloader = null;
let preloadedSrc = '';

function scheduleNextPreload() {
    clearTimeout(preloadTimer);
    if (!navigator.onLine || playback.queue.length < 2 || playback.shuffle) return;
    const nextIdx = playback.index + 1 < playback.queue.length
        ? playback.index + 1
        : playback.repeat === 'all' ? 0 : -1;
    if (nextIdx < 0) return;
    const next = TRACK_BY_ID.get(playback.queue[nextIdx]);
    if (!next || next.src === preloadedSrc) return;

    preloadTimer = window.setTimeout(() => {
        if (audio.paused || !navigator.onLine) return;
        try {
            if (!preloader) {
                preloader = new Audio();
                preloader.preload = 'metadata';
                preloader.muted = true;
            }
            preloadedSrc = next.src;
            preloader.src = next.src;
        } catch (err) { /* optional */ }
    }, 4500);
}

function playContext(ids, startIndex = 0, context = {}) {
    const valid = ids.filter((id) => TRACK_BY_ID.has(id));
    if (!valid.length) {
        toast('Diese Sammlung enthält noch keine Titel.');
        return;
    }
    playback.queue = valid;
    playback.index = clamp(startIndex, 0, valid.length - 1);
    playback.context = context;
    playback.history = [];
    playback.errors = 0;
    loadCurrent(true);
}

function playQueueAt(index) {
    if (index < 0 || index >= playback.queue.length) return;
    playback.index = index;
    loadCurrent(true);
}

function updateTrackMeta(track) {
    saveNowPlaying();
    registerPlay(track);
    syncPlayer();
    renderQueueIfVisible();
    syncDocumentTitle();
    updateMediaSession(track);
}

function loadCurrent(autoplay) {
    const track = currentTrack();
    if (!track) return;

    clearTimeout(preloadTimer);
    if (autoplay) setBuffering(true);

    audio.src = track.src;
    audio.volume = settings.volume;

    if (autoplay) {
        const pending = audio.play();
        if (pending && pending.catch) {
            pending.catch((err) => {
                if (err && err.name === 'AbortError') return;
                setBuffering(false);
                if (err && err.name === 'NotAllowedError') {
                    toast('Wiedergabe vom Browser pausiert — bitte erneut tippen.');
                }
                syncPlayer();
            });
        }
    }

    updateTrackMeta(track);
}

function togglePlay() {
    if (!currentTrack()) {
        const mix = MIX_BY_ID.get('deep-work');
        playContext(mix.tracks, 0, { id: mix.id, label: mix.title, cover: mix.cover, type: 'mix' });
        return;
    }
    if (!audio.src) {
        loadCurrent(true);
        return;
    }
    if (audio.paused) {
        if (audio.readyState < 3) setBuffering(true);
        audio.play().catch((err) => {
            setBuffering(false);
            if (!err || err.name !== 'AbortError') toast('Wiedergabe blockiert.');
            syncPlayer();
        });
    } else {
        setBuffering(false);
        audio.pause();
    }
}

function nextTrack(auto = false) {
    if (!playback.queue.length) return;
    if (playback.shuffle) {
        if (playback.queue.length <= 1) {
            if (auto) {
                audio.currentTime = 0;
                audio.play().catch(() => {});
            }
            return;
        }
        let candidate = playback.index;
        while (candidate === playback.index) {
            candidate = Math.floor(Math.random() * playback.queue.length);
        }
        if (playback.index >= 0) playback.history.push(playback.index);
        playQueueAt(candidate);
        return;
    }
    if (playback.index < playback.queue.length - 1) {
        playback.history.push(playback.index);
        playQueueAt(playback.index + 1);
        return;
    }
    if (playback.repeat === 'all') {
        playback.history.push(playback.index);
        playQueueAt(0);
        return;
    }
    audio.pause();
    audio.currentTime = 0;
    setBuffering(false);
    if (auto) syncPlayer();
}

function prevTrack() {
    if (!currentTrack()) return;
    if (audio.currentTime > 3 || !playback.history.length) {
        audio.currentTime = 0;
        updateSeekUI();
        return;
    }
    const last = playback.history.pop();
    playQueueAt(last);
}

function seekTo(ratio) {
    if (!audio.duration || !isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = clamp(ratio, 0, 0.999) * audio.duration;
    if (audio.readyState < 3 && !audio.paused) setBuffering(true);
    updateSeekUI();
}

function setVolume(value) {
    const v = clamp(Number(value), 0, 1);
    settings.volume = v;
    audio.volume = v;
    if (audio.muted && v > 0) audio.muted = false;
    saveSettings();
    updateVolumeUI();
}

function toggleLike(id) {
    const track = TRACK_BY_ID.get(id) || currentTrack();
    if (!track) return;
    const isNowLiked = !liked.has(track.id);
    if (isNowLiked) liked.add(track.id);
    else liked.delete(track.id);

    write(LS.likes, [...liked]);
    syncLikeButtons(track.id);

    markDirty('collections');
    if (route.name !== 'home') markDirty('home');

    /* Favoriten-Chip in der Bibliothek live aktualisieren */
    const favChip = $(`[data-genre="${FAV_CHIP}"]`);
    if (favChip) {
        favChip.innerHTML = `${ICONS.heartFill} Favoriten${liked.size ? ` (${liked.size})` : ''}`;
    }
    if (libraryState.genre === FAV_CHIP && !dirtyViews.has('library')) {
        renderLibraryList();
    }
    if (route.name === 'collections') {
        renderRoute(true, true);
    } else if (route.name === 'detail' && route.param && route.param[0] === 'mix' && route.param[1] === 'favorites') {
        renderRoute(true, true);
    }
}

function syncLikeButtons(onlyTrackId) {
    const t = currentTrack();
    playerLikeBtns.forEach((btn) => {
        const on = !!(t && liked.has(t.id));
        btn.classList.toggle('is-liked', on);
        const use = btn.querySelector('use');
        if (use) use.setAttribute('href', on ? '#i-heart-fill' : '#i-heart');
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });

    const selector = onlyTrackId ? `[data-like-track="${onlyTrackId}"]` : '[data-like-track]';
    $$(selector).forEach((btn) => {
        const id = Number(btn.dataset.likeTrack);
        const on = liked.has(id);
        const wasOn = btn.classList.contains('is-liked');
        btn.classList.toggle('is-liked', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        if (wasOn !== on || !onlyTrackId) {
            btn.innerHTML = heartIcon(on);
        }
    });
}

function setBuffering(on) {
    document.body.classList.toggle('is-buffering', !!on);
}

/* Gezieltes O(1)-DOM-Update: berührt nur die alte und die neue aktive Zeile */
function syncCurrentRows(t, playing) {
    const activeId = t ? String(t.id) : '';
    $$('.track-row.is-current').forEach((row) => {
        if (row.dataset.trackRow !== activeId) {
            row.classList.remove('is-current');
            const slot = row.querySelector('.track-play');
            if (slot && slot.dataset.mode !== 'play') {
                slot.dataset.mode = 'play';
                slot.innerHTML = ICONS.play;
            }
        }
    });
    if (!activeId) return;
    $$(`[data-track-row="${activeId}"]`).forEach((row) => {
        row.classList.add('is-current');
        const mode = playing ? 'pause' : 'play';
        const slot = row.querySelector('.track-play');
        if (slot && slot.dataset.mode !== mode) {
            slot.dataset.mode = mode;
            slot.innerHTML = mode === 'pause' ? ICONS.pause : ICONS.play;
        }
    });
}

/* Hält Play/Pause-Zustand auf Mood-Cards, Collection-Cards und Detail-Hero synchron */
function syncContextCards(playing) {
    const ctx = playback.context;
    const activeMix = ctx && ctx.type === 'mix' ? String(ctx.id) : '';
    const activePl = ctx && ctx.type === 'playlist' ? String(ctx.id) : '';

    $$('[data-mix-card]').forEach((card) => {
        const match = card.dataset.mixCard === activeMix;
        const activePlay = match && playing;
        card.classList.toggle('is-playing-ctx', match);
        const btn = card.querySelector('[data-action="play-mix"]');
        if (btn) {
            const use = btn.querySelector('use');
            if (use) use.setAttribute('href', activePlay ? '#i-pause' : '#i-play');
            btn.setAttribute('aria-label', `${card.dataset.mixTitle || 'Sammlung'} ${activePlay ? 'pausieren' : 'abspielen'}`);
        }
    });

    $$('[data-playlist-card]').forEach((card) => {
        const match = card.dataset.playlistCard === activePl;
        const activePlay = match && playing;
        card.classList.toggle('is-playing-ctx', match);
        const btn = card.querySelector('[data-action="play-playlist"]');
        if (btn) {
            const use = btn.querySelector('use');
            if (use) use.setAttribute('href', activePlay ? '#i-pause' : '#i-play');
        }
    });

    const detailPlay = $('[data-detail-play]');
    if (detailPlay) {
        const dType = detailPlay.dataset.detailType;
        const dId = detailPlay.dataset.detailId;
        const isCurrentCtx = (dType === 'mix' && dId === activeMix) || (dType === 'playlist' && dId === activePl);
        const activePlay = isCurrentCtx && playing;
        const use = detailPlay.querySelector('use');
        const span = detailPlay.querySelector('span');
        if (use) use.setAttribute('href', activePlay ? '#i-pause' : '#i-play');
        if (span) span.textContent = activePlay ? 'Pausieren' : isCurrentCtx ? 'Weiter' : 'Abspielen';
    }
}

function syncPlayer() {
    const t = currentTrack();
    const playing = !!(t && !audio.paused);
    document.body.classList.toggle('is-playing', playing);
    playerEl.classList.toggle('playing', playing);

    playerToggleBtns.forEach((btn) => {
        const use = btn.querySelector('use');
        if (use) use.setAttribute('href', playing ? '#i-pause' : '#i-play');
        btn.setAttribute('aria-label', playing ? 'Pause' : 'Wiedergabe');
    });

    miniEl.hidden = !t;
    if (t) {
        const trackKey = String(t.id);
        $('#miniTitle').textContent = t.name;
        $('#miniSub').textContent = `${t.genre}${t.bpm ? ` · ${t.bpm} BPM` : ''}`;
        const miniArt = $('#miniArt');
        if (miniArt && miniArt.dataset.track !== trackKey) {
            setArt(miniArt, t.cover, { thumb: true });
            miniArt.dataset.track = trackKey;
        }
        $('#playerTitle').textContent = t.name;
        $('#playerArtist').textContent = `${t.genre}${t.bpm ? ` · ${t.bpm} BPM` : ''} · Brain Music`;
        const playerArt = $('#playerArt');
        if (playerArt && playerArt.dataset.track !== trackKey) {
            setArt(playerArt, t.cover);
            playerArt.dataset.track = trackKey;
            $('#playerBg').style.backgroundImage = `url("${thumbFor(t.cover, 200)}")`;
        }
        $('#playerContext').textContent = playback.context ? playback.context.label : 'Brain Music';

        const nowArt = $('#focusArt');
        if (nowArt && nowArt.dataset.track !== trackKey) {
            setArt(nowArt, t.cover, { thumb: true });
            nowArt.dataset.track = trackKey;
        }
        const nowTitle = $('#focusNowTitle');
        if (nowTitle) nowTitle.textContent = t.name;
        const nowWrap = $('#focusNow');
        if (nowWrap) nowWrap.hidden = false;

        syncLikeButtons(t.id);
    }

    syncCurrentRows(t, playing);
    syncContextCards(playing);

    const shuffleBtn = $('#playerShuffle');
    if (shuffleBtn) {
        shuffleBtn.classList.toggle('active', playback.shuffle);
        shuffleBtn.title = playback.shuffle ? 'Zufällige Reihenfolge an' : 'Zufällige Reihenfolge aus';
        shuffleBtn.setAttribute('aria-label', shuffleBtn.title);
    }
    const repeatBtn = $('#playerRepeat');
    if (repeatBtn) {
        repeatBtn.classList.toggle('active', playback.repeat !== 'off');
        repeatBtn.classList.toggle('is-one', playback.repeat === 'one');
        const labels = {
            off: 'Wiederholen: aus',
            all: 'Wiederholen: ganze Warteschlange',
            one: 'Wiederholen: dieser Titel'
        };
        repeatBtn.setAttribute('aria-label', labels[playback.repeat] || 'Wiederholen');
        repeatBtn.title = labels[playback.repeat] || '';
    }
    updateConnection();
}

function setArt(el, src, { thumb = false } = {}) {
    if (!el) return;
    if (thumb) {
        el.innerHTML = coverImg(src);
        return;
    }
    const two = thumbFor(src, 200);
    el.innerHTML = `<img src="${esc(src)}" srcset="${esc(two)} 200w, ${esc(src)} 900w" sizes="380px" alt="" loading="eager" decoding="sync">`;
}

function updateSeekUI() {
    const dur = audio.duration;
    const validDur = !!(dur && isFinite(dur) && dur > 0);
    const ratio = validDur ? clamp(audio.currentTime / dur, 0, 1) : 0;
    const pct = `${(ratio * 100).toFixed(2)}%`;

    const miniFill = $('#miniSeekFill');
    if (miniFill) miniFill.style.width = pct;

    if (playerEl.classList.contains('open')) {
        const fill = $('#playerSeekFill');
        const thumb = $('#playerSeekThumb');
        if (fill) fill.style.width = pct;
        if (thumb) thumb.style.left = pct;
        const now = $('#playerTimeNow');
        const total = $('#playerTimeTotal');
        if (now) now.textContent = fmtClock(audio.currentTime || 0);
        if (total) total.textContent = validDur ? fmtClock(dur) : '0:00';
        const seek = $('#playerSeek');
        if (seek) seek.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
    }
}

function updateVolumeUI() {
    const slider = $('#playerVolume');
    if (slider) {
        slider.value = String(settings.volume);
        slider.style.setProperty('--fill', `${settings.volume * 100}%`);
    }
    const mute = $('#playerMute');
    if (mute) {
        mute.querySelector('use')?.setAttribute('href', audio.muted || settings.volume === 0 ? '#i-muted' : '#i-volume');
    }
}

function updateConnection() {
    const dot = $('#connectionDot');
    const label = $('#connectionLabel');
    if (!dot || !label) return;
    const t = currentTrack();
    const playing = !!(t && !audio.paused);
    dot.classList.toggle('playing', playing);
    if (!navigator.onLine) {
        label.textContent = 'Offline · Timer lokal';
        return;
    }
    if (!t) label.textContent = 'Bereit für Deep Work';
    else if (document.body.classList.contains('is-buffering')) label.textContent = 'Verbinde Stream …';
    else if (playing) label.textContent = timer.state === 'running' ? 'Fokus läuft · Musik aktiv' : 'Musik läuft';
    else label.textContent = 'Pausiert';
}

let mediaHandlersBound = false;
function updateMediaSession(track) {
    if (!('mediaSession' in navigator) || !track) return;
    try {
        navigator.mediaSession.metadata = new MediaMetadata({
            title: track.name,
            artist: 'Brain Music',
            album: playback.context ? playback.context.label : 'Focus Studio',
            artwork: [{ src: new URL(track.cover, location.href).href, sizes: '900x900', type: 'image/jpeg' }]
        });
        if (!mediaHandlersBound) {
            mediaHandlersBound = true;
            navigator.mediaSession.setActionHandler('play', () => audio.play().catch(() => {}));
            navigator.mediaSession.setActionHandler('pause', () => audio.pause());
            navigator.mediaSession.setActionHandler('nexttrack', () => nextTrack());
            navigator.mediaSession.setActionHandler('previoustrack', () => prevTrack());
        }
    } catch (err) { /* nicht unterstützt */ }
}

/* --------------------------------------------------------------------------
   7 · Fokus-Timer (korrekte Wanduhr-Zeit & ressourcenschonender 250-ms-Takt)
   -------------------------------------------------------------------------- */
const timer = {
    duration: settings.preset * 60,
    remaining: settings.preset * 60,
    state: 'idle',
    endsAt: 0,
    lastSaved: 0,
    interval: null
};

const RING_C = 2 * Math.PI * 146;
const GOAL_C = 2 * Math.PI * 74;

function saveTimer() {
    if (timer.state === 'idle') {
        write(LS.timer, null);
        return;
    }
    write(LS.timer, {
        state: timer.state,
        duration: timer.duration,
        remaining: timer.state === 'running' ? Math.max(0, timer.endsAt - Date.now()) / 1000 : timer.remaining,
        endsAt: timer.endsAt
    });
}

function restoreTimer() {
    const saved = read(LS.timer, null);
    if (!saved || !saved.state) return false;
    const duration = clamp(Number(saved.duration) || timer.duration, 60, 14400);
    if (saved.state === 'running') {
        const endsAt = Number(saved.endsAt) || 0;
        const remaining = (endsAt - Date.now()) / 1000;
        if (remaining <= 0) {
            /* Session während Abwesenheit regulär beendet -> gutschreiben */
            const prevRemaining = clamp(Number(saved.remaining) || 0, 0, duration);
            if (prevRemaining > 0) recordFocus(prevRemaining, true);
            stats.sessions = (stats.sessions || 0) + 1;
            saveStats();
            timer.state = 'idle';
            timer.duration = duration;
            timer.remaining = duration;
            write(LS.timer, null);
            return false;
        }
        timer.duration = duration;
        timer.remaining = Math.min(duration, remaining);
        timer.state = 'running';
        timer.endsAt = endsAt;
        return true;
    }
    if (saved.state === 'paused') {
        timer.duration = duration;
        timer.remaining = clamp(Number(saved.remaining) || 0, 0, duration);
        timer.state = 'paused';
        return true;
    }
    if (saved.state === 'done') {
        timer.duration = duration;
        timer.remaining = 0;
        timer.state = 'done';
        return true;
    }
    return false;
}

function setPreset(minutes) {
    settings.preset = minutes;
    saveSettings();
    stopTimerLoop();
    timer.duration = minutes * 60;
    timer.remaining = minutes * 60;
    timer.state = 'idle';
    timer.endsAt = 0;
    write(LS.timer, null);
    renderTimer();
}

function timerToggle() {
    if (timer.state === 'running') pauseTimer();
    else if (timer.state === 'paused') resumeTimer();
    else if (timer.state === 'done') {
        resetTimer();
        startTimer();
    } else {
        startTimer();
    }
}

function startTimer() {
    if (!currentTrack()) {
        const mix = MIX_BY_ID.get('deep-work');
        playContext(mix.tracks, 0, { id: mix.id, label: mix.title, cover: mix.cover, type: 'mix' });
    } else if (audio.paused) {
        togglePlay();
    }
    timer.state = 'running';
    timer.endsAt = Date.now() + timer.remaining * 1000;
    saveTimer();
    startTimerLoop();
    renderTimer();
    updateConnection();
}

function pauseTimer() {
    if (timer.state === 'running') {
        timer.remaining = Math.max(0, (timer.endsAt - Date.now()) / 1000);
    }
    timer.state = 'paused';
    stopTimerLoop();
    saveTimer();
    saveStats();
    renderTimer();
    updateStatsSurfaces();
}

function resumeTimer() {
    timer.state = 'running';
    timer.endsAt = Date.now() + timer.remaining * 1000;
    saveTimer();
    startTimerLoop();
    renderTimer();
    updateConnection();
}

function resetTimer() {
    stopTimerLoop();
    timer.state = 'idle';
    timer.remaining = timer.duration;
    timer.endsAt = 0;
    write(LS.timer, null);
    renderTimer();
    updateStatsSurfaces();
}

function startTimerLoop() {
    stopTimerLoop();
    let previous = Math.max(0, (timer.endsAt - Date.now()) / 1000);
    let lastWholeSecond = -1;
    let lastStatsAt = Date.now();

    const tick = () => {
        if (timer.state !== 'running') return;
        const now = Date.now();
        const remaining = (timer.endsAt - now) / 1000;
        const delta = clamp(previous - remaining, 0, 3600);
        previous = remaining;
        timer.remaining = Math.max(0, remaining);

        if (delta > 0) recordFocus(delta);

        if (timer.remaining <= 0) {
            timer.remaining = 0;
            completeSession();
            return;
        }

        const whole = Math.ceil(timer.remaining);
        if (whole !== lastWholeSecond) {
            lastWholeSecond = whole;
            renderTimer();
            saveTimer();
        }
        if (now - lastStatsAt >= 10000) {
            lastStatsAt = now;
            updateStatsSurfaces();
        }
    };

    tick();
    timer.interval = window.setInterval(tick, 250);
}

function stopTimerLoop() {
    if (timer.interval) clearInterval(timer.interval);
    timer.interval = null;
}

function completeSession() {
    timer.state = 'done';
    stopTimerLoop();
    saveTimer();
    stats.sessions = (stats.sessions || 0) + 1;
    saveStats();
    markDirty('stats');
    renderTimer();
    chime();
    toast('Session abgeschlossen — stark! Zeit für eine Pause.', 'i-sparkles');
    updateStatsSurfaces();
    if (route.name === 'stats') renderRoute(true, true);
}

function recordFocus(seconds, forceSave = false) {
    if (!isFinite(seconds) || seconds <= 0) return;
    const key = dayKey();
    stats.days[key] = Math.min(86400, (stats.days[key] || 0) + seconds);
    timer.lastSaved += seconds;
    if (forceSave || timer.lastSaved >= 5) {
        saveStats();
        timer.lastSaved = 0;
        if (route.name !== 'stats') markDirty('stats');
    }
}

function todaySeconds() {
    return stats.days[dayKey()] || 0;
}

function weekSeconds() {
    let total = 0;
    for (let i = 0; i < 7; i++) total += stats.days[dayKey(shiftDay(-i))] || 0;
    return total;
}

function streakDays() {
    let streak = 0;
    for (let i = 0; i < 365; i++) {
        const sec = stats.days[dayKey(shiftDay(-i))] || 0;
        if (sec >= 60) streak++;
        else if (i === 0) continue;
        else break;
    }
    return streak;
}

const displayedTime = () => (timer.state === 'idle' ? timer.duration : timer.remaining);

function renderTimer() {
    const total = timer.duration || 1;
    const progress = clamp(1 - timer.remaining / total, 0, 1);
    const clockStr = fmtClock(displayedTime());

    const heroTime = $('#heroTime');
    if (heroTime) {
        heroTime.textContent = clockStr;
        heroTime.classList.toggle('running', timer.state === 'running');
    }
    const bar = $('#heroProgress');
    if (bar) bar.style.width = `${(progress * 100).toFixed(2)}%`;

    const start = $('#heroStart');
    if (start) {
        const label = start.querySelector('span');
        const use = start.querySelector('use');
        const text = timer.state === 'running' ? 'Pausieren' : timer.state === 'paused' ? 'Weiter' : timer.state === 'done' ? 'Neue Session' : 'Session starten';
        if (label) label.textContent = text;
        if (use) use.setAttribute('href', timer.state === 'running' ? '#i-pause' : '#i-play');
    }
    const chip = $('#heroStateChip');
    if (chip) {
        const map = { idle: 'Bereit', running: 'Läuft', paused: 'Pausiert', done: 'Abgeschlossen' };
        chip.textContent = map[timer.state] || 'Bereit';
        chip.classList.toggle('chip-accent', timer.state === 'running');
    }
    $$('[data-preset]').forEach((btn) => {
        btn.classList.toggle('active', Number(btn.dataset.preset) === settings.preset);
    });
    const progressEl = $('.hero-progress');
    if (progressEl) progressEl.setAttribute('aria-valuenow', String(Math.round(progress * 100)));

    syncFocusMode();
    syncTimerChip(clockStr);
    syncDocumentTitle();
}

let lastTitleText = '';
function syncDocumentTitle() {
    const t = currentTrack();
    let next = 'Brain Music — Focus Studio';
    if (timer.state === 'running' || timer.state === 'paused') {
        next = `${timer.state === 'running' ? '▶ ' : '⏸ '}${fmtClock(timer.remaining)}${t ? ` · ${t.name}` : ''} · Brain Music`;
    } else if (t) {
        next = `${t.name} · Brain Music`;
    }
    if (next !== lastTitleText) {
        lastTitleText = next;
        document.title = next;
    }
}

function syncTimerChip(clockStr) {
    const chip = $('#playerTimer');
    if (!chip) return;
    const active = timer.state === 'running' || timer.state === 'paused' || timer.state === 'done';
    chip.hidden = !active;
    if (active) {
        const value = $('#playerTimerValue');
        if (value) value.textContent = clockStr || fmtClock(displayedTime());
    }
}

function syncFocusMode() {
    if (!focusModeEl) return;
    const time = $('#focusTime');
    if (time) time.textContent = fmtClock(displayedTime());
    const ring = $('#focusRing');
    if (ring) {
        const progress = clamp(1 - timer.remaining / (timer.duration || 1), 0, 1);
        ring.style.strokeDashoffset = String(RING_C * (1 - progress));
    }
    const phase = $('#focusPhase');
    const hint = $('#focusHint');
    const action = $('#focusToggle');
    if (phase) {
        phase.textContent = timer.state === 'running' ? 'Fokus läuft' : timer.state === 'paused' ? 'Pausiert' : timer.state === 'done' ? 'Session beendet' : 'Fokus-Session';
    }
    if (hint) {
        hint.textContent = timer.state === 'running'
            ? 'Bleib dran. Du hast dir diese Zeit verdient.'
            : timer.state === 'paused'
                ? 'Kurze Pause — atme einmal durch.'
                : timer.state === 'done'
                    ? `${settings.preset} Minuten geschafft.`
                    : 'Bereit, wenn du es bist';
    }
    if (action) {
        const label = action.querySelector('span');
        const use = action.querySelector('use');
        const text = timer.state === 'running' ? 'Pausieren' : timer.state === 'paused' ? 'Fortsetzen' : timer.state === 'done' ? 'Neue Session' : 'Session starten';
        if (label) label.textContent = text;
        if (use) use.setAttribute('href', timer.state === 'running' ? '#i-pause' : '#i-play');
    }
    const playUse = $('#focusPlayUse');
    if (playUse) playUse.setAttribute('href', currentTrack() && !audio.paused ? '#i-pause' : '#i-play');
    focusModeEl.classList.toggle('is-running', timer.state === 'running');
}

function updateStatsSurfaces() {
    const today = todaySeconds();
    const todayMin = Math.round(today / 60);
    const week = weekSeconds();
    const streak = streakDays();
    const goal = settings.goal || DEFAULT_GOAL;
    const pct = clamp((today / 60) / goal * 100, 0, 100);
    const goalText = fmtMinutes(today);

    $$('[data-today-minutes]').forEach((el) => { el.textContent = goalText; });
    $$('[data-today-minutes-plain]').forEach((el) => { el.textContent = String(todayMin); });
    $$('[data-week-hours]').forEach((el) => { el.textContent = (week / 3600).toFixed(1); });
    $$('[data-week-minutes]').forEach((el) => { el.textContent = String(Math.round(week / 60)); });
    $$('[data-session-count]').forEach((el) => { el.textContent = String(stats.sessions || 0); });
    $$('[data-streak]').forEach((el) => { el.textContent = String(streak); });
    $$('[data-goal-value]').forEach((el) => { el.textContent = `${goal} Min`; });
    $$('[data-goal-label]').forEach((el) => { el.textContent = `Ziel: ${goal} Min`; });

    const sidebarFill = $('#sidebarGoalFill');
    if (sidebarFill) sidebarFill.style.width = `${pct}%`;
    const sidebarMinutes = $('#sidebarMinutes');
    if (sidebarMinutes) sidebarMinutes.textContent = String(todayMin);
    const sidebarGoal = $('#sidebarGoalLabel');
    if (sidebarGoal) sidebarGoal.textContent = `Ziel: ${goal} Min`;
    const streakPill = $('#sidebarStreak');
    if (streakPill) {
        const num = streakPill.querySelector('span');
        if (num) num.textContent = String(streak);
        streakPill.title = `${streak} Tage in Folge fokussiert`;
    }
    const goalBar = $('#goalRingBar');
    if (goalBar) goalBar.style.strokeDashoffset = String(GOAL_C * (1 - pct / 100));
    const goalPctLabel = $('#goalPercent');
    if (goalPctLabel) goalPctLabel.textContent = `${Math.round(pct)} %`;
    const goalRemain = $('#goalRemain');
    if (goalRemain) {
        const rest = Math.max(0, goal - todayMin);
        goalRemain.textContent = rest > 0 ? `Noch ${rest} Min bis zum Tagesziel` : 'Tagesziel erreicht';
    }
    const heroToday = $('#heroToday');
    if (heroToday) heroToday.textContent = String(todayMin);
    const heroSessions = $('#heroSessions');
    if (heroSessions) heroSessions.textContent = String(stats.sessions || 0);
    const heroStreak = $('#heroStreak');
    if (heroStreak) heroStreak.textContent = String(streak);
    updateConnection();
}

/* --------------------------------------------------------------------------
   8 · Modals, Popovers & Toasts
   -------------------------------------------------------------------------- */
function toast(message, iconName = 'i-check', ms = 2400) {
    if (!toastRoot) return;
    toastRoot.querySelectorAll('.toast').forEach((old) => old.remove());
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast-icon">${icon(iconName)}</span><span>${esc(message)}</span>`;
    toastRoot.appendChild(el);
    setTimeout(() => {
        el.classList.add('out');
        setTimeout(() => el.remove(), 240);
    }, ms);
}

let activePopover = null;
let activeMenuAnchor = null;

function closePopover() {
    if (activePopover) {
        activePopover.remove();
        activePopover = null;
    }
    if (activeMenuAnchor) {
        activeMenuAnchor.setAttribute('aria-expanded', 'false');
        activeMenuAnchor = null;
    }
}

function closeOverlays(except) {
    const overlay = modalRoot ? modalRoot.firstElementChild : null;
    if (overlay && overlay !== except) {
        overlay.remove();
        syncScrollLock();
    }
    if (activePopover && activePopover !== except) {
        closePopover();
    }
}

function openModal({ title, subtitle, body, footer, wide = false, onMount }) {
    closeOverlays();
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.innerHTML = `
        <div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
            <div class="modal-head">
                <div>
                    <h2>${esc(title)}</h2>
                    ${subtitle ? `<p>${esc(subtitle)}</p>` : ''}
                </div>
                <button class="icon-btn modal-close" data-modal-close aria-label="Schließen">${icon('i-close')}</button>
            </div>
            <div class="modal-body">${body || ''}</div>
            ${footer ? `<div class="modal-foot">${footer}</div>` : ''}
        </div>`;
    const dismiss = () => {
        overlay.remove();
        syncScrollLock();
    };
    overlay.addEventListener('click', (event) => {
        if (event.target === overlay || event.target.closest('[data-modal-close]')) dismiss();
    });
    modalRoot.appendChild(overlay);
    syncScrollLock();
    if (onMount) onMount(overlay, dismiss);
    const focusTarget = overlay.querySelector('.modal-body input, .modal-body [role="button"], .modal-foot .btn-primary');
    if (focusTarget) requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
    return overlay;
}

function confirmDialog({ title, message, confirmLabel = 'Löschen', onConfirm }) {
    openModal({
        title,
        subtitle: message,
        body: '',
        footer: `
            <button class="btn btn-quiet" data-modal-close>Abbrechen</button>
            <button class="btn btn-danger" data-confirm>${esc(confirmLabel)}</button>`,
        onMount(overlay, dismiss) {
            overlay.querySelector('[data-confirm]').addEventListener('click', () => {
                dismiss();
                onConfirm();
            });
        }
    });
}

function openMenu(anchor, items) {
    const expanded = anchor.getAttribute('aria-expanded') === 'true';
    closeOverlays();
    if (expanded) return;

    const pop = document.createElement('div');
    pop.className = 'popover';
    pop.innerHTML = items.map((item, i) => `
        <button class="option-row ${item.danger ? 'danger' : ''}" data-menu-item="${i}">
            ${icon(item.icon)}
            <span>${esc(item.label)}</span>
            ${item.small ? `<small>${esc(item.small)}</small>` : ''}
        </button>`).join('');
    pop.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-menu-item]');
        if (!btn) return;
        const item = items[Number(btn.dataset.menuItem)];
        closePopover();
        if (item && item.action) item.action();
    });
    document.body.appendChild(pop);
    anchor.setAttribute('aria-expanded', 'true');
    activePopover = pop;
    activeMenuAnchor = anchor;

    const rect = anchor.getBoundingClientRect();
    const popRect = pop.getBoundingClientRect();
    let top = rect.bottom + 8;
    let left = rect.right - popRect.width;
    if (top + popRect.height > window.innerHeight - 12) top = rect.top - popRect.height - 8;
    left = clamp(left, 12, window.innerWidth - popRect.width - 12);
    top = clamp(top, 12, window.innerHeight - popRect.height - 12);
    pop.style.top = `${top}px`;
    pop.style.left = `${left}px`;
}

/* --------------------------------------------------------------------------
   9 · Views (mit persistentem Context-Mapping & responsiven Covern)
   -------------------------------------------------------------------------- */
const route = { name: 'home', param: null };
const contexts = Object.create(null);
const BACK_META = {
    home: { href: '#/', label: 'Fokus' },
    collections: { href: '#/collections', label: 'Sammlungen' },
    library: { href: '#/library', label: 'Bibliothek' },
    stats: { href: '#/stats', label: 'Statistik' }
};
let lastPrimaryRoute = 'collections';
let detailOriginRoute = 'collections';

function navigate(hash, { smoothTop = false } = {}) {
    const target = hash || '#/';
    if (location.hash === target) {
        const changed = renderRoute(false, false);
        if (!changed) {
            if (smoothTop && typeof window.scrollTo === 'function') {
                try {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } catch (err) {
                    window.scrollTo(0, 0);
                }
            } else {
                window.scrollTo(0, 0);
            }
        }
        return;
    }
    history.pushState(null, '', target);
    renderRoute(false, false);
}

/* Gepinnte Thumbnail-Referenzen halten die kleinen Cover-Vorschaubilder (~40 KB gesamt)
   asynchron dekodiert im WebKit-MemoryCache, ohne den Main-Thread beim Start zu blockieren. */
const pinnedCoverImages = [];
const warmedFullCovers = new Set();

function warmFullCover(src) {
    if (!src || warmedFullCovers.has(src) || typeof Image === 'undefined') return;
    warmedFullCovers.add(src);
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
    if (typeof img.decode === 'function') img.decode().catch(() => {});
    pinnedCoverImages.push(img);
}

function warmCoverBitmaps() {
    if (pinnedCoverImages.length || typeof Image === 'undefined') return;
    for (const full of Object.values(COVERS)) {
        for (const url of [thumbFor(full, 96), thumbFor(full, 200), full]) {
            if (url === full) warmedFullCovers.add(full);
            const img = new Image();
            img.decoding = 'async';
            img.src = url;
            if (typeof img.decode === 'function') img.decode().catch(() => {});
            pinnedCoverImages.push(img);
        }
    }
}

const coverImg = (src, { card = false, sizes } = {}) => {
    const two = thumbFor(src, 200);
    if (card) {
        const width = sizes || '(max-width: 760px) 46vw, 320px';
        return `<img src="${esc(two)}" srcset="${esc(two)} 200w, ${esc(src)} 900w" sizes="${width}" alt="" loading="eager" decoding="sync">`;
    }
    const one = thumbFor(src, 96);
    const width = sizes || '52px';
    return `<img src="${esc(one)}" srcset="${esc(one)} 96w, ${esc(two)} 200w" sizes="${width}" alt="" loading="eager" decoding="async">`;
};

function playlistCover(pl, card = false) {
    const ids = pl.trackIds.filter((id) => TRACK_BY_ID.has(id));
    if (!ids.length) return gradientArt(pl.name);
    if (ids.length === 1) return coverImg(TRACK_BY_ID.get(ids[0]).cover, { card });
    const picks = ids.slice(0, 4).map((id) => TRACK_BY_ID.get(id).cover);
    while (picks.length < 4) picks.push(picks[picks.length - 1]);
    return `<div class="mosaic">${picks.map((src) => `<span>${coverImg(src)}</span>`).join('')}</div>`;
}

function mixMeta(mix) {
    const count = mix.tracks.length;
    const knownAll = count > 0 && mix.tracks.every((id) => durations[id]);
    if (knownAll) {
        const mins = Math.round(mix.tracks.reduce((sum, id) => sum + durations[id], 0) / 60);
        return `${count} Titel · ${mins} Min`;
    }
    return `${count} Titel`;
}

function trackRowHTML(track, index, ctxKey) {
    const curr = currentTrack();
    const isCurrent = !!(curr && curr.id === track.id);
    const isPlaying = isCurrent && !audio.paused;
    const dur = durations[track.id];
    const plays = stats.plays[track.id] || 0;
    const isLiked = liked.has(track.id);
    return `
        <div class="track-row ${isCurrent ? 'is-current' : ''}" data-track-row="${track.id}" data-ctx="${ctxKey}" data-index="${index}">
            <button class="track-index" data-action="play-track" data-ctx="${ctxKey}" data-index="${index}" aria-label="${esc(track.name)} abspielen">
                <span class="num">${pad(index + 1)}</span>
                <span class="track-play" data-mode="${isPlaying ? 'pause' : 'play'}">${isPlaying ? ICONS.pause : ICONS.play}</span>
            </button>
            <span class="track-art">${coverImg(track.cover)}</span>
            <span class="track-info">
                <span class="track-title">${esc(track.name)}</span>
                <span class="track-sub">${esc(track.genre)}${track.bpm ? `<span class="sep"></span>${track.bpm} BPM` : ''}</span>
            </span>
            <span class="track-bpm" data-track-plays="${track.id}">${plays ? `${plays}×` : ''}</span>
            <span class="track-dur" data-track-dur="${track.id}">${dur ? fmtClock(dur) : (track.bpm ? `${track.bpm} BPM` : '—')}</span>
            <button class="icon-btn track-like ${isLiked ? 'is-liked' : ''}" data-action="like" data-like-track="${track.id}" aria-label="Favorit" aria-pressed="${isLiked}">
                ${heartIcon(isLiked)}
            </button>
            <button class="icon-btn track-more" data-action="track-menu" data-track="${track.id}" data-ctx="${ctxKey}" data-menu-anchor aria-expanded="false" aria-label="Weitere Optionen">
                ${ICONS.more}
            </button>
        </div>`;
}

function trackListHTML(ids, ctx, ctxKey) {
    contexts[ctxKey] = ctx;
    if (!ids.length) {
        return `<div class="empty-state"><span class="empty-icon">${icon('i-music')}</span><b>Noch keine Titel</b><p>Füge dieser Sammlung Titel hinzu, um loszulegen.</p></div>`;
    }
    return `<div class="track-list" data-ctx="${ctxKey}">${ids.map((id, i) => trackRowHTML(TRACK_BY_ID.get(id), i, ctxKey)).join('')}</div>`;
}

function mixContext(mix) {
    return { ids: [...mix.tracks], label: mix.title, cover: mix.cover, type: 'mix', id: mix.id };
}

function playlistContext(pl) {
    return { ids: [...pl.trackIds], label: pl.name, cover: null, type: 'playlist', id: pl.id };
}

const dateLabel = () => (FMT_LONG_DATE ? FMT_LONG_DATE.format(new Date()) : '');

const greeting = () => {
    const h = new Date().getHours();
    if (h < 5) return 'Gute Nacht';
    if (h < 11) return 'Guten Morgen';
    if (h < 17) return 'Guten Tag';
    if (h < 22) return 'Guten Abend';
    return 'Gute Nacht';
};

function moodCardHTML(mix, featured) {
    const badge = featured
        ? `<span class="collection-badge">${icon('i-sparkles')} Empfohlen</span>`
        : '';
    return `
        <div class="mood-card" data-mix-card="${mix.id}" data-mix-title="${esc(mix.title)}">
            <a class="mood-card-link" href="#/mix/${mix.id}" aria-label="${esc(mix.title)} öffnen">
                ${coverImg(mix.cover, { card: true, sizes: '(max-width: 760px) 46vw, 360px' })}
                ${badge}
                <span class="mood-card-body">
                    <span class="mood-card-title">
                        <b>${esc(mix.title)}</b>
                        <span>${esc(mix.tagline)} · ${mix.tracks.length} Titel</span>
                    </span>
                </span>
            </a>
            <button class="mood-play" data-action="play-mix" data-mix="${mix.id}" aria-label="${esc(mix.title)} abspielen">${icon('i-play')}</button>
        </div>`;
}

function favoritesCardHTML() {
    if (!liked.size) return '';
    return `
        <div class="collection-card" data-mix-card="favorites" data-mix-title="Deine Favoriten">
            <div class="collection-art">
                <a class="cover-link" href="#/mix/favorites" aria-label="Deine Favoriten öffnen">${favoritesArt()}</a>
                <button class="collection-play" data-action="play-mix" data-mix="favorites" aria-label="Deine Favoriten abspielen">${icon('i-play')}</button>
            </div>
            <a class="collection-meta" href="#/mix/favorites">
                <b>Deine Favoriten</b>
                <span>${liked.size} Titel</span>
            </a>
        </div>`;
}

function collectionCardHTML(pl) {
    return `
        <div class="collection-card" data-playlist-card="${pl.id}">
            <div class="collection-art">
                <a class="cover-link" href="#/playlist/${pl.id}" aria-label="${esc(pl.name)} öffnen">${playlistCover(pl, true)}</a>
                <button class="collection-play" data-action="play-playlist" data-playlist="${pl.id}" aria-label="${esc(pl.name)} abspielen">${icon('i-play')}</button>
                <button class="icon-btn collection-more" data-action="playlist-menu" data-playlist="${pl.id}" data-menu-anchor aria-expanded="false" aria-label="Optionen für ${esc(pl.name)}">${icon('i-more')}</button>
            </div>
            <a class="collection-meta" href="#/playlist/${pl.id}">
                <b>${esc(pl.name)}</b>
                <span>${pl.trackIds.length} Titel</span>
            </a>
        </div>`;
}

function addCollectionCardHTML() {
    return `
        <div class="collection-card add-card">
            <button class="collection-art" data-action="new-playlist" aria-label="Neue Sammlung">
                <span class="add-plus">${icon('i-plus')}</span>
            </button>
            <div class="collection-meta">
                <b>Neue Sammlung</b>
                <span>Eigene Playlist erstellen</span>
            </div>
        </div>`;
}

/* ---------- Home ---------- */
function renderHome() {
    const goal = settings.goal || DEFAULT_GOAL;
    const today = todaySeconds();
    const pct = clamp((today / 60) / goal * 100, 0, 100);
    const favIds = [...liked].filter((id) => TRACK_BY_ID.has(id)).slice(0, 7);
    const recentIds = recent.filter((id) => TRACK_BY_ID.has(id)).slice(0, 7);
    const suggestions = TRACKS_BPM.filter((t) => !liked.has(t.id)).slice(0, 7).map((t) => t.id);
    const focusIds = favIds.length ? favIds : recentIds.length ? recentIds : suggestions;
    const focusTitle = favIds.length ? 'Deine Favoriten' : recentIds.length ? 'Zuletzt gehört' : 'Für dich';
    const focusMoreHref = favIds.length ? '#/mix/favorites' : '#/library';
    const focusMoreLabel = favIds.length && liked.size > 7 ? `Alle ${liked.size}` : 'Bibliothek';

    const mixCards = MIXES.map((mix, i) => moodCardHTML(mix, i === 0)).join('');
    const collections = favoritesCardHTML() + playlists.slice(0, 5).map(collectionCardHTML).join('') + addCollectionCardHTML();

    viewEls.home.innerHTML = `
        <div class="view-head">
            <div>
                <p class="eyebrow"><span class="dot"></span> ${esc(dateLabel())} · Focus Studio</p>
                <h1 class="display">${esc(greeting())}. <em>Zeit zu fokussieren.</em></h1>
                <p class="view-head-sub">Ein Timer, kuratierte Klänge und ein Player, der sich wie ein ruhiges Musik-Studio anfühlt.</p>
            </div>
        </div>

        <section class="focus-hero" aria-label="Fokus-Timer">
            <div class="focus-hero-main">
                <div class="hero-top">
                    <div class="presets" role="group" aria-label="Session-Länge">
                        ${PRESETS.map((m) => `<button class="preset ${settings.preset === m ? 'active' : ''}" data-action="preset" data-preset="${m}">${m} Min</button>`).join('')}
                    </div>
                    <button class="ghost-pill" data-action="open-focus">${icon('i-expand')}<span>Fokus-Modus</span></button>
                </div>
                <div class="hero-time-row">
                    <div class="hero-time ${timer.state === 'running' ? 'running' : ''}" id="heroTime">${fmtClock(displayedTime())}</div>
                    <div class="hero-meta">
                        <div class="hero-meta-item"><b id="heroToday">${Math.round(today / 60)}</b><span>Min heute</span></div>
                        <div class="hero-meta-div"></div>
                        <div class="hero-meta-item"><b id="heroSessions">${stats.sessions || 0}</b><span>Sessions</span></div>
                        <div class="hero-meta-div"></div>
                        <div class="hero-meta-item"><b id="heroStreak">${streakDays()}</b><span>Tage Serie</span></div>
                    </div>
                </div>
                <div class="hero-progress" role="progressbar" aria-label="Session-Fortschritt" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(clamp(100 - timer.remaining / (timer.duration || 1) * 100, 0, 100))}">
                    <div class="hero-progress-fill" id="heroProgress" style="width:${clamp(100 - timer.remaining / (timer.duration || 1) * 100, 0, 100)}%"></div>
                </div>
                <div class="hero-actions">
                    <button class="btn btn-primary btn-lg" data-action="timer-toggle" id="heroStart">
                        ${icon(timer.state === 'running' ? 'i-pause' : 'i-play')}
                        <span>${timer.state === 'running' ? 'Pausieren' : timer.state === 'paused' ? 'Weiter' : timer.state === 'done' ? 'Neue Session' : 'Session starten'}</span>
                    </button>
                    <button class="btn btn-ghost" data-action="timer-reset">${icon('i-rotate')} <span>Zurücksetzen</span></button>
                    <span class="chip ${timer.state === 'running' ? 'chip-accent' : ''}" id="heroStateChip">${({ idle: 'Bereit', running: 'Läuft', paused: 'Pausiert', done: 'Abgeschlossen' })[timer.state] || 'Bereit'}</span>
                </div>
            </div>
            <div class="focus-hero-side">
                <div class="goal-ring-wrap">
                    <svg class="goal-ring" viewBox="0 0 164 164" aria-hidden="true">
                        <defs>
                            <linearGradient id="goalGradient" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0" stop-color="#ffd9a6"/>
                                <stop offset="1" stop-color="#ff9938"/>
                            </linearGradient>
                        </defs>
                        <circle class="track" cx="82" cy="82" r="74"/>
                        <circle class="bar" id="goalRingBar" cx="82" cy="82" r="74" stroke-dasharray="${GOAL_C}" stroke-dashoffset="${GOAL_C * (1 - pct / 100)}"/>
                    </svg>
                    <span class="goal-ring-center">
                        <b id="goalPercent">${Math.round(pct)} %</b>
                        <span>Tagesziel</span>
                    </span>
                </div>
                <div class="side-stats">
                    <div class="side-stat">
                        <span class="side-stat-icon">${icon('i-target')}</span>
                        <span class="side-stat-text"><b data-today-minutes-plain>${Math.round(today / 60)}</b> <span>von ${goal} Min</span></span>
                    </div>
                    <div class="side-stat">
                        <span class="side-stat-icon">${icon('i-flame')}</span>
                        <span class="side-stat-text"><b data-streak>${streakDays()}</b> <span>Tage in Folge</span></span>
                    </div>
                </div>
            </div>
        </section>

        <section class="section">
            <div class="section-head">
                <h2>Stimmungen</h2>
                <a class="link-more" href="#/collections">Alle Sammlungen ${icon('i-arrow-right')}</a>
            </div>
            <div class="mood-grid">${mixCards}</div>
        </section>

        <section class="section">
            <div class="section-head">
                <h2>Deine Sammlungen</h2>
                <a class="link-more" href="#/collections">Verwalten ${icon('i-arrow-right')}</a>
            </div>
            <div class="collection-row">${collections}</div>
        </section>

        <section class="section" id="homeTracks">
            <div class="section-head">
                <h2>${focusTitle}</h2>
                <a class="link-more" href="${focusMoreHref}">${focusMoreLabel} ${icon('i-arrow-right')}</a>
            </div>
            ${trackListHTML(focusIds, { ids: focusIds, label: focusTitle, type: 'home' }, 'ctx-home')}
        </section>
    `;
}

/* ---------- Sammlungen ---------- */
function renderCollections() {
    viewEls.collections.innerHTML = `
        <div class="view-head">
            <div>
                <p class="eyebrow"><span class="dot"></span> Kuratiert vom Studio</p>
                <h1 class="display">Sammlungen für <em>jede Art von Fokus.</em></h1>
                <p class="view-head-sub">Sechs handverlesene Welten aus ${TRACKS.length} Titeln — und deine eigenen Playlists an einem Ort.</p>
            </div>
        </div>

        <section class="section" style="margin-top:0">
            <div class="section-head"><h2>Kuratiert</h2><span class="hint">${TRACKS.length} Titel · ${MIXES.length} Sammlungen</span></div>
            <div class="collection-row">
                ${MIXES.map((mix, i) => `
                    <div class="collection-card" data-mix-card="${mix.id}" data-mix-title="${esc(mix.title)}">
                        <div class="collection-art">
                            <a class="cover-link" href="#/mix/${mix.id}" aria-label="${esc(mix.title)} öffnen">${coverImg(mix.cover, { card: true, sizes: '(max-width: 760px) 46vw, 240px' })}</a>
                            ${i === 0 ? `<span class="collection-badge">${icon('i-sparkles')} Empfohlen</span>` : ''}
                            <button class="collection-play" data-action="play-mix" data-mix="${mix.id}" aria-label="${esc(mix.title)} abspielen">${icon('i-play')}</button>
                        </div>
                        <a class="collection-meta" href="#/mix/${mix.id}">
                            <b>${esc(mix.title)}</b>
                            <span>${mixMeta(mix)}</span>
                        </a>
                    </div>`).join('')}
            </div>
        </section>

        <section class="section">
            <div class="section-head"><h2>Deine Playlists</h2><span class="hint">${playlists.length} ${playlists.length === 1 ? 'Sammlung' : 'Sammlungen'}</span></div>
            <div class="collection-row">
                ${favoritesCardHTML()}
                ${playlists.map(collectionCardHTML).join('')}
                ${addCollectionCardHTML()}
            </div>
        </section>
    `;
}

/* ---------- Bibliothek ---------- */
const libraryState = { query: '', genre: 'Alle', sort: 'name' };

function renderLibrary() {
    const chips = ['Alle', FAV_CHIP, ...GENRES];
    const sortLabel = libraryState.sort === 'name' ? 'A–Z' : libraryState.sort === 'bpm' ? 'BPM' : 'Beliebt';

    viewEls.library.innerHTML = `
        <div class="view-head">
            <div>
                <p class="eyebrow"><span class="dot"></span> ${TRACKS.length} Titel</p>
                <h1 class="display">Die <em>Bibliothek.</em></h1>
                <p class="view-head-sub">Jeder Track ist für Konzentration gemacht. Suche, filtere und baue dir deinen eigenen Fokus-Mix.</p>
            </div>
        </div>

        <div class="toolbar">
            <label class="search-field ${libraryState.query ? 'has-value' : ''}" id="searchField">
                ${icon('i-search')}
                <input type="search" id="librarySearch" placeholder="Titel, Genre oder BPM suchen …" value="${esc(libraryState.query)}" aria-label="Bibliothek durchsuchen">
                <button class="search-clear" data-action="clear-search" aria-label="Suche löschen">${icon('i-close')}</button>
            </label>
            <div class="filter-chips">
                ${chips.map((g) => {
                    const isFav = g === FAV_CHIP;
                    const label = isFav ? `${ICONS.heartFill} Favoriten${liked.size ? ` (${liked.size})` : ''}` : esc(g);
                    return `<button class="filter-chip ${libraryState.genre === g ? 'active' : ''}" data-action="filter-genre" data-genre="${esc(g)}">${label}</button>`;
                }).join('')}
            </div>
            <button class="btn btn-quiet" id="librarySortBtn" data-action="sort-library">${icon('i-chart')} <span>${sortLabel}</span></button>
        </div>

        <p class="result-count" id="resultCount" style="margin:0 0 12px"></p>
        <div id="libraryList"></div>
    `;
    renderLibraryList();
}

function filteredTracks() {
    const rawQuery = libraryState.query.trim();
    const q = rawQuery ? normalize(rawQuery) : '';
    const qLoose = rawQuery.toLowerCase();
    const base = libraryState.sort === 'bpm' ? TRACKS_BPM : TRACKS_ALPHA;

    let list = base.filter((t) => {
        if (libraryState.genre === FAV_CHIP && !liked.has(t.id)) return false;
        if (libraryState.genre !== 'Alle' && libraryState.genre !== FAV_CHIP && t.genre !== libraryState.genre) return false;
        if (!q) return true;
        return t.searchNorm.includes(q) || t.searchRaw.includes(qLoose);
    });

    if (libraryState.sort === 'plays') {
        list = [...list].sort((a, b) => (stats.plays[b.id] || 0) - (stats.plays[a.id] || 0) || a.name.localeCompare(b.name, 'de'));
    }
    return list;
}

function renderLibraryList() {
    const listEl = $('#libraryList');
    const countEl = $('#resultCount');
    if (!listEl) return;
    const list = filteredTracks();
    if (countEl) {
        countEl.textContent = `${list.length} Titel${libraryState.genre !== 'Alle' ? ` · ${libraryState.genre}` : ''}`;
    }
    if (list.length === 0) {
        const emptyFav = libraryState.genre === FAV_CHIP && !libraryState.query;
        listEl.innerHTML = `<div class="empty-state">
            <span class="empty-icon">${icon(emptyFav ? 'i-heart' : 'i-search')}</span>
            <b>${emptyFav ? 'Noch keine Favoriten' : 'Nichts gefunden'}</b>
            <p>${emptyFav ? 'Markiere Titel mit dem Herz, um sie hier jederzeit griffbereit zu haben.' : 'Versuche einen anderen Begriff oder setze die Filter zurück.'}</p>
            <button class="btn btn-ghost" data-action="reset-library" style="margin-top:12px">Alle Titel anzeigen</button>
        </div>`;
        return;
    }
    const ids = list.map((t) => t.id);
    listEl.innerHTML = trackListHTML(ids, {
        ids,
        label: libraryState.genre === 'Alle' ? 'Bibliothek' : libraryState.genre,
        type: 'library'
    }, 'ctx-library');
}

/* ---------- Statistik ---------- */
function renderStats() {
    const today = todaySeconds();
    const todayMin = Math.round(today / 60);
    const goal = settings.goal || DEFAULT_GOAL;
    const pct = clamp((today / 60) / goal * 100, 0, 100);
    const week = weekSeconds();
    const weekAvg = week / 7;
    const streak = streakDays();

    const days = [];
    for (let i = 6; i >= 0; i--) {
        const date = shiftDay(-i);
        const key = dayKey(date);
        days.push({
            key,
            seconds: stats.days[key] || 0,
            label: FMT_WEEKDAY ? FMT_WEEKDAY.format(date).replace('.', '') : key.slice(-2),
            isToday: i === 0
        });
    }

    const peak = Math.max(600, ...days.map((d) => d.seconds));
    const stepMinutes = peak <= 3600 ? 30 : peak <= 7200 ? 60 : 120;
    const axisSeconds = Math.ceil(peak / 60 / stepMinutes) * stepMinutes * 60;

    const top = Object.entries(stats.plays || {})
        .map(([id, plays]) => ({ track: TRACK_BY_ID.get(Number(id)), plays }))
        .filter((x) => x.track && x.plays > 0)
        .sort((a, b) => b.plays - a.plays)
        .slice(0, 5);

    if (top.length) {
        contexts['ctx-top'] = {
            ids: top.map((x) => x.track.id),
            label: 'Meistgehört',
            type: 'stats'
        };
    }

    viewEls.stats.innerHTML = `
        <div class="view-head">
            <div>
                <p class="eyebrow"><span class="dot"></span> Dein Fortschritt</p>
                <h1 class="display">Konzentration, <em>die sich lohnt.</em></h1>
                <p class="view-head-sub">Jede Minute, die dein Timer läuft, wird hier zu deiner Fokus-Bilanz.</p>
            </div>
        </div>

        <div class="stat-cards">
            <div class="stat-card">
                <div class="stat-card-label">${icon('i-timer')} Heute</div>
                <div class="stat-card-value"><span data-today-minutes-plain>${todayMin}</span><small>Min</small></div>
                <div class="stat-card-foot">${pct >= 100 ? 'Tagesziel erreicht' : `Noch ${Math.max(0, goal - todayMin)} Min bis zum Ziel`}</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-label">${icon('i-target')} Wochenfokus</div>
                <div class="stat-card-value"><span data-week-hours>${(week / 3600).toFixed(1)}</span><small>Std</small></div>
                <div class="stat-card-foot">Ø ${Math.round(weekAvg / 60)} Min pro Tag</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-label">${icon('i-flame')} Serie</div>
                <div class="stat-card-value"><span data-streak>${streak}</span><small>Tage</small></div>
                <div class="stat-card-foot">${streak > 0 ? 'Bleib im Rhythmus' : 'Starte heute eine Serie'}</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-label">${icon('i-sparkles')} Sessions</div>
                <div class="stat-card-value"><span data-session-count>${stats.sessions || 0}</span><small>total</small></div>
                <div class="stat-card-foot">Abgeschlossene Fokus-Sessions</div>
            </div>
        </div>

        <div class="stats-grid">
            <div class="panel">
                <div class="panel-head">
                    <div>
                        <h2>Deine Woche</h2>
                        <p>Fokuszeit der letzten sieben Tage</p>
                    </div>
                    <span class="chip chip-accent">${Math.round(week / 60)} Min gesamt</span>
                </div>
                <div class="week-chart" role="img" aria-label="Fokuszeit der letzten sieben Tage">
                    ${days.map((d) => {
                        const h = d.seconds > 0 ? Math.max((d.seconds / axisSeconds) * 100, 4) : 2;
                        const mins = Math.round(d.seconds / 60);
                        return `<div class="week-col ${d.isToday ? 'today' : ''}">
                            <span class="week-value">${mins || ''}</span>
                            <div class="week-bar-track" title="${mins} Min"><div class="week-bar" style="height:${h}%"></div></div>
                            <span class="week-label">${esc(d.label)}</span>
                        </div>`;
                    }).join('')}
                </div>
                <div class="goal-editor">
                    <div>
                        <p>Tägliches Fokus-Ziel</p>
                        <p class="hint" id="goalRemain">${pct >= 100 ? 'Tagesziel erreicht' : `Noch ${Math.max(0, goal - todayMin)} Min bis zum Tagesziel`}</p>
                    </div>
                    <div class="stepper">
                        <button data-action="goal-step" data-step="-15" aria-label="Ziel verringern">${icon('i-minus')}</button>
                        <output data-goal-value>${goal} Min</output>
                        <button data-action="goal-step" data-step="15" aria-label="Ziel erhöhen">${icon('i-plus')}</button>
                    </div>
                </div>
            </div>

            <div class="panel">
                <div class="panel-head">
                    <div>
                        <h2>Meistgehört</h2>
                        <p>Tippen zum direkten Abspielen</p>
                    </div>
                </div>
                ${top.length ? `<div class="top-list">
                    ${top.map((row, i) => `
                        <button class="top-item" data-action="play-track" data-ctx="ctx-top" data-index="${i}">
                            <span class="top-rank">${i + 1}</span>
                            <span class="top-art">${coverImg(row.track.cover)}</span>
                            <span class="top-meta"><b>${esc(row.track.name)}</b><span>${esc(row.track.genre)}${row.track.bpm ? ` · ${row.track.bpm} BPM` : ''}</span></span>
                            <span class="top-count">${row.plays}×</span>
                        </button>`).join('')}
                </div>` : `<div class="empty-state" style="padding:36px 12px">
                    <span class="empty-icon">${icon('i-headphones')}</span>
                    <b>Noch keine Wiedergaben</b>
                    <p>Starte einen Mix — deine Statistik füllt sich von selbst.</p>
                </div>`}
            </div>
        </div>

        <div class="stats-foot">
            <span id="statsVersionLabel">Brain Music · Version ${APP_VERSION}</span>
            <button class="text-btn" data-action="check-update">Nach Update suchen</button>
        </div>

        <details class="diag">
            <summary>Start-Diagnose</summary>
            <pre id="diagOut">…</pre>
            <button class="text-btn" data-action="diag-copy">Diagnose kopieren</button>
        </details>

        <details class="diag">
            <summary>Sicherung</summary>
            <p class="diag-hint">Playlists, Favoriten und Statistik als Text sichern. Wichtig, bevor du die App vom Home-Bildschirm entfernst — iOS löscht dabei alle App-Daten.</p>
            <textarea id="backupArea" class="diag-area" spellcheck="false" autocomplete="off" placeholder="Hier erscheint deine Sicherung …"></textarea>
            <div class="diag-actions">
                <button class="text-btn" data-action="backup-export">Sicherung erstellen</button>
                <button class="text-btn" data-action="backup-import">Sicherung einspielen</button>
            </div>
        </details>
    `;

    fillDiagnostics();
}

/* ---------- Detail ---------- */
function syncDetailBackLink() {
    const backEl = viewEls.detail ? viewEls.detail.querySelector('.detail-back') : null;
    if (!backEl) return;
    const meta = BACK_META[lastPrimaryRoute] || BACK_META.collections;
    backEl.setAttribute('href', meta.href);
    backEl.innerHTML = `${icon('i-arrow-left')} ${esc(meta.label)}`;
}

function renderDetail(type, id) {
    const backMeta = BACK_META[lastPrimaryRoute] || BACK_META.collections;
    detailOriginRoute = lastPrimaryRoute;
    if (type === 'mix') {
        const mix = resolveMix(id);
        if (!mix) return renderNotFound();
        if (id !== 'favorites' && mix.cover) warmFullCover(mix.cover);
        const ids = mix.tracks;
        const heroArt = id === 'favorites'
            ? favoritesArt()
            : coverImg(mix.cover, { card: true, sizes: 'min(300px, 60vw)' });

        viewEls.detail.innerHTML = `
            <a class="detail-back" href="${backMeta.href}">${icon('i-arrow-left')} ${esc(backMeta.label)}</a>
            <div class="detail-hero">
                <div class="detail-cover">${heroArt}</div>
                <div class="detail-info">
                    <p class="eyebrow" style="margin-bottom:0">${icon(mix.icon)} ${id === 'favorites' ? 'Persönliche Auswahl' : 'Kuratierte Sammlung'}</p>
                    <h1>${esc(mix.title)}</h1>
                    <div class="detail-sub">
                        <span>${esc(mix.tagline)}</span><span class="sep"></span>
                        <span>${mixMeta(mix)}</span>
                    </div>
                    <p class="detail-desc">${esc(mix.desc)}</p>
                    ${ids.length ? `<div class="detail-actions">
                        <button class="btn btn-primary btn-lg" data-action="play-mix" data-mix="${mix.id}" data-detail-play data-detail-type="mix" data-detail-id="${mix.id}">${icon('i-play')} <span>Abspielen</span></button>
                        <button class="btn btn-ghost" data-action="shuffle-mix" data-mix="${mix.id}">${icon('i-shuffle')} Mischen</button>
                        <button class="btn btn-ghost" data-action="timer-start-preset" data-minutes="25" data-mix="${mix.id}">${icon('i-timer')} 25-Min-Session</button>
                    </div>` : ''}
                </div>
            </div>
            ${ids.length ? trackListHTML(ids, mixContext(mix), 'ctx-detail') : `
                <div class="empty-state">
                    <span class="empty-icon">${icon('i-heart')}</span>
                    <b>Noch keine Favoriten gespeichert</b>
                    <p>Markiere Titel in der Bibliothek mit einem Herz.</p>
                    <a class="btn btn-ghost" href="#/library" style="margin-top:12px">${icon('i-music')} Zur Bibliothek</a>
                </div>`}
        `;
    } else {
        const pl = playlists.find((p) => p.id === id);
        if (!pl) return renderNotFound();
        const ids = pl.trackIds.filter((tid) => TRACK_BY_ID.has(tid));
        const createdText = FMT_CREATED
            ? FMT_CREATED.format(new Date(pl.createdAt || Date.now()))
            : '';

        viewEls.detail.innerHTML = `
            <a class="detail-back" href="${backMeta.href}">${icon('i-arrow-left')} ${esc(backMeta.label)}</a>
            <div class="detail-hero">
                <div class="detail-cover">${playlistCover(pl, true)}</div>
                <div class="detail-info">
                    <p class="eyebrow" style="margin-bottom:0">${icon('i-stack')} Deine Playlist</p>
                    <h1>${esc(pl.name)}</h1>
                    <div class="detail-sub">
                        <span>${ids.length} Titel</span>
                        ${createdText ? `<span class="sep"></span><span>Erstellt am ${esc(createdText)}</span>` : ''}
                    </div>
                    <div class="detail-actions">
                        <button class="btn btn-primary btn-lg" data-action="play-playlist" data-playlist="${pl.id}" data-detail-play data-detail-type="playlist" data-detail-id="${pl.id}">${icon('i-play')} <span>Abspielen</span></button>
                        <button class="btn btn-ghost" data-action="shuffle-playlist" data-playlist="${pl.id}">${icon('i-shuffle')} Mischen</button>
                        <button class="btn btn-ghost" data-action="edit-playlist" data-playlist="${pl.id}">${icon('i-edit')} Bearbeiten</button>
                        <button class="icon-btn" data-action="playlist-menu" data-playlist="${pl.id}" data-menu-anchor aria-expanded="false" aria-label="Weitere Optionen">${icon('i-more')}</button>
                    </div>
                </div>
            </div>
            ${ids.length ? trackListHTML(ids, playlistContext(pl), 'ctx-detail') : `
                <div class="empty-state">
                    <span class="empty-icon">${icon('i-music')}</span>
                    <b>Diese Playlist ist noch leer</b>
                    <p>Füge Titel aus der Bibliothek hinzu, um deinen Mix zu bauen.</p>
                    <a class="btn btn-ghost" href="#/library" style="margin-top:12px">${icon('i-music')} Zur Bibliothek</a>
                </div>`}
        `;
    }
}

function renderNotFound() {
    viewEls.detail.innerHTML = `
        <div class="empty-state" style="padding:120px 20px">
            <span class="empty-icon">${icon('i-search')}</span>
            <b>Seite nicht gefunden</b>
            <p>Diese Sammlung existiert nicht (mehr).</p>
            <a class="btn btn-ghost" href="#/" style="margin-top:12px">Zurück zum Fokus</a>
        </div>`;
}

/* ---------- Router (gecachte Views, keine doppelten Renders) ---------- */
function parseHash() {
    const raw = (location.hash || '#/').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    if (!parts.length) return { name: 'home', param: null };
    if (parts[0] === 'mix' && parts[1]) return { name: 'detail', param: ['mix', parts[1]] };
    if (parts[0] === 'playlist' && parts[1]) return { name: 'detail', param: ['playlist', parts[1]] };
    if (['collections', 'library', 'stats'].includes(parts[0])) return { name: parts[0], param: null };
    return { name: 'home', param: null };
}

const TAB_ORDER = { home: 0, collections: 1, library: 2, stats: 3 };
let activeRouteAnim = null;

function prewarmTab(name) {
    if (!name || !(name in TAB_ORDER) || !dirtyViews.has(name) || !viewEls[name]) return;
    if (name === 'home') renderHome();
    else if (name === 'collections') renderCollections();
    else if (name === 'library') renderLibrary();
    else if (name === 'stats') renderStats();
    dirtyViews.delete(name);
    syncPlayer();
    updateStatsSurfaces();
}

function prewarmDetailHref(href) {
    if (!href || !viewEls.detail || route.name === 'detail') return;
    const raw = href.replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    if ((parts[0] !== 'mix' && parts[0] !== 'playlist') || !parts[1]) return;
    if (route.name in BACK_META) lastPrimaryRoute = route.name;
    const key = `detail:${parts[0]}:${parts[1]}`;
    if (detailRenderedKey === key && !dirtyViews.has('detail') && viewEls.detail.childElementCount > 0) {
        if (detailOriginRoute !== lastPrimaryRoute) {
            detailOriginRoute = lastPrimaryRoute;
            syncDetailBackLink();
        }
        return;
    }
    renderDetail(parts[0], parts[1]);
    detailRenderedKey = key;
    dirtyViews.delete('detail');
    syncPlayer();
}

function animateRouteGlide(targetEl, prevName, nextName) {
    if (!targetEl) return;
    if (activeRouteAnim) {
        try { activeRouteAnim.cancel(); } catch (err) { /* noop */ }
        activeRouteAnim = null;
    }

    let dx = 0;
    if (nextName === 'detail') {
        dx = 12;
    } else if (prevName === 'detail') {
        dx = -12;
    } else if (prevName in TAB_ORDER && nextName in TAB_ORDER && prevName !== nextName) {
        dx = TAB_ORDER[nextName] > TAB_ORDER[prevName] ? 7 : -7;
    }

    const reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    /* Wichtig für iOS WebKit: opacity bleibt IMMER 1 (niemals opacity: 0!).
       Für lange Listen (Bibliothek) animieren wir nur den sichtbaren Kopfbereich statt
       eines 5.000px großen GPU-Layers -> 0 ms Textur-Upload, 120 Hz flüssig. */
    const animNode = nextName === 'library' ? (targetEl.querySelector('.view-head') || targetEl) : targetEl;
    if (!reduceMotion && dx !== 0 && typeof animNode.animate === 'function') {
        try {
            activeRouteAnim = animNode.animate(
                [
                    { transform: `translate3d(${dx}px, 0, 0)` },
                    { transform: 'translate3d(0, 0, 0)' }
                ],
                { duration: 155, easing: 'cubic-bezier(0.32, 0.72, 0, 1)', fill: 'none' }
            );
            activeRouteAnim.onfinish = () => { activeRouteAnim = null; };
            return;
        } catch (err) { /* Fallback unten */ }
    }
}

function renderRoute(keepPosition = false, force = false) {
    const parsed = parseHash();
    const nextKey = parsed.param ? `${parsed.name}:${parsed.param.join(':')}` : parsed.name;
    const targetEl = viewEls[parsed.name];
    const isEmpty = !targetEl || targetEl.childElementCount === 0;

    if (nextKey === currentRouteKey && !force && !dirtyViews.has(parsed.name) && !isEmpty && targetEl && !targetEl.hidden) {
        return false;
    }

    const hadInitialRoute = !!currentRouteKey;
    const prevName = route.name;
    const savedScroll = Math.max(0, window.scrollY || 0);
    if (hadInitialRoute && prevName !== 'detail') {
        scrollPositions[prevName] = savedScroll;
        if (parsed.name === 'detail' && prevName in BACK_META) {
            lastPrimaryRoute = prevName;
        }
    }

    route.name = parsed.name;
    route.param = parsed.param;
    currentRouteKey = nextKey;

    updateNav();

    /* Erst Inhalt sicherstellen, dann sichtbar schalten — verhindert leere Container */
    let didRender = false;
    if (route.name === 'detail') {
        if (force || isEmpty || detailRenderedKey !== nextKey || dirtyViews.has('detail')) {
            renderDetail(route.param[0], route.param[1]);
            detailRenderedKey = nextKey;
            dirtyViews.delete('detail');
            didRender = true;
        } else if (detailOriginRoute !== lastPrimaryRoute) {
            detailOriginRoute = lastPrimaryRoute;
            syncDetailBackLink();
        }
    } else if (force || isEmpty || dirtyViews.has(route.name)) {
        if (route.name === 'home') renderHome();
        else if (route.name === 'collections') renderCollections();
        else if (route.name === 'library') renderLibrary();
        else if (route.name === 'stats') renderStats();
        dirtyViews.delete(route.name);
        didRender = true;
    }

    /* Nur aktiven View-Container sichtbar schalten */
    for (const [name, el] of Object.entries(viewEls)) {
        if (el) el.hidden = name !== route.name;
    }

    if (didRender) {
        syncPlayer();
        updateStatsSurfaces();
        if (route.name === 'home') renderTimer();
    }

    let targetScroll = 0;
    if (keepPosition) {
        targetScroll = savedScroll;
    } else if (route.name === 'detail') {
        targetScroll = 0;
    } else {
        targetScroll = scrollPositions[route.name] || 0;
    }

    /* Direkter Scroll-Wechsel ohne scrollHeight-Reflow-Thrashing */
    if (!keepPosition && (Math.abs(savedScroll - targetScroll) > 0 || targetScroll === 0)) {
        window.scrollTo(0, targetScroll);
    }

    if (hadInitialRoute && !keepPosition) {
        animateRouteGlide(targetEl, prevName, route.name);
    }
    return true;
}

function updateNav(overrideName) {
    const fallbackTab = lastPrimaryRoute in TAB_ORDER ? lastPrimaryRoute : 'collections';
    const navName = overrideName || (route.name === 'detail' ? fallbackTab : route.name);
    navLinks.forEach((el) => {
        el.classList.toggle('active', el.dataset.nav === navName);
    });
}

/* --------------------------------------------------------------------------
   10 · Player-Overlay, Scroll-Lock & effiziente Queue
   -------------------------------------------------------------------------- */
function syncScrollLock() {
    const anyOpen = playerEl.classList.contains('open')
        || focusModeEl.classList.contains('open')
        || !!(modalRoot && modalRoot.firstElementChild);
    document.documentElement.classList.toggle('overlay-open', anyOpen);
    document.body.classList.toggle('no-scroll', anyOpen);
}

let playerClosingTimer = 0;

function openPlayer() {
    if (!currentTrack()) return;
    clearTimeout(playerClosingTimer);
    playerEl.style.transform = '';
    playerEl.classList.remove('is-closing', 'is-dragging');
    playerEl.classList.add('open');
    playerEl.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    updateSeekUI();
    renderQueue();
}

function closePlayer() {
    if (!playerEl.classList.contains('open')) return;
    clearTimeout(playerClosingTimer);
    playerEl.style.transform = '';
    playerEl.classList.add('is-closing');
    playerEl.classList.remove('open', 'show-queue', 'is-dragging');
    playerEl.setAttribute('aria-hidden', 'true');
    syncScrollLock();
    playerClosingTimer = window.setTimeout(() => {
        playerEl.classList.remove('is-closing');
    }, 340);
}

let renderedQueueIds = '';

function renderQueue() {
    const list = $('#queueList');
    if (!list) return;
    if (!currentTrack()) {
        renderedQueueIds = '';
        list.innerHTML = '<div class="queue-empty">Noch keine Warteschlange.</div>';
        return;
    }
    const label = playback.context ? playback.context.label : 'Warteschlange';
    const head = $('.queue-head h2');
    if (head) head.textContent = label;

    const sig = playback.queue.join(',');
    if (sig !== renderedQueueIds) {
        renderedQueueIds = sig;
        list.innerHTML = playback.queue.map((id, i) => {
            const t = TRACK_BY_ID.get(id);
            if (!t) return '';
            const active = i === playback.index;
            return `<li>
                <button class="queue-item ${active ? 'is-current' : ''}" data-action="queue-jump" data-index="${i}">
                    <span class="queue-item-index">${active ? '▸' : pad(i + 1)}</span>
                    <span class="queue-item-art">${coverImg(t.cover)}</span>
                    <span class="queue-item-meta"><b>${esc(t.name)}</b><span>${esc(t.genre)}${t.bpm ? ` · ${t.bpm} BPM` : ''}</span></span>
                </button>
            </li>`;
        }).join('');
    } else {
        /* Gleiche Queue -> nur aktiven Index verschieben statt alle Knoten neu zu bauen */
        const prev = list.querySelector('.queue-item.is-current');
        if (prev) {
            prev.classList.remove('is-current');
            const prevIdx = Number(prev.dataset.index);
            const idxEl = prev.querySelector('.queue-item-index');
            if (idxEl) idxEl.textContent = pad(prevIdx + 1);
        }
        const curr = list.querySelector(`[data-index="${playback.index}"]`);
        if (curr) {
            curr.classList.add('is-current');
            const idxEl = curr.querySelector('.queue-item-index');
            if (idxEl) idxEl.textContent = '▸';
        }
    }

    requestAnimationFrame(() => {
        const current = list.querySelector('.is-current');
        if (current) current.scrollIntoView({ block: 'nearest' });
    });
}

function renderQueueIfVisible() {
    if (playerEl.classList.contains('open')) renderQueue();
}

function seekInit(el, useThumb) {
    const ratioFromEvent = (event) => {
        const rect = el.getBoundingClientRect();
        return clamp((event.clientX - rect.left) / (rect.width || 1), 0, 1);
    };
    el.addEventListener('pointerdown', (event) => {
        if (!audio.duration) return;
        el.classList.add('dragging');
        if (el.setPointerCapture) {
            try { el.setPointerCapture(event.pointerId); } catch (err) { /* noop */ }
        }
        const apply = (e) => {
            const r = ratioFromEvent(e);
            if (useThumb) {
                const pct = `${r * 100}%`;
                const fill = $('#playerSeekFill');
                const thumb = $('#playerSeekThumb');
                if (fill) fill.style.width = pct;
                if (thumb) thumb.style.left = pct;
            }
            seekTo(r);
        };
        apply(event);
        const up = () => {
            el.classList.remove('dragging');
            el.removeEventListener('pointermove', apply);
            el.removeEventListener('pointerup', up);
            el.removeEventListener('pointercancel', up);
        };
        el.addEventListener('pointermove', apply);
        el.addEventListener('pointerup', up);
        el.addEventListener('pointercancel', up);
    });
}

/* --------------------------------------------------------------------------
   11 · Playlist-Modals
   -------------------------------------------------------------------------- */
function playlistPickerMount(overlay, selectedIds) {
    const listEl = overlay.querySelector('#pickerList');
    const nameInput = overlay.querySelector('#playlistName');
    const countEl = overlay.querySelector('#pickCount');
    const selected = new Set(selectedIds);

    const updateCount = () => {
        if (countEl) countEl.innerHTML = `<b>${selected.size}</b> Titel ausgewählt`;
    };
    updateCount();

    listEl.innerHTML = TRACKS_ALPHA.map((t) => `
        <div class="pick-row ${selected.has(t.id) ? 'selected' : ''}" data-track="${t.id}" role="button" tabindex="0">
            <span class="pick-art">${coverImg(t.cover)}</span>
            <span class="pick-meta"><b>${esc(t.name)}</b><span>${esc(t.genre)}${t.bpm ? ` · ${t.bpm} BPM` : ''}</span></span>
            <span class="pick-box">${icon('i-check')}</span>
        </div>`).join('');

    const toggle = (row) => {
        const id = Number(row.dataset.track);
        if (selected.has(id)) {
            selected.delete(id);
            row.classList.remove('selected');
        } else {
            selected.add(id);
            row.classList.add('selected');
        }
        updateCount();
    };

    listEl.addEventListener('click', (event) => {
        const row = event.target.closest('.pick-row');
        if (row) toggle(row);
    });
    listEl.addEventListener('keydown', (event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return;
        const row = event.target.closest('.pick-row');
        if (row) {
            event.preventDefault();
            toggle(row);
        }
    });

    overlay.querySelector('[data-pick-filter]')?.addEventListener('input', (event) => {
        const q = normalize(event.target.value);
        overlay.querySelectorAll('.pick-row').forEach((row) => {
            const id = Number(row.dataset.track);
            const t = TRACK_BY_ID.get(id);
            row.style.display = !q || t.searchNorm.includes(q) ? '' : 'none';
        });
    });

    return { selected, nameInput };
}

function openPlaylistCreator(preselectedTrackId) {
    const selectedInit = preselectedTrackId ? [preselectedTrackId] : [];
    openModal({
        title: 'Neue Sammlung',
        subtitle: 'Gib ihr einen Namen und wähle die Titel, die dich in den Flow bringen.',
        wide: true,
        body: `
            <div class="field">
                <label for="playlistName">Name</label>
                <input id="playlistName" type="text" maxlength="60" placeholder="z. B. Sonntag Deep Work" autocomplete="off">
            </div>
            <div class="field" style="margin-top:22px">
                <label for="pickFilter">Titel</label>
                <div class="pick-hint">
                    <span id="pickCount"><b>${selectedInit.length}</b> Titel ausgewählt</span>
                    <input id="pickFilter" class="search-inline" data-pick-filter type="search" placeholder="Filtern …" aria-label="Titel filtern">
                </div>
                <div class="pick-list" id="pickerList"></div>
            </div>`,
        footer: `
            <span class="spacer">Leer lassen? Du kannst Titel später hinzufügen.</span>
            <button class="btn btn-quiet" data-modal-close>Abbrechen</button>
            <button class="btn btn-primary" data-save>Sammlung erstellen</button>`,
        onMount(overlay, dismiss) {
            const { selected, nameInput } = playlistPickerMount(overlay, selectedInit);
            overlay.querySelector('[data-save]').addEventListener('click', () => {
                const name = (nameInput.value || '').trim();
                if (!name) {
                    nameInput.focus();
                    nameInput.style.borderColor = 'var(--danger)';
                    setTimeout(() => { nameInput.style.borderColor = ''; }, 1400);
                    return;
                }
                const pl = {
                    id: `pl-${Date.now().toString(36)}`,
                    name: name.slice(0, 60),
                    trackIds: [...selected],
                    createdAt: Date.now()
                };
                playlists.push(pl);
                savePlaylists();
                markDirty('home', 'collections', 'detail');
                dismiss();
                navigate(`#/playlist/${pl.id}`);
            });
        }
    });
}

function openPlaylistEditor(plId) {
    const pl = playlists.find((p) => p.id === plId);
    if (!pl) return;
    openModal({
        title: 'Sammlung bearbeiten',
        subtitle: 'Name ändern oder Titel hinzufügen und entfernen.',
        wide: true,
        body: `
            <div class="field">
                <label for="playlistName">Name</label>
                <input id="playlistName" type="text" maxlength="60" value="${esc(pl.name)}" autocomplete="off">
            </div>
            <div class="field" style="margin-top:22px">
                <label for="pickFilter">Titel</label>
                <div class="pick-hint">
                    <span id="pickCount"></span>
                    <input id="pickFilter" class="search-inline" data-pick-filter type="search" placeholder="Filtern …" aria-label="Titel filtern">
                </div>
                <div class="pick-list" id="pickerList"></div>
            </div>`,
        footer: `
            <span class="spacer"></span>
            <button class="btn btn-quiet" data-modal-close>Abbrechen</button>
            <button class="btn btn-primary" data-save>Speichern</button>`,
        onMount(overlay, dismiss) {
            const { selected, nameInput } = playlistPickerMount(overlay, pl.trackIds);
            overlay.querySelector('[data-save]').addEventListener('click', () => {
                const name = (nameInput.value || '').trim();
                if (!name) {
                    nameInput.focus();
                    nameInput.style.borderColor = 'var(--danger)';
                    setTimeout(() => { nameInput.style.borderColor = ''; }, 1400);
                    return;
                }
                pl.name = name.slice(0, 60);
                pl.trackIds = [...selected];
                savePlaylists();
                markDirty('home', 'collections', 'detail');
                dismiss();
                renderRoute(true, true);
            });
        }
    });
}

function openAddToPlaylist(trackId) {
    const track = TRACK_BY_ID.get(trackId);
    if (!track) return;
    openModal({
        title: 'Zu Sammlung hinzufügen',
        subtitle: `„${track.name}“ zu einer deiner Playlists hinzufügen.`,
        body: playlists.length ? `<div class="option-list">
            ${playlists.map((pl) => {
                const has = pl.trackIds.includes(trackId);
                return `<button class="option-row" data-add="${pl.id}" ${has ? 'disabled style="opacity:.5"' : ''}>
                    ${icon('i-stack')}<span>${esc(pl.name)}</span><small>${has ? 'Bereits enthalten' : `${pl.trackIds.length} Titel`}</small>
                </button>`;
            }).join('')}
        </div>` : `<p class="hint" style="margin-bottom:6px">Du hast noch keine eigene Sammlung.</p>`,
        footer: `<button class="btn btn-ghost" data-modal-close>Schließen</button>
                 <button class="btn btn-primary" data-new>Neue Sammlung</button>`,
        onMount(overlay, dismiss) {
            overlay.querySelectorAll('[data-add]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const pl = playlists.find((p) => p.id === btn.dataset.add);
                    if (!pl || pl.trackIds.includes(trackId)) return;
                    pl.trackIds.push(trackId);
                    savePlaylists();
                    markDirty('home', 'collections', 'detail');
                    dismiss();
                    toast(`Zu „${pl.name}“ hinzugefügt`, 'i-check');
                    if (route.name === 'collections' || (route.name === 'detail' && route.param?.[1] === pl.id)) {
                        renderRoute(true, true);
                    }
                });
            });
            overlay.querySelector('[data-new]').addEventListener('click', () => {
                dismiss();
                openPlaylistCreator(trackId);
            });
        }
    });
}

/* --------------------------------------------------------------------------
   12 · Chime (sanfter Abschluss-Ton)
   -------------------------------------------------------------------------- */
let chimeCtx = null;

function chimeContext() {
    try {
        if (!chimeCtx) {
            const Ctx = window.AudioContext || window.webkitAudioContext;
            if (!Ctx) return null;
            chimeCtx = new Ctx();
        }
        if (chimeCtx.state === 'suspended') chimeCtx.resume();
        return chimeCtx;
    } catch (err) {
        return null;
    }
}

function chime() {
    try {
        const ctx = chimeContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        [523.25, 783.99, 1046.5].forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            gain.gain.setValueAtTime(0, now + i * 0.16);
            gain.gain.linearRampToValueAtTime(0.12, now + i * 0.16 + 0.02);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.16 + 2.4);
            osc.connect(gain).connect(ctx.destination);
            osc.start(now + i * 0.16);
            osc.stop(now + i * 0.16 + 2.6);
        });
    } catch (err) { /* Audio optional */ }
}

/* --------------------------------------------------------------------------
   · Start-Diagnose (zeigt, was iOS beim Kaltstart wirklich sieht)
   -------------------------------------------------------------------------- */
function startupDiagnostics() {
    const safe = (fn, fallback) => {
        try { return fn(); } catch (err) { return fallback; }
    };
    const mq = (query) => safe(() => (window.matchMedia(query).matches ? 'ja' : 'nein'), '?');
    const standalone = mq('(display-mode: standalone)') === 'ja' || navigator.standalone === true;
    const links = safe(() => Array.from(document.querySelectorAll('link[rel="apple-touch-startup-image"]')), []);
    const matching = links.filter((link) => {
        const media = link.getAttribute('media');
        return !media || safe(() => window.matchMedia(media).matches, false);
    });
    const dpr = safe(() => window.devicePixelRatio, 0);
    const screenW = safe(() => window.screen.width, 0);
    const screenH = safe(() => window.screen.height, 0);
    const firstMatch = matching.length ? matching[0].getAttribute('href') : '';
    const lastMatch = matching.length ? matching[matching.length - 1].getAttribute('href') : '';
    const lastMedia = matching.length ? matching[matching.length - 1].getAttribute('media') : '';
    const lastUrl = matching.length ? matching[matching.length - 1].href : '';
    const expected = `(device-width: ${screenW}px) and (device-height: ${screenH}px) and (-webkit-device-pixel-ratio: ${dpr})`;
    const ua = safe(() => navigator.userAgent, '');
    const iosMatch = /OS (\d+)[._](\d+)/.exec(ua);
    const ios = iosMatch ? `${iosMatch[1]}.${iosMatch[2]}` : 'kein iOS';
    const nav = safe(() => performance.getEntriesByType('navigation')[0], null) || {};
    const firstPaint = safe(() => (performance.getEntriesByName('first-paint')[0] || {}).startTime, 0);
    const ms = (value) => (value ? `${Math.round(value)} ms` : 'n/a');
    const revealAt = safe(() => window.__bmRevealAt, 0);
    const lines = [
        `Version: ${APP_VERSION}`,
        `Startmodus: ${standalone ? 'Home-Screen-App (standalone)' : 'Browser-Tab'}`,
        `iOS-Version: ${ios}`,
        `Fenster: ${safe(() => window.innerWidth, 0)}x${safe(() => window.innerHeight, 0)} CSS-px @${dpr}x`,
        `Bildschirm: ${screenW}x${screenH} CSS-px`,
        `Farbmodus: ${mq('(prefers-color-scheme: dark)') === 'ja' ? 'dunkel' : 'hell'}`,
        `Startbilder: ${links.length} verlinkt, ${matching.length} passen`,
        `Startbild 1. Treffer: ${firstMatch || 'KEINES - iOS zeigt hier Weiss'}`,
        `Startbild letzter Treffer: ${lastMatch || 'KEINES'}`,
        `Startbild-Media: ${lastMedia || '-'}`,
        `Startbild-URL: ${lastUrl || '-'}`,
        `Erwartete Query: ${expected}`,
        ...playbackDiagnostics(),
        `Seite geladen: ${ms(nav.domContentLoadedEventEnd)}`,
        `Erster Bildaufbau: ${ms(firstPaint)}`,
        `Vorhang weg: ${ms(revealAt)}`
    ];
    return lines.join('\n');
}

/* Belegt auf dem Gerät, ob die Wiedergabe-Anzeige überhaupt aktiv ist. */
function playbackDiagnostics() {
    const safe = (fn, fallback) => {
        try { return fn(); } catch (err) { return fallback; }
    };
    const mini = $('#mini');
    const bars = $$('.mini-meta .eq-bars i');
    const first = bars[0];
    const animation = first ? safe(() => window.getComputedStyle(first).animationName, '?') : '–';
    const duration = first ? safe(() => window.getComputedStyle(first).animationDuration, '?') : '–';
    const reduced = safe(() => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'ja' : 'nein'), '?');
    const miniRect = mini && !mini.hidden ? `${Math.round(mini.getBoundingClientRect().width)}x${Math.round(mini.getBoundingClientRect().height)}` : 'nicht sichtbar';
    return [
        `Wiedergabe: ${document.body.classList.contains('is-playing') ? 'läuft (is-playing gesetzt)' : 'pausiert'}`,
        `Mini-Player: ${miniRect}`,
        `Equalizer: ${bars.length} Balken, Animation ${animation} / ${duration}`,
        `Bewegung reduziert: ${reduced}`
    ];
}

function fillDiagnostics() {
    const out = $('#diagOut');
    if (!out) return;
    out.textContent = startupDiagnostics();
    if (!('caches' in window)) return;
    const add = (text) => { out.textContent += `\n${text}`; };
    try {
        caches.keys().then((keys) => {
            add(`Cache: ${keys.join(', ') || 'keine'}`);
            const controller = navigator.serviceWorker && navigator.serviceWorker.controller;
            add(`Service Worker: ${controller ? controller.scriptURL.split('/').pop() : 'inaktiv'}`);
        }).catch(() => add('Cache: nicht lesbar'));
    } catch (err) { add('Cache: nicht lesbar'); }
}

/* Sicherung: iOS löscht beim Entfernen einer Home-Screen-App alle Web-Daten.
   Deshalb lassen sich Playlists, Favoriten und Statistik als Text sichern. */
const BACKUP_KEYS = [LS.playlists, LS.likes, LS.settings, LS.stats, LS.durations, LS.recent, LS.timer];

function buildBackup() {
    const data = { app: 'brain-music', version: APP_VERSION, exportedAt: new Date().toISOString(), storage: {} };
    BACKUP_KEYS.forEach((key) => {
        try {
            const raw = localStorage.getItem(key);
            if (raw !== null) data.storage[key] = raw;
        } catch (err) { /* privater Modus */ }
    });
    return JSON.stringify(data);
}

function applyBackup(text) {
    let data;
    try {
        data = JSON.parse(text);
    } catch (err) {
        return 'Das ist kein gültiger Sicherungstext.';
    }
    if (!data || data.app !== 'brain-music' || !data.storage || typeof data.storage !== 'object') {
        return 'Das ist keine Brain-Music-Sicherung.';
    }
    let restored = 0;
    Object.keys(data.storage).forEach((key) => {
        if (!BACKUP_KEYS.includes(key)) return;
        const raw = data.storage[key];
        if (typeof raw !== 'string') return;
        try {
            JSON.parse(raw);
            localStorage.setItem(key, raw);
            restored++;
        } catch (err) { /* defekter Eintrag wird übersprungen */ }
    });
    return restored ? `Sicherung eingespielt (${restored} Bereiche). App wird neu geladen …` : 'Die Sicherung enthielt keine passenden Daten.';
}

/* --------------------------------------------------------------------------
   13 · Events & Aktionen
   -------------------------------------------------------------------------- */
function handleAction(action, el) {
    switch (action) {
        case 'play-mix': {
            const mix = resolveMix(el.dataset.mix);
            if (!mix || !mix.tracks.length) {
                toast('Diese Sammlung enthält noch keine Titel.');
                return;
            }
            const isSame = playback.context && playback.context.type === 'mix' && playback.context.id === mix.id;
            if (isSame && currentTrack()) {
                togglePlay();
                return;
            }
            playContext(mix.tracks, 0, mixContext(mix));
            return;
        }
        case 'shuffle-mix': {
            const mix = resolveMix(el.dataset.mix);
            if (!mix || !mix.tracks.length) return;
            playback.shuffle = true;
            settings.shuffle = true;
            saveSettings();
            playContext(mix.tracks, Math.floor(Math.random() * mix.tracks.length), mixContext(mix));
            return;
        }
        case 'play-playlist': {
            const pl = playlists.find((p) => p.id === el.dataset.playlist);
            if (!pl || !pl.trackIds.length) {
                toast('Diese Playlist ist noch leer.');
                return;
            }
            const isSame = playback.context && playback.context.type === 'playlist' && playback.context.id === pl.id;
            if (isSame && currentTrack()) {
                togglePlay();
                return;
            }
            playContext(pl.trackIds, 0, playlistContext(pl));
            return;
        }
        case 'shuffle-playlist': {
            const pl = playlists.find((p) => p.id === el.dataset.playlist);
            if (!pl || !pl.trackIds.length) {
                toast('Diese Playlist ist noch leer.');
                return;
            }
            playback.shuffle = true;
            settings.shuffle = true;
            saveSettings();
            playContext(pl.trackIds, Math.floor(Math.random() * pl.trackIds.length), playlistContext(pl));
            return;
        }
        case 'play-track': {
            const ctx = contexts[el.dataset.ctx];
            if (!ctx) return;
            const index = Number(el.dataset.index);
            if (currentTrack() && currentTrack().id === ctx.ids[index] && playback.context && playback.context.label === ctx.label) {
                togglePlay();
                return;
            }
            playContext(ctx.ids, index, { id: ctx.id, label: ctx.label, cover: ctx.cover, type: ctx.type });
            return;
        }
        case 'like':
            toggleLike(Number(el.dataset.likeTrack));
            return;
        case 'track-menu': {
            const track = TRACK_BY_ID.get(Number(el.dataset.track));
            if (!track) return;
            const ctxEntry = contexts[el.dataset.ctx];
            const items = [
                {
                    icon: 'i-play',
                    label: 'Jetzt abspielen',
                    action: () => {
                        if (ctxEntry && ctxEntry.ids.includes(track.id)) {
                            playContext(ctxEntry.ids, ctxEntry.ids.indexOf(track.id), { id: ctxEntry.id, label: ctxEntry.label, cover: ctxEntry.cover, type: ctxEntry.type });
                        } else {
                            playContext([track.id], 0, { label: track.name, cover: track.cover, type: 'single' });
                        }
                    }
                },
                {
                    icon: 'i-queue',
                    label: 'Als Nächstes',
                    small: 'Warteschlange',
                    action: () => {
                        if (!playback.queue.length || !currentTrack()) {
                            playContext([track.id], 0, { label: track.name, cover: track.cover, type: 'single' });
                            return;
                        }
                        const insertAt = clamp(playback.index + 1, 0, playback.queue.length);
                        playback.queue.splice(insertAt, 0, track.id);
                        renderedQueueIds = '';
                        renderQueueIfVisible();
                        scheduleNextPreload();
                        toast(`„${track.name}“ als Nächstes eingereiht`, 'i-queue');
                    }
                },
                {
                    icon: liked.has(track.id) ? 'i-heart-fill' : 'i-heart',
                    label: liked.has(track.id) ? 'Aus Favoriten entfernen' : 'Zu Favoriten',
                    action: () => toggleLike(track.id)
                },
                {
                    icon: 'i-stack',
                    label: 'Zu Sammlung hinzufügen',
                    action: () => openAddToPlaylist(track.id)
                }
            ];
            if (ctxEntry && ctxEntry.type === 'playlist' && ctxEntry.id) {
                const pl = playlists.find((p) => p.id === ctxEntry.id);
                if (pl) {
                    items.push({
                        icon: 'i-trash',
                        label: 'Aus Playlist entfernen',
                        danger: true,
                        action: () => {
                            pl.trackIds = pl.trackIds.filter((tid) => tid !== track.id);
                            savePlaylists();
                            markDirty('home', 'collections', 'detail');
                            renderRoute(true, true);
                        }
                    });
                }
            }
            openMenu(el, items);
            return;
        }
        case 'playlist-menu': {
            const pl = playlists.find((p) => p.id === el.dataset.playlist);
            if (!pl) return;
            openMenu(el, [
                {
                    icon: 'i-play',
                    label: 'Abspielen',
                    action: () => {
                        if (!pl.trackIds.length) return toast('Diese Playlist ist noch leer.');
                        playContext(pl.trackIds, 0, playlistContext(pl));
                    }
                },
                { icon: 'i-edit', label: 'Umbenennen & bearbeiten', action: () => openPlaylistEditor(pl.id) },
                { icon: 'i-arrow-up-right', label: 'Öffnen', action: () => navigate(`#/playlist/${pl.id}`) },
                {
                    icon: 'i-trash',
                    label: 'Playlist löschen',
                    danger: true,
                    action: () => {
                        confirmDialog({
                            title: 'Playlist löschen?',
                            message: `„${pl.name}“ wird dauerhaft entfernt. Die Titel bleiben in der Bibliothek.`,
                            onConfirm: () => {
                                playlists = playlists.filter((p) => p.id !== pl.id);
                                savePlaylists();
                                markDirty('home', 'collections', 'detail');
                                if (location.hash === `#/playlist/${pl.id}`) navigate('#/collections');
                                else renderRoute(true, true);
                            }
                        });
                    }
                }
            ]);
            return;
        }
        case 'new-playlist':
            openPlaylistCreator();
            return;
        case 'edit-playlist':
            openPlaylistEditor(el.dataset.playlist);
            return;
        case 'preset':
            setPreset(Number(el.dataset.preset));
            return;
        case 'timer-toggle':
            timerToggle();
            return;
        case 'timer-reset':
            resetTimer();
            return;
        case 'goal-step': {
            const step = Number(el.dataset.step);
            settings.goal = clamp((settings.goal || DEFAULT_GOAL) + step, 30, 480);
            saveSettings();
            updateStatsSurfaces();
            return;
        }
        case 'open-focus':
            openFocusMode();
            return;
        case 'backup-export': {
            const area = $('#backupArea');
            if (!area) return;
            const json = buildBackup();
            area.value = json;
            area.focus();
            area.select();
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(json)
                    .then(() => toast('Sicherung erstellt und kopiert', 'i-check'))
                    .catch(() => toast('Sicherung erstellt — bitte Text kopieren'));
            } else {
                toast('Sicherung erstellt — bitte Text kopieren');
            }
            return;
        }
        case 'backup-import': {
            const area = $('#backupArea');
            if (!area || !area.value.trim()) {
                toast('Bitte zuerst den Sicherungstext einfügen');
                return;
            }
            const message = applyBackup(area.value);
            toast(message, 'i-check');
            if (/neu geladen/.test(message)) window.setTimeout(() => location.reload(), 700);
            return;
        }
        case 'diag-copy': {
            const out = $('#diagOut');
            const text = out ? out.textContent : '';
            if (!text) return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text)
                    .then(() => toast('Diagnose kopiert', 'i-check'))
                    .catch(() => toast('Kopieren nicht möglich — bitte abfotografieren'));
            } else {
                toast('Kopieren nicht möglich — bitte abfotografieren');
            }
            return;
        }
        case 'check-update':
            if (window.bmCheckUpdate) window.bmCheckUpdate();
            return;
        case 'apply-update':
            takeUpdate(true);
            return;
        case 'queue-jump':
            playQueueAt(Number(el.dataset.index));
            return;
        case 'shuffle-queue': {
            if (playback.queue.length < 2) return;
            const currentId = playback.queue[playback.index];
            const rest = playback.queue.filter((_, i) => i !== playback.index);
            for (let i = rest.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [rest[i], rest[j]] = [rest[j], rest[i]];
            }
            playback.queue = currentId ? [currentId, ...rest] : rest;
            playback.index = 0;
            renderedQueueIds = '';
            renderQueue();
            scheduleNextPreload();
            return;
        }
        case 'queue-close':
            playerEl.classList.remove('show-queue');
            return;
        case 'clear-search': {
            libraryState.query = '';
            const input = $('#librarySearch');
            if (input) input.value = '';
            $('#searchField')?.classList.remove('has-value');
            renderLibraryList();
            return;
        }
        case 'filter-genre': {
            libraryState.genre = el.dataset.genre;
            $$('.filter-chip').forEach((c) => c.classList.toggle('active', c.dataset.genre === libraryState.genre));
            renderLibraryList();
            return;
        }
        case 'sort-library': {
            libraryState.sort = libraryState.sort === 'name' ? 'bpm' : libraryState.sort === 'bpm' ? 'plays' : 'name';
            const sortLabel = libraryState.sort === 'name' ? 'A–Z' : libraryState.sort === 'bpm' ? 'BPM' : 'Beliebt';
            const sortSpan = $('#librarySortBtn span');
            if (sortSpan) sortSpan.textContent = sortLabel;
            renderLibraryList();
            return;
        }
        case 'reset-library': {
            libraryState.query = '';
            libraryState.genre = 'Alle';
            const input = $('#librarySearch');
            if (input) input.value = '';
            $('#searchField')?.classList.remove('has-value');
            $$('.filter-chip').forEach((c) => c.classList.toggle('active', c.dataset.genre === 'Alle'));
            renderLibraryList();
            return;
        }
        case 'timer-start-preset': {
            const minutes = Number(el.dataset.minutes) || 25;
            const mix = el.dataset.mix ? resolveMix(el.dataset.mix) : null;
            setPreset(minutes);
            if (mix && mix.tracks.length) playContext(mix.tracks, 0, mixContext(mix));
            if (timer.state !== 'running') startTimer();
            return;
        }
        default:
    }
}

document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
        event.preventDefault();
        const action = actionEl.dataset.action;
        handleAction(action, actionEl);
        if (activePopover && action !== 'track-menu' && action !== 'playlist-menu') {
            closePopover();
        }
        return;
    }

    const row = event.target.closest('.track-row');
    if (row && !event.target.closest('button, a, input')) {
        const ctx = contexts[row.dataset.ctx];
        const index = Number(row.dataset.index);
        if (ctx && Number.isFinite(index)) {
            const trackId = ctx.ids[index];
            if (currentTrack() && currentTrack().id === trackId && playback.context && playback.context.label === ctx.label) {
                togglePlay();
            } else {
                playContext(ctx.ids, index, { id: ctx.id, label: ctx.label, cover: ctx.cover, type: ctx.type });
            }
        }
        return;
    }

    const focusAction = event.target.closest('[data-focus]');
    if (focusAction) {
        const action = focusAction.dataset.focus;
        if (action === 'exit') closeFocusMode();
        else if (action === 'toggle') timerToggle();
        else if (action === 'reset') resetTimer();
        return;
    }

    const playerAction = event.target.closest('[data-player]');
    if (playerAction) {
        const action = playerAction.dataset.player;
        if (action === 'toggle') togglePlay();
        else if (action === 'next') nextTrack();
        else if (action === 'prev') prevTrack();
        else if (action === 'like') {
            const t = currentTrack();
            if (t) toggleLike(t.id);
        } else if (action === 'expand') openPlayer();
        else if (action === 'close') closePlayer();
        else if (action === 'queue') playerEl.classList.toggle('show-queue');
        else if (action === 'shuffle') {
            playback.shuffle = !playback.shuffle;
            settings.shuffle = playback.shuffle;
            saveSettings();
            syncPlayer();
        } else if (action === 'repeat') {
            playback.repeat = playback.repeat === 'off' ? 'all' : playback.repeat === 'all' ? 'one' : 'off';
            settings.repeat = playback.repeat;
            saveSettings();
            syncPlayer();
        } else if (action === 'mute') {
            audio.muted = !audio.muted;
            updateVolumeUI();
        }
        return;
    }

    let navA = event.target.closest('a[href^="#/"]');
    if (!navA) {
        const card = event.target.closest('.collection-card:not(.add-card)');
        if (card) navA = card.querySelector('a[href^="#/"]');
    }
    if (navA && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && navA.target !== '_blank') {
        event.preventDefault();
        const href = navA.getAttribute('href') || '#/';
        if (fastNavConsumedEl && navA === fastNavConsumedEl) {
            fastNavConsumedEl = null;
            return;
        }
        fastNavConsumedEl = null;
        const sameActiveTab = !!(navA.dataset.nav && navA.dataset.nav === route.name);
        if (sameActiveTab) {
            scrollPositions[navA.dataset.nav] = 0;
        }
        closePlayer();
        closeOverlays();
        navigate(href, { smoothTop: sameActiveTab });
        return;
    }

    if (activePopover && !event.target.closest('.popover') && !event.target.closest('[data-menu-anchor]')) {
        closePopover();
    }
});

/* Native-App-Reaktivität:
   1) Tabbar & Sidebar reagieren bereits bei pointerdown (0 ms statt ~90 ms Warten auf pointerup/click).
   2) Hover/Berührung wärmt Tabs & Detail-Ansicht im Hintergrund vor. */
let fastNavConsumedEl = null;
let fastNavResetTimer = 0;

document.addEventListener('pointerdown', (event) => {
    if (event.button && event.button !== 0) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const tabLink = event.target.closest('.tabbar a[data-nav], .sidebar a[data-nav], .sidebar a.brand');
    if (tabLink) {
        const href = tabLink.getAttribute('href') || '#/';
        const sameActiveTab = !!(tabLink.dataset.nav && tabLink.dataset.nav === route.name);
        if (sameActiveTab) {
            scrollPositions[tabLink.dataset.nav] = 0;
        }
        fastNavConsumedEl = tabLink;
        clearTimeout(fastNavResetTimer);
        fastNavResetTimer = window.setTimeout(() => { fastNavConsumedEl = null; }, 800);
        closePlayer();
        closeOverlays();
        navigate(href, { smoothTop: sameActiveTab });
        return;
    }

    fastNavConsumedEl = null;

    if (event.target.closest('[data-action]')) return;
    let cardLink = event.target.closest('a[href^="#/mix/"], a[href^="#/playlist/"]');
    if (!cardLink) {
        const card = event.target.closest('.collection-card:not(.add-card)');
        if (card) cardLink = card.querySelector('a[href^="#/"]');
    }
    if (cardLink) {
        prewarmDetailHref(cardLink.getAttribute('href'));
    }
}, { passive: true });

document.addEventListener('pointerover', (event) => {
    const tabLink = event.target.closest('a[data-nav]');
    if (tabLink && tabLink.dataset.nav) {
        prewarmTab(tabLink.dataset.nav);
        return;
    }
    const cardLink = event.target.closest('a[href^="#/mix/"], a[href^="#/playlist/"]');
    if (cardLink) {
        prewarmDetailHref(cardLink.getAttribute('href'));
    }
}, { passive: true });

/* Links-Rand-Wischgeste (Edge-Swipe-Back) für Detail -> vorheriger Tab
   (funktioniert damit auch in der iOS Home-Screen-PWA, wo Safari-Swipe deaktiviert ist) */
let edgeSwipe = null;
window.addEventListener('touchstart', (event) => {
    if (route.name !== 'detail' || event.touches.length !== 1) {
        edgeSwipe = null;
        return;
    }
    if (document.documentElement.classList.contains('overlay-open') || (modalRoot && modalRoot.firstElementChild)) {
        edgeSwipe = null;
        return;
    }
    const t = event.touches[0];
    if (t.clientX <= 28) {
        edgeSwipe = { x: t.clientX, y: t.clientY, t: Date.now() };
    } else {
        edgeSwipe = null;
    }
}, { passive: true });

window.addEventListener('touchend', (event) => {
    if (!edgeSwipe || route.name !== 'detail' || !event.changedTouches.length) {
        edgeSwipe = null;
        return;
    }
    const t = event.changedTouches[0];
    const dx = t.clientX - edgeSwipe.x;
    const dy = Math.abs(t.clientY - edgeSwipe.y);
    const dt = Date.now() - edgeSwipe.t;
    edgeSwipe = null;
    if (dx >= 64 && dy <= dx * 0.65 && dt < 700) {
        const backMeta = BACK_META[lastPrimaryRoute] || BACK_META.collections;
        navigate(backMeta.href);
    }
}, { passive: true });

/* Native Sheet-Wischgeste auf dem Vollbild-Player (Swipe-Down zum Schließen + Cover-Swipe für Vor/Zurück) */
function initPlayerGestures() {
    if (!playerEl) return;
    let gesture = null;
    let dragRaf = 0;

    playerEl.addEventListener('touchstart', (event) => {
        if (!playerEl.classList.contains('open') || event.touches.length !== 1) {
            gesture = null;
            return;
        }
        if (event.target.closest('.seek, input[type="range"]')) {
            gesture = null;
            return;
        }
        const qList = event.target.closest('.queue-list');
        if (qList && qList.scrollTop > 2) {
            gesture = null;
            return;
        }
        const t = event.touches[0];
        gesture = {
            startX: t.clientX,
            startY: t.clientY,
            lastY: t.clientY,
            startAt: Date.now(),
            onArt: !!event.target.closest('.player-art-wrap'),
            mode: ''
        };
    }, { passive: true });

    playerEl.addEventListener('touchmove', (event) => {
        if (!gesture || event.touches.length !== 1) return;
        const t = event.touches[0];
        const dx = t.clientX - gesture.startX;
        const dy = t.clientY - gesture.startY;
        gesture.lastY = t.clientY;

        if (!gesture.mode) {
            if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
            if (dy > 0 && dy > Math.abs(dx) * 1.15 && !playerEl.classList.contains('show-queue')) {
                gesture.mode = 'sheet';
                playerEl.classList.add('is-dragging');
            } else if (gesture.onArt && Math.abs(dx) > Math.abs(dy) * 1.35) {
                gesture.mode = 'art';
            } else {
                gesture.mode = 'ignore';
            }
        }

        if (gesture.mode === 'sheet') {
            const offset = Math.max(0, dy);
            if (!dragRaf) {
                dragRaf = requestAnimationFrame(() => {
                    dragRaf = 0;
                    if (gesture && gesture.mode === 'sheet') {
                        playerEl.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
                    }
                });
            }
        }
    }, { passive: true });

    const finishGesture = (event) => {
        if (!gesture) return;
        if (dragRaf) {
            cancelAnimationFrame(dragRaf);
            dragRaf = 0;
        }
        const g = gesture;
        gesture = null;
        const touch = event.changedTouches && event.changedTouches[0];
        const endX = touch ? touch.clientX : g.startX;
        const endY = touch ? touch.clientY : g.lastY;
        const dx = endX - g.startX;
        const dy = endY - g.startY;
        const dt = Math.max(1, Date.now() - g.startAt);

        if (g.mode === 'sheet') {
            playerEl.classList.remove('is-dragging');
            const velocity = dy / dt;
            if (dy > 88 || (dy > 32 && velocity > 0.52)) {
                closePlayer();
            } else {
                playerEl.style.transform = '';
            }
        } else if (g.mode === 'art' && Math.abs(dx) > 54 && dt < 550) {
            if (dx < 0) nextTrack();
            else prevTrack();
        }
    };

    playerEl.addEventListener('touchend', finishGesture, { passive: true });
    playerEl.addEventListener('touchcancel', finishGesture, { passive: true });
}

let searchFrame = 0;
document.addEventListener('input', (event) => {
    const target = event.target;
    if (target.id === 'playerVolume') {
        target.style.setProperty('--fill', `${Number(target.value) * 100}%`);
        setVolume(Number(target.value));
        return;
    }
    if (target.id === 'librarySearch') {
        libraryState.query = target.value;
        $('#searchField')?.classList.toggle('has-value', !!target.value);
        if (searchFrame) cancelAnimationFrame(searchFrame);
        searchFrame = requestAnimationFrame(() => {
            searchFrame = 0;
            renderLibraryList();
        });
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if (activePopover) {
            closePopover();
            return;
        }
        if (modalRoot && modalRoot.firstElementChild) {
            modalRoot.firstElementChild.remove();
            syncScrollLock();
            return;
        }
        if (focusModeEl.classList.contains('open')) {
            closeFocusMode();
            return;
        }
        if (playerEl.classList.contains('open')) {
            closePlayer();
            return;
        }
    }
    const tag = (event.target.tagName || '').toLowerCase();
    const typing = tag === 'input' || tag === 'textarea' || event.target.isContentEditable;
    if (typing || event.target.closest('button, a, [role="button"], [role="slider"]')) return;
    if (event.code === 'Space') {
        event.preventDefault();
        togglePlay();
    } else if (event.key === 'ArrowRight' && event.shiftKey) {
        nextTrack();
    } else if (event.key === 'ArrowLeft' && event.shiftKey) {
        prevTrack();
    }
});

/* Audio-Events */
audio.addEventListener('play', () => {
    syncPlayer();
    syncFocusMode();
});
audio.addEventListener('pause', () => {
    setBuffering(false);
    syncPlayer();
    syncFocusMode();
    if (updatePending) takeUpdate(false);
});

let seekFrame = 0;
audio.addEventListener('timeupdate', () => {
    if (seekFrame) return;
    seekFrame = requestAnimationFrame(() => {
        seekFrame = 0;
        updateSeekUI();
    });
});

audio.addEventListener('loadedmetadata', () => {
    const t = currentTrack();
    if (t && audio.duration && isFinite(audio.duration) && audio.duration > 1) {
        const durSec = Math.round(audio.duration);
        durations[t.id] = durSec;
        write(LS.durations, durations);
        $$(`[data-track-dur="${t.id}"]`).forEach((el) => {
            el.textContent = fmtClock(durSec);
        });
    }
    updateSeekUI();
});

audio.addEventListener('ended', () => {
    playback.errors = 0;
    if (playback.repeat === 'one') {
        audio.currentTime = 0;
        audio.play().catch(() => {});
        return;
    }
    const atEnd = playback.index >= playback.queue.length - 1;
    if (atEnd && timer.state === 'running' && playback.queue.length > 1) {
        playback.history.push(playback.index);
        playQueueAt(0);
        return;
    }
    nextTrack(true);
});

audio.addEventListener('playing', () => {
    playback.errors = 0;
    setBuffering(false);
    updateConnection();
    scheduleNextPreload();
});
audio.addEventListener('canplay', () => {
    setBuffering(false);
    updateConnection();
});
audio.addEventListener('waiting', () => {
    if (!audio.paused) {
        setBuffering(true);
        updateConnection();
    }
});
audio.addEventListener('stalled', () => {
    if (!audio.paused && audio.readyState < 3) {
        setBuffering(true);
        updateConnection();
    }
});
audio.addEventListener('error', () => {
    const t = currentTrack();
    setBuffering(false);
    playback.errors = (playback.errors || 0) + 1;
    if (!navigator.onLine) {
        document.body.classList.remove('is-playing');
        updateConnection();
        toast('Du bist offline — die Musik pausiert, der Timer läuft weiter.', 'i-waves');
        return;
    }
    if (playback.errors <= 2) {
        toast(`„${t ? t.name : 'Titel'}“ nicht erreichbar — nächster Titel.`, 'i-waves');
        setTimeout(() => nextTrack(true), 500);
    } else {
        toast('Audio-Quelle nicht erreichbar. Prüfe deine Verbindung.', 'i-waves');
        audio.pause();
    }
});

miniEl.addEventListener('click', (event) => {
    if (event.target.closest('[data-player="toggle"], [data-player="like"], [data-player="prev"], [data-player="next"], .mini-seek')) return;
    openPlayer();
});

/* --------------------------------------------------------------------------
   14 · Fokus-Modus
   -------------------------------------------------------------------------- */
function openFocusMode() {
    focusModeEl.classList.add('open');
    focusModeEl.setAttribute('aria-hidden', 'false');
    syncScrollLock();
    syncFocusMode();
    if (!currentTrack()) {
        const hint = $('#focusHint');
        if (hint) hint.textContent = 'Tippe auf Start — die Musik beginnt mit dir.';
    }
}

function closeFocusMode() {
    if (!focusModeEl.classList.contains('open')) return;
    focusModeEl.classList.remove('open');
    focusModeEl.setAttribute('aria-hidden', 'true');
    syncScrollLock();
}

/* --------------------------------------------------------------------------
   15 · Updates (unterbricht niemals laufende Musik oder den App-Start)
   -------------------------------------------------------------------------- */
const APP_VERSION = '2026.11.30.14';
/* Muss zum VERSION-String in sw.js passen. Weicht er ab, läuft die Seite aus
   einem alten Cache — dann lädt die App sich einmal selbst neu. */
const SHELL_VERSION = 'brain-music-v28';
const UPDATE_CHECK_MS = 30 * 60 * 1000;
let updatePending = false;
let reloading = false;
let requestUpdateCheck = null;

function flushState() {
    try {
        saveSettings();
        write(LS.playlists, playlists);
        write(LS.likes, [...liked]);
        write(LS.stats, stats);
        write(LS.durations, durations);
        write(LS.recent, recent);
        saveTimer();
    } catch (err) { /* noop */ }
}

function showUpdateReady() {
    const pill = $('#updatePill');
    if (pill) pill.hidden = false;
    /* Auf dem iPhone ist die Sidebar ausgeblendet — der Banner ist dort der
       einzige sichtbare Weg zum Update. */
    const banner = $('#updateBanner');
    if (banner) banner.hidden = false;
    const statsLabel = $('#statsVersionLabel');
    if (statsLabel) statsLabel.textContent = 'Neue Version bereit — tippe rechts zum Laden';
}

function takeUpdate(manual = false) {
    if ((!updatePending && !manual) || reloading) return;
    /* Kein automatischer location.reload() mitten beim Start oder in der Sitzung
       (verhindert jedes Update-Reload-Flackern; der neue Cache greift beim nächsten Öffnen
       automatisch oder sofort per Tipp auf die dezente Update-Pille). */
    if (!manual) {
        showUpdateReady();
        return;
    }
    reloading = true;
    flushState();
    const banner = $('#updateBanner');
    if (banner) banner.hidden = true;
    location.reload();
}

window.bmCheckUpdate = async () => {
    if (!navigator.onLine) {
        toast('Offline — Update-Prüfung später', 'i-download');
        return;
    }
    if (updatePending) {
        takeUpdate(true);
        return;
    }
    if (requestUpdateCheck) {
        const found = await requestUpdateCheck();
        if (!found && !updatePending) {
            toast(`Brain Music ist aktuell (${APP_VERSION})`, 'i-check');
            return;
        }
        if (found) {
            /* Der neue Service Worker aktiviert sich sofort (skipWaiting/claim).
               Kurz warten, dann neu laden — sonst käme noch der alte Cache. */
            toast('Neue Version gefunden — wird geladen …', 'i-download', 1600);
            window.setTimeout(() => takeUpdate(true), 900);
        }
        return;
    }
    toast(`Brain Music ist aktuell (${APP_VERSION})`, 'i-check');
};

/* Vergleicht die laufende Seite mit der tatsächlich ausgelieferten Shell.
   Passt die Version nicht, läuft die Seite aus einem alten Cache — dann wird
   einmal neu geladen (pro Zielversion abgesichert, kein Reload-Loop). */
async function ensureFreshShell() {
    if (typeof fetch !== 'function' || !navigator.onLine) return;
    if (!('serviceWorker' in navigator)) return;
    let text = '';
    try {
        const res = await fetch(`sw.js?probe=${Date.now()}`, { cache: 'no-store' });
        if (!res || !res.ok) return;
        text = await res.text();
    } catch (err) {
        return;
    }
    const match = /VERSION\s*=\s*'([^']+)'/.exec(text);
    if (!match || match[1] === SHELL_VERSION) return;
    const key = `bm.shell.reload.${match[1]}`;
    let already = false;
    try { already = sessionStorage.getItem(key) === '1'; } catch (err) { /* privat */ }
    if (already) return;
    try { sessionStorage.setItem(key, '1'); } catch (err) { /* privat */ }
    try {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg) await reg.update();
    } catch (err) { /* noop */ }
    /* Während der Startvorhang steht, ist der Reload unsichtbar. */
    window.setTimeout(() => location.reload(), 900);
}

function setupUpdater() {
    const sw = navigator.serviceWorker;
    const hadController = !!sw.controller;
    let registration = null;
    let checking = false;

    const revalidateNow = () => {
        try {
            if (sw.controller) sw.controller.postMessage({ type: 'bm:revalidate' });
        } catch (err) { /* noop */ }
    };

    const requestUpdate = (version) => {
        if (!hadController) return;
        updatePending = true;

        /* Steht noch der Startvorhang, ist ein Reload unsichtbar: dann sofort
           auf die neue Fassung wechseln (einmal pro Version, per sessionStorage
           abgesichert), statt auf einen Tipp zu warten. */
        const booting = document.documentElement.classList.contains('is-booting');
        let applied = '';
        try { applied = sessionStorage.getItem('bm.update.applied') || ''; } catch (err) { /* privat */ }
        if (version && booting && applied !== version) {
            try { sessionStorage.setItem('bm.update.applied', version); } catch (err) { /* privat */ }
            takeUpdate(true);
            return;
        }

        showUpdateReady();
        takeUpdate(false);
    };

    const watch = (worker) => {
        if (!worker) return;
        const settle = () => {
            if (worker.state === 'activated') requestUpdate();
        };
        if (worker.state === 'activated') requestUpdate();
        worker.addEventListener('statechange', settle);
    };

    const check = async () => {
        if (!registration || checking || !navigator.onLine) return false;
        checking = true;
        try {
            await registration.update();
            if (registration.waiting) {
                requestUpdate();
                checking = false;
                return true;
            }
            if (registration.installing) {
                watch(registration.installing);
                checking = false;
                return true;
            }
        } catch (err) { /* offline */ }
        checking = false;
        return false;
    };

    requestUpdateCheck = check;

    sw.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'bm:update') requestUpdate(event.data.version);
    });
    sw.addEventListener('controllerchange', requestUpdate);

    (async () => {
        try {
            registration = await sw.register('sw.js', { updateViaCache: 'none' });
            watch(registration.installing || registration.waiting);
            if (registration.waiting) requestUpdate();

            window.setInterval(check, UPDATE_CHECK_MS);
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible') {
                    check();
                } else {
                    revalidateNow();
                }
            });
            window.addEventListener('pagehide', revalidateNow);
            window.addEventListener('online', check);
        } catch (err) { /* privat / file:// */ }
    })();
}

/* --------------------------------------------------------------------------
   16 · Start-Choreografie & Init (flackerfrei, 0 Canvas-Stall, sofort bereit)
   -------------------------------------------------------------------------- */
function scheduleIdle(task, fallbackMs = 120) {
    if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(task, { timeout: 600 });
    } else {
        window.setTimeout(task, fallbackMs);
    }
}

function scheduleStudioWarmup() {
    scheduleIdle(() => {
        warmCoverBitmaps();
        if (route.name !== 'collections' && dirtyViews.has('collections') && viewEls.collections) {
            renderCollections();
            dirtyViews.delete('collections');
        }
        scheduleIdle(() => {
            if (route.name !== 'library' && dirtyViews.has('library') && viewEls.library) {
                renderLibrary();
                dirtyViews.delete('library');
            }
            scheduleIdle(() => {
                if (route.name !== 'stats' && dirtyViews.has('stats') && viewEls.stats) {
                    renderStats();
                    dirtyViews.delete('stats');
                }
                syncPlayer();
                updateStatsSurfaces();
            }, 80);
        }, 80);
    }, 60);
}

function decodeActiveRouteAssets() {
    const tasks = [];
    if (document.fonts && typeof document.fonts.load === 'function') {
        tasks.push(
            document.fonts.load('400 15px Inter').catch(() => {}),
            document.fonts.load('500 46px Inter').catch(() => {}),
            document.fonts.load('600 15px Inter').catch(() => {}),
            document.fonts.load('italic 400 36px "Instrument Serif"').catch(() => {}),
            document.fonts.load('400 24px "Instrument Serif"').catch(() => {})
        );
        if (document.fonts.ready && typeof document.fonts.ready.then === 'function') {
            tasks.push(document.fonts.ready.catch(() => {}));
        }
    }

    const activeView = viewEls[route.name];
    if (activeView) {
        const imgs = activeView.querySelectorAll('img');
        imgs.forEach((img) => {
            if (typeof img.decode === 'function') {
                tasks.push(img.decode().catch(() => {}));
            } else if (!img.complete) {
                tasks.push(new Promise((resolve) => {
                    img.addEventListener('load', resolve, { once: true });
                    img.addEventListener('error', resolve, { once: true });
                }));
            }
        });
    }

    if (!tasks.length) return Promise.resolve();
    return Promise.all(tasks);
}

/* Start-Choreografie: ein ruhiger, konstanter Vorhang und ein weicher Cross-Fade
   in die App. Kurz und knapp:
   - Frühestens nach BOOT_MIN_MS ausblenden, damit der Vorhang nie „aufblitzt“.
   - Spätestens nach BOOT_MAX_MS ausblenden, damit ein langsames Netz/Font-Laden
     nie in einen harten Schnitt (oder den Notnagel-Timer) läuft.
   - Ausblenden über den GPU-Opacity-Layer (.36s), erst danach den Vorhang entfernen. */
const BOOT_MIN_MS = 520;
const BOOT_MAX_MS = 1600;
const BOOT_FADE_MS = 380;
let bootRevealed = false;

function revealStudio() {
    if (bootRevealed) return;
    const root = document.documentElement;
    const veil = $('#bootVeil') || $('#bootIntro');

    const handOver = () => {
        root.classList.remove('is-booting');
        scheduleStudioWarmup();
    };

    if (!veil || !root.classList.contains('is-booting')) {
        if (veil) veil.remove();
        handOver();
        return;
    }

    const startDissolve = () => {
        if (bootRevealed) return;
        bootRevealed = true;

        let removed = false;
        let fallbackTimer = 0;

        const finish = () => {
            if (removed) return;
            removed = true;
            try { window.__bmRevealAt = performance.now(); } catch (err) { /* noop */ }
            window.clearTimeout(fallbackTimer);
            if (veil.parentNode) veil.remove();
            handOver();
        };

        const onFadeEnd = (event) => {
            if (event.target === veil && event.propertyName === 'opacity') finish();
        };
        veil.addEventListener('transitionend', onFadeEnd);
        fallbackTimer = window.setTimeout(finish, BOOT_FADE_MS + 180);

        /* Ein rAF genügt: der Vorhanginhalt ist statisch und bereits gerastert,
           nur der Opacity-Layer wechselt — kein Layer-Realloc, kein Doppel-Paint. */
        const commitAndFade = () => veil.classList.add('is-leaving');
        if (typeof requestAnimationFrame === 'function') {
            requestAnimationFrame(commitAndFade);
        } else {
            commitAndFade();
        }
    };

    const delay = (ms) => new Promise((resolve) => window.setTimeout(resolve, ms));

    /* Erst wenn der Vorhang seine Mindestdauer hatte UND die Route bereit ist
       (oder die Obergrenze erreicht wurde), weich überblenden. */
    Promise.all([
        delay(BOOT_MIN_MS),
        Promise.race([decodeActiveRouteAssets().catch(() => {}), delay(BOOT_MAX_MS)])
    ]).then(startDissolve);

    /* Notnagel: verhindert, dass ein hängendes Promise den Vorhang stehen lässt. */
    window.setTimeout(startDissolve, BOOT_MAX_MS + 900);
}

function init() {
    try {
        if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    } catch (err) { /* noop */ }

    const seekEl = $('#playerSeek');
    if (seekEl) {
        seekInit(seekEl, true);
        seekEl.addEventListener('keydown', (event) => {
            if (!audio.duration) return;
            const step = event.shiftKey ? 15 : 5;
            if (event.key === 'ArrowRight') {
                event.preventDefault();
                audio.currentTime = Math.min(audio.duration, audio.currentTime + step);
                updateSeekUI();
            } else if (event.key === 'ArrowLeft') {
                event.preventDefault();
                audio.currentTime = Math.max(0, audio.currentTime - step);
                updateSeekUI();
            }
        });
    }
    const miniSeek = $('.mini-seek');
    if (miniSeek) seekInit(miniSeek, false);
    initPlayerGestures();

    /* Vollbild-Fokus-Modus darf weder selbst scrollen noch Hintergrund-Scroll durchreichen */
    if (focusModeEl) {
        const blockFocusScroll = (event) => {
            if (focusModeEl.classList.contains('open')) event.preventDefault();
        };
        focusModeEl.addEventListener('wheel', blockFocusScroll, { passive: false });
        focusModeEl.addEventListener('touchmove', blockFocusScroll, { passive: false });
    }

    audio.volume = settings.volume;
    if (!PRESETS.includes(settings.preset)) settings.preset = 25;
    timer.duration = settings.preset * 60;
    timer.remaining = settings.preset * 60;

    if (restoreTimer() && timer.state === 'running') {
        startTimerLoop();
    }

    if (!location.hash) history.replaceState(null, '', '#/');

    const onRouteChange = () => {
        closePlayer();
        closeOverlays();
        renderRoute();
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            saveStats();
            saveTimer();
        } else if (timer.state === 'running') {
            renderTimer();
            updateStatsSurfaces();
        }
    });

    window.addEventListener('online', updateConnection);
    window.addEventListener('offline', () => {
        updateConnection();
        toast('Offline — Timer läuft weiter, Musik pausiert', 'i-waves');
    });

    window.addEventListener('pagehide', flushState);

    renderRoute();
    updateVolumeUI();
    renderTimer();
    updateSeekUI();
    revealStudio();

    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        /* Erst nach dem Reveal im Idle registrieren: kein Netz-/Parsing-Stau,
           keine Main-Thread-Konkurrenz während Splash-Handover und Cross-Fade. */
        window.setTimeout(() => { ensureFreshShell(); }, 150);
        window.addEventListener('load', () => scheduleIdle(() => setupUpdater(), 400), { once: true });
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
} else {
    init();
}
