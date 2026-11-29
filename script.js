'use strict';

/* ==========================================================================
   Brain Music — Focus Studio
   Vanilla JS SPA · no build step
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

const AMBIENTS = [
    { id: 'rain', label: 'Regen', desc: 'Sanfter Dauerregen', icon: 'i-rain' },
    { id: 'fire', label: 'Kamin', desc: 'Knisternde Glut', icon: 'i-fire' },
    { id: 'cafe', label: 'Café', desc: 'Gedämpftes Gemurmel', icon: 'i-coffee' },
    { id: 'waves', label: 'Wellen', desc: 'Ruhiger Ozean', icon: 'i-waves' }
];

const PRESETS = [15, 25, 50];
const DEFAULT_GOAL = 120;

/* --------------------------------------------------------------------------
   2 · Helfer
   -------------------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

const pad = (n) => String(n).padStart(2, '0');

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

const dayKey = (date = new Date()) => {
    const d = new Date(date);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

const shiftDay = (offset) => {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offset);
    return d;
};

const icon = (name, cls = 'ic') => `<svg class="${cls}" aria-hidden="true"><use href="#${name}"/></svg>`;

/* In der Track-Liste (bis zu 79 Zeilen) kosten <use>-Verweise beim Parsen
   spürbar Zeit. Hier stehen deshalb direkte Pfade — dieselben Formen wie im
   Sprite, nur ohne Indirektion. */
const ICONS = {
    play: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>',
    pause: '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h3v14H8zM13 5h3v14h-3z" fill="currentColor"/></svg>',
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

/* Aus dem vollformatigen Cover die kleine Variante ableiten
   (assets/covers/x.jpg -> assets/covers/thumbs/x-96.jpg / x-200@2x.jpg).
   96 px = Listen, 200 px = 2x-Variante für scharfe Displays. */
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
   3 · Daten
   -------------------------------------------------------------------------- */
const TRACKS = TRACKS_RAW.map(([name, genre, bpm, src], index) => {
    const track = { id: index + 1, name, genre, bpm, src };
    track.cover = artFor(track);
    return track;
});

const TRACK_BY_ID = new Map(TRACKS.map((t) => [t.id, t]));

const sortedByBpm = (list) => [...list].sort((a, b) => {
    const ba = a.bpm || 90;
    const bb = b.bpm || 90;
    return ba - bb || a.name.localeCompare(b.name, 'de');
});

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
   4 · Persistenz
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
    preset: 25,
    ambients: {}
}, read(LS.settings, {}));

const saveSettings = () => write(LS.settings, settings);

let liked = new Set(read(LS.likes, []));
let durations = read(LS.durations, {});
let recent = read(LS.recent, []).filter((id) => TRACK_BY_ID.has(id));

const stats = Object.assign({ days: {}, sessions: 0, plays: {} }, read(LS.stats, {}));

let playlists = read(LS.playlists, null);

/* Migration der alten App-Version */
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
}

const savePlaylists = () => write(LS.playlists, playlists);
const saveStats = () => write(LS.stats, stats);
const saveRecent = () => write(LS.recent, recent);

/* --------------------------------------------------------------------------
   5 · DOM-Referenzen
   -------------------------------------------------------------------------- */
const view = $('#view');
const playerEl = $('#player');
const focusModeEl = $('#focusMode');
const miniEl = $('#mini');
const audio = $('#audio');
const toastRoot = $('#toastRoot');
const modalRoot = $('#modalRoot');

/* --------------------------------------------------------------------------
   6 · Playback-Engine
   -------------------------------------------------------------------------- */
const playback = {
    queue: [],
    index: -1,
    context: null,
    shuffle: settings.shuffle,
    repeat: settings.repeat,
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
    stats.plays[track.id] = (stats.plays[track.id] || 0) + 1;
    saveStats();
};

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
    loadCurrent(true, { immediate: true });
    renderQueue();
}

function playQueueAt(index) {
    if (index < 0 || index >= playback.queue.length) return;
    playback.index = index;
    loadCurrent(true, { immediate: true });
}

let fadeTimer = null;

/* Weiches Ein-/Ausblenden: verhindert das Knacken beim Titelwechsel. */
function fadeTo(target, ms, onDone) {
    if (fadeTimer) clearInterval(fadeTimer);
    const from = audio.volume;
    const to = clamp(target, 0, 1);
    if (Math.abs(from - to) < 0.01 || !isFinite(ms) || ms <= 0) {
        audio.volume = to;
        if (onDone) onDone();
        return;
    }
    const steps = Math.max(1, Math.round(ms / 16));
    let step = 0;
    fadeTimer = setInterval(() => {
        step++;
        audio.volume = clamp(from + (to - from) * (step / steps), 0, 1);
        if (step >= steps) {
            clearInterval(fadeTimer);
            fadeTimer = null;
            if (onDone) onDone();
        }
    }, 16);
}

function updateTrackMeta(track) {
    saveNowPlaying();
    registerPlay(track);
    syncPlayer();
    renderQueueIfVisible();
    if (document.title.indexOf(track.name) !== 0) document.title = `${track.name} · Brain Music`;
    updateMediaSession(track);
}

/* Platzhalter-Klang läuft sofort hörbar, während der erste Track ankommt. */
function playWithPlaceholder(soft) {
    startPlaceholder();
    audio.volume = soft ? 0 : settings.volume;
    const pending = audio.play();
    if (pending && pending.catch) {
        pending.catch((err) => {
            /* Unterbrechung durch einen neuen Titel ist kein echter Fehler. */
            if (err && (err.name === 'AbortError' || err.name === 'NotAllowedError')) return;
            stopPlaceholder();
            toast('Wiedergabe blockiert — bitte erneut tippen.');
            syncPlayer();
        });
    }
}

function loadCurrent(autoplay, { soft = false, immediate = false } = {}) {
    const track = currentTrack();
    if (!track) return;

    const swap = () => {
        audio.src = track.src;
        audio.load();
        updateTrackMeta(track);
        if (autoplay) playWithPlaceholder(soft && !immediate);
    };

    if (immediate) {
        /* Sobald etwas hörbar ist, wird das Knacken des Quellenwechsels ausgeblendet.
           Direkt nach einem Klick darf kein Warten entstehen. */
        if (!audio.paused) fadeTo(0, 120, swap);
        else swap();
        return;
    }

    if (soft && !audio.paused) {
        fadeTo(0, 180, swap);
    } else {
        swap();
    }
}

function togglePlay() {
    if (!currentTrack()) {
        const mix = MIX_BY_ID.get('deep-work');
        playContext(mix.tracks, 0, { id: mix.id, label: mix.title, cover: mix.cover, type: 'mix' });
        return;
    }
    if (audio.paused) {
        const pending = audio.play();
        if (audio.readyState < 3) startPlaceholder();
        pending.catch(() => {
            stopPlaceholder();
            toast('Wiedergabe blockiert.');
        });
    } else {
        stopPlaceholder();
        audio.pause();
    }
}

function nextTrack(auto = false) {
    if (playback.shuffle) {
        if (playback.queue.length <= 1) {
            if (auto) audio.currentTime = 0, audio.play().catch(() => {});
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
    if (auto) syncPlayer();
}

function prevTrack() {
    if (audio.currentTime > 3 || !playback.history.length) {
        audio.currentTime = 0;
        return;
    }
    const last = playback.history.pop();
    playQueueAt(last);
}

function seekTo(ratio) {
    if (!audio.duration || !isFinite(audio.duration) || audio.duration <= 0) return;
    audio.currentTime = clamp(ratio, 0, 0.999) * audio.duration;
    if (audio.readyState < 3 && !audio.paused) startPlaceholder();
    updateSeekUI();
}

function setVolume(value) {
    const v = clamp(Number(value), 0, 1);
    settings.volume = v;
    audio.volume = v;
    saveSettings();
    updateVolumeUI();
    if (audio.muted && v > 0) audio.muted = false;
    if (placeholder.playing && placeholder.gain && ambient.ctx) {
        const level = Math.max(0.05, v * 0.085);
        placeholder.gain.gain.setTargetAtTime(level, ambient.ctx.currentTime, 0.1);
    }
}

function toggleLike(id) {
    const track = TRACK_BY_ID.get(id) || currentTrack();
    if (!track) return;
    if (liked.has(track.id)) {
        liked.delete(track.id);
    } else {
        liked.add(track.id);
    }
    write(LS.likes, [...liked]);
    syncLikeButtons();
    if (route.name === 'home') {
        /* Favoriten-Zeile beim nächsten Aufruf neu zusammensetzen, ohne Scroll-Verlust */
    }
}

function syncLikeButtons() {
    const t = currentTrack();
    $$('#miniLike, #playerLike').forEach((btn) => {
        const on = t && liked.has(t.id);
        btn.classList.toggle('is-liked', !!on);
        const use = btn.querySelector('use');
        if (use) use.setAttribute('href', on ? '#i-heart-fill' : '#i-heart');
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('[data-like-track]').forEach((btn) => {
        const id = Number(btn.dataset.likeTrack);
        if (liked.has(id)) {
            btn.classList.add('is-liked');
            const use = btn.querySelector('use');
            if (use) use.setAttribute('href', '#i-heart-fill');
        } else {
            btn.classList.remove('is-liked');
            const use = btn.querySelector('use');
            if (use) use.setAttribute('href', '#i-heart');
        }
    });
}

function setBuffering(on) {
    document.body.classList.toggle('is-buffering', !!on);
}

/* Zustand der Track-Zeilen angleichen. Wird bei jedem Reiterwechsel
   aufgerufen, deshalb bewusst schlank. */
let lastRowSignature = '';
function syncCurrentRows(t, playing) {
    const rows = document.querySelectorAll('[data-track-row]');
    if (!rows.length) return;
    /* Überspringen, wenn weder Titel noch Zustand noch Liste sich geändert
       haben — der häufigste Fall beim reinen Reiterwechsel. Die DOM-Referenz
       wird mitgeprüft, weil ein Neuaufbau der Liste eine neue Node erzeugt. */
    const first = rows[0];
    const signature = `${t ? t.id : 0}:${playing ? 1 : 0}:${rows.length}:${first.dataset.trackRow}`;
    if (signature === lastRowSignature && first.dataset.synced === '1') return;
    lastRowSignature = signature;
    first.dataset.synced = '1';
    rows.forEach((row) => {
        const isCurrent = !!t && Number(row.dataset.trackRow) === t.id;
        row.classList.toggle('is-current', isCurrent);
        const mode = isCurrent && playing ? 'pause' : 'play';
        const slot = row.querySelector('.track-play');
        if (slot && slot.dataset.mode !== mode) {
            slot.dataset.mode = mode;
            slot.innerHTML = mode === 'pause' ? ICONS.pause : ICONS.play;
        }
    });
}

function syncPlayer() {
    const t = currentTrack();
    const playing = t && !audio.paused;
    document.body.classList.toggle('is-playing', !!playing);
    playerEl.classList.toggle('playing', !!playing);

    $$('[data-player="toggle"]').forEach((btn) => {
        const use = btn.querySelector('use');
        if (use) use.setAttribute('href', playing ? '#i-pause' : '#i-play');
        btn.setAttribute('aria-label', playing ? 'Pause' : 'Wiedergabe');
    });
    const focusIcon = $('#focusPlayIcon use');
    if (focusIcon) focusIcon.setAttribute('href', playing ? '#i-pause' : '#i-play');

    miniEl.hidden = !t;
    if (t) {
        const changedTrack = $('#playerArt').dataset.track !== String(t.id);
        $('#miniTitle').textContent = t.name;
        $('#miniSub').textContent = `${t.genre}${t.bpm ? ` · ${t.bpm} BPM` : ''}`;
        if ($('#miniArt').dataset.track !== String(t.id)) {
            setArt($('#miniArt'), t.cover, { thumb: true });
            $('#miniArt').dataset.track = String(t.id);
        }
        $('#playerTitle').textContent = t.name;
        $('#playerArtist').textContent = `${t.genre}${t.bpm ? ` · ${t.bpm} BPM` : ''} · Brain Music`;
        if (changedTrack) {
            setArt($('#playerArt'), t.cover);
            $('#playerArt').dataset.track = String(t.id);
            $('#playerBg').style.backgroundImage = `url("${t.cover}")`;
        }
        const ctxLabel = playback.context ? playback.context.label : 'Brain Music';
        $('#playerContext').textContent = ctxLabel;
        const nowArt = $('#focusArt');
        if (nowArt && nowArt.dataset.track !== String(t.id)) {
            setArt(nowArt, t.cover, { thumb: true });
            nowArt.dataset.track = String(t.id);
        }
        const nowTitle = $('#focusNowTitle');
        if (nowTitle) nowTitle.textContent = t.name;
        const nowWrap = $('#focusNow');
        if (nowWrap) nowWrap.hidden = false;
        updateMediaSession(t);
    }

    /* Nur die eine Zeile anfassen, in der sich etwas geändert hat — nicht
       bei jedem Reiterwechsel alle 79 Zeilen. */
    syncCurrentRows(t, playing);

    const nowLabel = $('[data-now-label]');
    if (nowLabel) nowLabel.textContent = playing ? 'Jetzt läuft' : 'Pausiert';
    const nowEq = $('[data-now-eq]');
    if (nowEq) nowEq.classList.toggle('paused', !playing);

    const shuffleBtn = $('#playerShuffle');
    if (shuffleBtn) shuffleBtn.classList.toggle('active', playback.shuffle);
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
    const shuffleBtnState = $('#playerShuffle');
    if (shuffleBtnState) {
        shuffleBtnState.title = playback.shuffle ? 'Zufällige Reihenfolge an' : 'Zufällige Reihenfolge aus';
        shuffleBtnState.setAttribute('aria-label', shuffleBtnState.title);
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
    el.innerHTML = `<img src="${esc(two)}" srcset="${esc(two)} 200w, ${esc(src)} 900w" sizes="380px" alt="" decoding="async" onerror="this.onerror=null;this.src='${esc(src)}'">`;
}

const setArtBg = (el, src) => {
    if (!el) return;
    el.style.backgroundImage = `url("${src}")`;
    el.style.backgroundSize = 'cover';
    el.style.backgroundPosition = 'center';
};

function updateSeekUI() {
    const dur = audio.duration;
    const ratio = dur && isFinite(dur) ? audio.currentTime / dur : 0;
    const pct = `${(ratio * 100).toFixed(2)}%`;
    const fill = $('#playerSeekFill');
    const thumb = $('#playerSeekThumb');
    const miniFill = $('#miniSeekFill');
    if (fill) fill.style.width = pct;
    if (thumb) thumb.style.left = pct;
    if (miniFill) miniFill.style.width = pct;
    const now = $('#playerTimeNow');
    const total = $('#playerTimeTotal');
    if (now) now.textContent = fmtClock(audio.currentTime || 0);
    if (total) total.textContent = dur && isFinite(dur) ? fmtClock(dur) : '0:00';
    const seek = $('#playerSeek');
    if (seek) seek.setAttribute('aria-valuenow', String(Math.round(ratio * 100)));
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
    const playing = t && !audio.paused;
    dot.classList.toggle('playing', !!playing);
    if (!navigator.onLine) {
        label.textContent = 'Offline · Timer lokal';
        return;
    }
    if (!t) label.textContent = 'Bereit für Deep Work';
    else if (playing) label.textContent = timer.state === 'running' ? 'Fokus läuft · Musik aktiv' : 'Musik läuft';
    else label.textContent = 'Pausiert';
}

function updateMediaSession(track) {
    if (!('mediaSession' in navigator) || !track) return;
    try {
        navigator.mediaSession.metadata = new MediaMetadata({
            title: track.name,
            artist: 'Brain Music',
            album: playback.context ? playback.context.label : 'Focus Studio',
            artwork: [{ src: new URL(track.cover, location.href).href, sizes: '900x900', type: 'image/jpeg' }]
        });
        navigator.mediaSession.setActionHandler('play', () => audio.play());
        navigator.mediaSession.setActionHandler('pause', () => audio.pause());
        navigator.mediaSession.setActionHandler('nexttrack', () => nextTrack());
        navigator.mediaSession.setActionHandler('previoustrack', () => prevTrack());
    } catch (err) { /* nicht unterstützt */ }
}

/* --------------------------------------------------------------------------
   7 · Ambient-Engine (Web Audio, synthetisiert)
   -------------------------------------------------------------------------- */
const ambient = {
    ctx: null,
    nodes: {},
    levels: Object.assign({}, settings.ambients)
};

function ambientContext() {
    if (!ambient.ctx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        ambient.ctx = new Ctx();
    }
    if (ambient.ctx.state === 'suspended') ambient.ctx.resume();
    return ambient.ctx;
}

function noiseBuffer(ctx, kind) {
    const seconds = 3;
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < data.length; i++) {
        const white = Math.random() * 2 - 1;
        if (kind === 'brown') {
            last = (last + 0.02 * white) / 1.02;
            data[i] = last * 3.2;
        } else {
            data[i] = white;
        }
    }
    return buffer;
}

/* Rausch-Buffer einmalig erzeugen und wiederverwenden (viel schneller als pro Kachel neu). */
function getNoiseBuffer(ctx, kind) {
    ambient.buffers = ambient.buffers || {};
    if (!ambient.buffers[kind]) ambient.buffers[kind] = noiseBuffer(ctx, kind);
    return ambient.buffers[kind];
}

/* Modulations-LFOs laufen nur, wenn der Klang hörbar ist.
   Dauerhaft laufende Oszillatoren kosten auf dem iPhone spürbar Akku. */
function startModulation(entry, ctx) {
    if (entry.lfos && entry.lfos.length) return;
    const { id, shaper, filter } = entry;
    const lfos = [];
    const add = (freq, amount, target) => {
        const lfo = ctx.createOscillator();
        const depth = ctx.createGain();
        lfo.type = 'sine';
        lfo.frequency.value = freq;
        depth.gain.value = amount;
        lfo.connect(depth).connect(target);
        lfo.start();
        lfos.push(lfo);
    };

    if (id === 'fire') add(0.7, 0.26, shaper.gain);
    else if (id === 'cafe') add(0.16, 0.18, shaper.gain);
    else if (id === 'waves') {
        add(0.08, 300, filter.frequency);
        add(0.05, 0.22, shaper.gain);
    }
    entry.lfos = lfos;
}

function stopModulation(entry) {
    if (!entry.lfos) return;
    entry.lfos.forEach((lfo) => {
        try { lfo.stop(); } catch (err) { /* bereits gestoppt */ }
        try { lfo.disconnect(); } catch (err) { /* noop */ }
    });
    entry.lfos = [];
    entry.shaper.gain.value = 1;
}

function buildAmbient(id) {
    const ctx = ambientContext();
    if (!ctx) return null;

    const master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const source = ctx.createBufferSource();
    source.buffer = getNoiseBuffer(ctx, id === 'rain' ? 'white' : 'brown');
    source.loop = true;

    const filter = ctx.createBiquadFilter();
    const shaper = ctx.createGain();
    shaper.gain.value = 1;

    if (id === 'rain') {
        filter.type = 'highpass';
        filter.frequency.value = 650;
        const drop = ctx.createBiquadFilter();
        drop.type = 'lowpass';
        drop.frequency.value = 8200;
        source.connect(filter).connect(drop).connect(shaper);
    } else if (id === 'fire') {
        filter.type = 'lowpass';
        filter.frequency.value = 900;
        source.connect(filter).connect(shaper);
    } else if (id === 'cafe') {
        filter.type = 'bandpass';
        filter.frequency.value = 480;
        filter.Q.value = 0.6;
        source.connect(filter).connect(shaper);
    } else {
        filter.type = 'lowpass';
        filter.frequency.value = 520;
        source.connect(filter).connect(shaper);
    }

    shaper.connect(master);
    source.start();

    const entry = { id, master, source, shaper, filter, lfos: [] };
    ambient.nodes[id] = entry;
    return entry;
}

function ambientLevel(id) {
    return ambient.levels[id] || 0;
}

/* Platzhalter-Klang, bis der erste Track gepuffert ist.
   Startet im selben Klick-Handler wie audio.play(), also ohne Sperre. */
const placeholder = { gain: null, playing: false };

function startPlaceholder() {
    if (placeholder.playing) return;
    const ctx = ambientContext();
    if (!ctx) return;
    try {
        if (!placeholder.gain) {
            const src = ctx.createBufferSource();
            src.buffer = getNoiseBuffer(ctx, 'brown');
            src.loop = true;
            const filter = ctx.createBiquadFilter();
            filter.type = 'lowpass';
            filter.frequency.value = 420;
            const gain = ctx.createGain();
            gain.gain.value = 0;
            src.connect(filter).connect(gain).connect(ctx.destination);
            src.start();
            placeholder.gain = gain;
            placeholder.src = src;
        }
        placeholder.playing = true;
        const level = Math.max(0.05, settings.volume * 0.085);
        placeholder.gain.gain.cancelScheduledValues(ctx.currentTime);
        placeholder.gain.gain.setTargetAtTime(level, ctx.currentTime, 0.12);
    } catch (err) { /* optional */ }
}

function stopPlaceholder() {
    if (!placeholder.playing || !placeholder.gain) return;
    placeholder.playing = false;
    const ctx = ambient.ctx;
    if (!ctx) return;
    placeholder.gain.gain.cancelScheduledValues(ctx.currentTime);
    placeholder.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.18);
}

function setAmbient(id, level) {
    const v = clamp(Number(level), 0, 1);
    ambient.levels[id] = v;
    settings.ambients = ambient.levels;
    saveSettings();

    if (v > 0) {
        const entry = ambient.nodes[id] || buildAmbient(id);
        if (entry) {
            const ctx = ambient.ctx;
            startModulation(entry, ctx);
            const target = Math.pow(v, 1.6) * 0.5;
            entry.master.gain.cancelScheduledValues(ctx.currentTime);
            entry.master.gain.setTargetAtTime(target, ctx.currentTime, 0.25);
        }
    } else if (ambient.nodes[id] && ambient.ctx) {
        const entry = ambient.nodes[id];
        const ctx = ambient.ctx;
        entry.master.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
        stopModulation(entry);
    }
    syncAmbientUI();
}

function syncAmbientUI() {
    AMBIENTS.forEach((a) => {
        const level = ambientLevel(a.id);
        const active = level > 0.001;
        const tile = $(`[data-ambient-tile="${a.id}"]`);
        if (tile) {
            tile.classList.toggle('is-active', active);
            const slider = tile.querySelector('input[type="range"]');
            if (slider && document.activeElement !== slider) slider.value = String(Math.round(level * 100));
            if (slider) slider.style.setProperty('--fill', `${Math.round(level * 100)}%`);
            const label = tile.querySelector('[data-ambient-value]');
            if (label) label.textContent = active ? `${Math.round(level * 100)} %` : a.desc;
            const toggle = tile.querySelector('[data-ambient-toggle]');
            if (toggle) toggle.setAttribute('aria-pressed', active ? 'true' : 'false');
        }
        const chip = $(`[data-ambient-chip="${a.id}"]`);
        if (chip) chip.classList.toggle('on', active);
    });
    const activeCount = AMBIENTS.filter((a) => ambientLevel(a.id) > 0.001).length;
    const badge = $('#ambientCount');
    if (badge) badge.textContent = activeCount ? `${activeCount} aktiv` : 'Klangraum';
}

function toggleAmbient(id, force) {
    const current = ambientLevel(id);
    const next = typeof force === 'number' ? force : current > 0.001 ? 0 : 0.45;
    setAmbient(id, next);
}

/* --------------------------------------------------------------------------
   8 · Fokus-Timer
   -------------------------------------------------------------------------- */
const timer = {
    duration: settings.preset * 60,
    remaining: settings.preset * 60,
    state: 'idle',
    /* Wanduhr-Zeit (ms seit Epoche), damit eine Session auch einen Reload,
       einen App-Neustart oder das Wegwischen der PWA übersteht. */
    endsAt: 0,
    lastSaved: 0,
    raf: null
};

/* Session-Zustand sichern — bewusst klein und häufig geschrieben. */
function saveTimer() {
    write(LS.timer, {
        state: timer.state,
        duration: timer.duration,
        remaining: timer.state === 'running' ? Math.max(0, timer.endsAt - Date.now()) / 1000 : timer.remaining,
        endsAt: timer.endsAt
    });
}

/* Beim Start wiederherstellen. Lief die Session, während die App zu war,
   wird die verstrichene Zeit angerechnet statt sie zu verschenken. */
function restoreTimer() {
    const saved = read(LS.timer, null);
    if (!saved || !saved.state) return false;
    const duration = Number(saved.duration) || timer.duration;
    if (saved.state === 'running') {
        const remaining = Math.max(0, (Number(saved.endsAt) || 0) - Date.now()) / 1000;
        if (remaining <= 0) {
            /* Während der Abwesenheit abgelaufen: Session galt als abgeschlossen. */
            timer.state = 'idle';
            timer.duration = duration;
            timer.remaining = duration;
            write(LS.timer, null);
            return false;
        }
        timer.duration = duration;
        timer.remaining = remaining;
        timer.state = 'running';
        timer.endsAt = Number(saved.endsAt);
        return true;
    }
    if (saved.state === 'paused') {
        timer.duration = duration;
        timer.remaining = Math.min(duration, Math.max(0, Number(saved.remaining) || 0));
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

const RING_C = 2 * Math.PI * 146;
const GOAL_C = 2 * Math.PI * 74;

function setPreset(minutes) {
    settings.preset = minutes;
    saveSettings();
    timer.duration = minutes * 60;
    timer.remaining = minutes * 60;
    timer.state = 'idle';
    stopTimerLoop();
    renderTimer();
}

function timerToggle() {
    if (timer.state === 'running') {
        pauseTimer();
    } else if (timer.state === 'paused') {
        resumeTimer();
    } else if (timer.state === 'done') {
        resetTimer(true);
        startTimer();
    } else {
        startTimer();
    }
}

function startTimer() {
    if (!currentTrack()) {
        const mix = MIX_BY_ID.get('deep-work');
        playContext(mix.tracks, 0, { id: mix.id, label: mix.title, cover: mix.cover, type: 'mix' });
    }
    if (audio.paused) audio.play().catch(() => {});
    timer.state = 'running';
    timer.endsAt = Date.now() + timer.remaining * 1000;
    saveTimer();
    startTimerLoop();
    renderTimer();
    if (!focusModeEl.classList.contains('open')) {
        // keep the user on the page they are
    }
}

function pauseTimer() {
    timer.state = 'paused';
    stopTimerLoop();
    saveTimer();
    renderTimer();
}

function resumeTimer() {
    timer.state = 'running';
    timer.endsAt = performance.now() + timer.remaining * 1000;
    startTimerLoop();
    renderTimer();
}

function resetTimer() {
    timer.state = 'idle';
    timer.remaining = timer.duration;
    stopTimerLoop();
    write(LS.timer, null);
    renderTimer();
}

function startTimerLoop() {
    stopTimerLoop();
    timer.lastSaved = 0;
    let lastRender = 0;
    let lastStats = 0;
    let previous = timer.remaining;
    const step = () => {
        if (timer.state !== 'running') return;
        const remaining = (timer.endsAt - Date.now()) / 1000;
        const delta = Math.max(0, previous - remaining);
        previous = remaining;
        timer.remaining = Math.max(0, remaining);
        if (delta > 0) recordFocus(delta);
        if (timer.remaining <= 0) {
            timer.remaining = 0;
            completeSession();
            return;
        }
        const now = performance.now();
        if (now - lastRender > 200) {
            renderTimer();
            lastRender = now;
        }
        if (now - lastStats > 1000) {
            updateStatsSurfaces();
            lastStats = now;
            /* Grober Takt reicht: 1× pro Sekunde für einen Neustart sichern. */
            saveTimer();
        }
        timer.raf = requestAnimationFrame(step);
    };
    timer.raf = requestAnimationFrame(step);
}

function stopTimerLoop() {
    if (timer.raf) cancelAnimationFrame(timer.raf);
    timer.raf = null;
}

function completeSession() {
    timer.state = 'done';
    stopTimerLoop();
    saveTimer();
    stats.sessions = (stats.sessions || 0) + 1;
    saveStats();
    renderTimer();
    chime();
    toast('Session abgeschlossen — stark! Zeit für eine Pause.', 'i-sparkles');
    updateStatsSurfaces();
    syncFocusMode();
}

function recordFocus(seconds) {
    const key = dayKey();
    stats.days[key] = (stats.days[key] || 0) + seconds;
    timer.lastSaved += seconds;
    if (timer.lastSaved > 5) {
        saveStats();
        timer.lastSaved = 0;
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
        if (sec >= 60) {
            streak++;
        } else if (i === 0) {
            continue;
        } else {
            break;
        }
    }
    return streak;
}

const displayedTime = () => (timer.state === 'idle' ? timer.duration : timer.remaining);

function renderTimer() {
    const total = timer.duration || 1;
    const progress = clamp(1 - timer.remaining / total, 0, 1);
    const heroTime = $('#heroTime');
    if (heroTime) {
        heroTime.textContent = fmtClock(displayedTime());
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
    syncTimerChip();
    syncDocumentTitle();
}

let lastTitleSecond = -1;

function syncDocumentTitle() {
    const t = currentTrack();
    if (timer.state === 'running' || timer.state === 'paused') {
        const second = Math.ceil(timer.remaining);
        if (second === lastTitleSecond) return;
        lastTitleSecond = second;
        document.title = `${timer.state === 'running' ? '▶ ' : '⏸ '}${fmtClock(timer.remaining)}${t ? ` · ${t.name}` : ''} · Brain Music`;
        return;
    }
    lastTitleSecond = -1;
    document.title = t ? `${t.name} · Brain Music` : 'Brain Music — Focus Studio';
}

function syncTimerChip() {
    const chip = $('#playerTimer');
    if (!chip) return;
    const active = timer.state === 'running' || timer.state === 'paused' || timer.state === 'done';
    chip.hidden = !active;
    const value = $('#playerTimerValue');
    if (value) value.textContent = fmtClock(displayedTime());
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
    if (phase) phase.textContent = timer.state === 'running' ? 'Fokus läuft' : timer.state === 'paused' ? 'Pausiert' : timer.state === 'done' ? 'Session beendet' : 'Fokus-Session';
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
    const playIcon = $('#focusPlayIcon');
    if (playIcon) playIcon.setAttribute('href', currentTrack() && !audio.paused ? '#i-pause' : '#i-play');
    focusModeEl.classList.toggle('is-running', timer.state === 'running');
}

function updateStatsSurfaces() {
    const today = todaySeconds();
    const goal = settings.goal || DEFAULT_GOAL;
    const goalText = `${fmtMinutes(today)}`;
    $$('[data-today-minutes]').forEach((el) => { el.textContent = goalText; });
    $$('[data-today-minutes-plain]').forEach((el) => { el.textContent = String(Math.round(today / 60)); });
    $$('[data-week-hours]').forEach((el) => { el.textContent = (weekSeconds() / 3600).toFixed(1); });
    $$('[data-week-minutes]').forEach((el) => { el.textContent = String(Math.round(weekSeconds() / 60)); });
    $$('[data-session-count]').forEach((el) => { el.textContent = String(stats.sessions || 0); });
    $$('[data-streak]').forEach((el) => { el.textContent = String(streakDays()); });
    $$('[data-goal-value]').forEach((el) => { el.textContent = `${goal} Min`; });
    $$('[data-goal-label]').forEach((el) => { el.textContent = `Ziel: ${goal} Min`; });

    const pct = clamp((today / 60) / goal * 100, 0, 100);
    const sidebarFill = $('#sidebarGoalFill');
    if (sidebarFill) sidebarFill.style.width = `${pct}%`;
    const sidebarMinutes = $('#sidebarMinutes');
    if (sidebarMinutes) sidebarMinutes.textContent = String(Math.round(today / 60));
    const sidebarGoal = $('#sidebarGoalLabel');
    if (sidebarGoal) sidebarGoal.textContent = `Ziel: ${goal} Min`;
    const streakPill = $('#sidebarStreak');
    if (streakPill) {
        const num = streakPill.querySelector('span');
        if (num) num.textContent = String(streakDays());
        streakPill.title = `${streakDays()} Tage in Folge fokussiert`;
    }
    const goalBar = $('#goalRingBar');
    if (goalBar) goalBar.style.strokeDashoffset = String(GOAL_C * (1 - pct / 100));
    const goalPctLabel = $('#goalPercent');
    if (goalPctLabel) goalPctLabel.textContent = `${Math.round(pct)} %`;
    const goalRemain = $('#goalRemain');
    if (goalRemain) {
        const rest = Math.max(0, goal - Math.round(today / 60));
        goalRemain.textContent = rest > 0 ? `Noch ${rest} Min bis zum Tagesziel` : 'Tagesziel erreicht';
    }
    const heroToday = $('#heroToday');
    if (heroToday) heroToday.textContent = String(Math.round(today / 60));
    const heroSessions = $('#heroSessions');
    if (heroSessions) heroSessions.textContent = String(stats.sessions || 0);
    const heroStreak = $('#heroStreak');
    if (heroStreak) heroStreak.textContent = String(streakDays());
    updateConnection();
}

/* --------------------------------------------------------------------------
   9 · Kleine UI-Bausteine
   -------------------------------------------------------------------------- */
/* Hinweise erscheinen nur, wenn man das Ergebnis nicht ohnehin sieht:
   Fehler, Offline, Update, Datenverlust-Risiko. Bestätigungen für Dinge,
   die direkt in der Oberfläche passieren (Playlist erstellt, Mix gestartet,
   Favorit gesetzt), gibt es bewusst nicht mehr — die sieht man ja. */
function toast(message, iconName = 'i-check', ms = 2600) {
    if (!toastRoot) return;
    /* Nicht stapeln: der neueste Hinweis ersetzt den alten. */
    toastRoot.querySelectorAll('.toast').forEach((old) => old.remove());
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="toast-icon">${icon(iconName)}</span><span>${esc(message)}</span>`;
    toastRoot.appendChild(el);
    setTimeout(() => {
        el.classList.add('out');
        setTimeout(() => el.remove(), 320);
    }, ms);
}

function closeOverlays(except) {
    const overlay = $('.overlay');
    if (overlay && overlay !== except) overlay.remove();
    const pop = $('.popover');
    if (pop && pop !== except) pop.remove();
    $$('[data-menu-anchor]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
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
    overlay.addEventListener('click', (event) => {
        if (event.target === overlay || event.target.closest('[data-modal-close]')) {
            overlay.remove();
        }
    });
    modalRoot.appendChild(overlay);
    if (onMount) onMount(overlay);
    const focusTarget = overlay.querySelector('.modal-body input, .modal-body [role="button"], .modal-foot .btn-primary');
    if (focusTarget) setTimeout(() => focusTarget.focus({ preventScroll: true }), 60);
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
        onMount(overlay) {
            overlay.querySelector('[data-confirm]').addEventListener('click', () => {
                overlay.remove();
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
        pop.remove();
        anchor.setAttribute('aria-expanded', 'false');
        if (item && item.action) item.action();
    });
    document.body.appendChild(pop);
    anchor.setAttribute('aria-expanded', 'true');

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
   10 · Views
   -------------------------------------------------------------------------- */
function navigate(hash) {
    if (location.hash === hash) {
        renderRoute(true);
        return;
    }
    location.hash = hash;
}
const route = { name: 'home', param: null };
const contexts = {};
let ctxSeq = 0;

function registerContext(ctx) {
    const key = `ctx${++ctxSeq}`;
    contexts[key] = ctx;
    return key;
}

/* Kein loading="lazy" auf 1,7-KB-Thumbnails: iOS wartet damit bis zum
   Scrollen, was wie ein leerer Kasten wirkt. decoded werden sie ohnehin
   asynchron, und die sechs Dateien sind im HTML vorgeladen. */
const THUMB_ATTRS = 'decoding="async"';

const coverImg = (src, { small = true, lazy = true, sizes } = {}) => {
    const loading = lazy ? ' loading="lazy"' : '';
    if (!small) {
        return `<img src="${esc(src)}" alt=""${loading} decoding="async" onerror="this.onerror=null;this.src='${esc(src)}'">`;
    }
    const one = thumbFor(src, 96);
    const two = thumbFor(src, 200);
    const width = sizes || '52px';
    /* Die 96-px-Dateien sind ~1,7 KB und werden im HTML vorgeladen. Sie
       direkt zu setzen ist schneller als jedes Nachladen von JS aus. */
    return `<img src="${esc(one)}" srcset="${esc(one)} 96w, ${esc(two)} 200w" sizes="${width}" alt="" ${THUMB_ATTRS} onerror="this.onerror=null;this.src='${esc(src)}'">`;
};

function playlistCover(pl) {
    const ids = pl.trackIds.filter((id) => TRACK_BY_ID.has(id));
    if (!ids.length) return gradientArt(pl.name);
    if (ids.length === 1) return coverImg(TRACK_BY_ID.get(ids[0]).cover);
    const picks = ids.slice(0, 4).map((id) => TRACK_BY_ID.get(id).cover);
    while (picks.length < 4) picks.push(picks[picks.length - 1]);
    return `<div class="mosaic">${picks.map((src) => `<span>${coverImg(src)}</span>`).join('')}</div>`;
}

function mixMeta(mix) {
    const count = mix.tracks.length;
    return `${count} Titel · ${Math.round(mix.tracks.reduce((sum, id) => sum + (durations[id] || 210), 0) / 60)} Min`;
}

function trackRowHTML(track, index, ctxKey) {
    const isCurrent = currentTrack() && currentTrack().id === track.id && !audio.paused;
    const dur = durations[track.id];
    const plays = stats.plays[track.id] || 0;
    return `
        <div class="track-row ${currentTrack() && currentTrack().id === track.id ? 'is-current' : ''}" data-track-row="${track.id}">
            <button class="track-index" data-action="play-track" data-ctx="${ctxKey}" data-index="${index}" aria-label="${esc(track.name)} abspielen">
                <span class="num">${pad(index + 1)}</span>
                <span class="track-play" data-mode="${isCurrent ? 'pause' : 'play'}">${isCurrent ? ICONS.pause : ICONS.play}</span>
            </button>
            <span class="track-art">${coverImg(track.cover)}</span>
            <span class="track-info">
                <span class="track-title">${esc(track.name)}</span>
                <span class="track-sub">${esc(track.genre)}${track.bpm ? `<span class="sep"></span>${track.bpm} BPM` : ''}</span>
            </span>
            <span class="track-bpm">${plays ? `${plays}× gehört` : 'Neu'}</span>
            <span class="track-dur">${dur ? fmtClock(dur) : '–:––'}</span>
            <button class="icon-btn track-like ${liked.has(track.id) ? 'is-liked' : ''}" data-action="like" data-like-track="${track.id}" aria-label="Favorit" aria-pressed="${liked.has(track.id)}">
                ${heartIcon(liked.has(track.id))}
            </button>
            <button class="icon-btn track-more" data-action="track-menu" data-track="${track.id}" data-menu-anchor aria-expanded="false" aria-label="Weitere Optionen">
                ${ICONS.more}
            </button>
        </div>`;
}

function trackListHTML(ids, ctx) {
    const ctxKey = registerContext(ctx);
    if (!ids.length) {
        return `<div class="empty-state"><span class="empty-icon">${icon('i-music')}</span><b>Noch keine Titel</b><p>Füge dieser Sammlung Titel hinzu, um loszulegen.</p></div>`;
    }
    return `<div class="track-list">${ids.map((id, i) => trackRowHTML(TRACK_BY_ID.get(id), i, ctxKey)).join('')}</div>`;
}

function mixContext(mix) {
    return { ids: mix.tracks, label: mix.title, cover: mix.cover, type: 'mix', id: mix.id };
}

function playlistContext(pl) {
    return { ids: [...pl.trackIds], label: pl.name, cover: null, type: 'playlist', id: pl.id };
}

const dateLabel = () => {
    try {
        return new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long' }).format(new Date());
    } catch (err) {
        return '';
    }
};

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
        <div class="mood-card">
            <a class="mood-card-link" href="#/mix/${mix.id}" aria-label="${esc(mix.title)} öffnen">
                <img src="${esc(mix.cover)}" alt="" loading="lazy">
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

function ambientTileHTML(a) {
    const level = Math.round(ambientLevel(a.id) * 100);
    return `
        <div class="ambient-tile ${level > 0 ? 'is-active' : ''}" data-ambient-tile="${a.id}">
            <div class="ambient-tile-head">
                <span class="ambient-icon">${icon(a.icon)}</span>
                <span class="ambient-label">
                    <b>${esc(a.label)}</b>
                    <span data-ambient-value>${level > 0 ? `${level} %` : esc(a.desc)}</span>
                </span>
                <button class="icon-btn" data-action="ambient-toggle" data-ambient-tile-toggle="${a.id}" aria-label="${esc(a.label)} ein/aus" aria-pressed="${level > 0}">
                    ${icon(level > 0 ? 'i-minus' : 'i-plus')}
                </button>
            </div>
            <input type="range" min="0" max="100" value="${level}" style="--fill:${level}%" data-ambient-range="${a.id}" aria-label="Lautstärke ${esc(a.label)}">
        </div>`;
}

function collectionCardHTML(pl) {
    return `
        <div class="collection-card" data-playlist-card="${pl.id}">
            <div class="collection-art">
                <a class="cover-link" href="#/playlist/${pl.id}" aria-label="${esc(pl.name)} öffnen">${playlistCover(pl)}</a>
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
    const suggestions = sortedByBpm(TRACKS.filter((t) => !liked.has(t.id))).slice(0, 7).map((t) => t.id);
    const focusIds = favIds.length ? favIds : recentIds.length ? recentIds : suggestions;
    const focusTitle = favIds.length ? 'Deine Favoriten' : recentIds.length ? 'Zuletzt gehört' : 'Für dich';

    const mixCards = MIXES.map((mix, i) => moodCardHTML(mix, i === 0)).join('');
    const collections = playlists.slice(0, 5).map(collectionCardHTML).join('') + addCollectionCardHTML();

    view.innerHTML = `
        <div class="view-head view-enter">
            <div>
                <p class="eyebrow"><span class="dot"></span> ${esc(dateLabel())} · Focus Studio</p>
                <h1 class="display">${esc(greeting())}. <em>Zeit zu fokussieren.</em></h1>
                <p class="view-head-sub">Ein Timer, kuratierte Klänge und ein Klangraum, der Ablenkung einfach übertönt.</p>
            </div>
        </div>

        ${currentTrack() ? `
        <button class="now-strip" data-player="expand" aria-label="Player öffnen">
            <span class="now-strip-art">${coverImg(currentTrack().cover)}</span>
            <span class="now-strip-meta">
                <span class="now-strip-label" data-now-label>${audio.paused ? 'Pausiert' : 'Jetzt läuft'}</span>
                <span class="now-strip-title">${esc(currentTrack().name)}</span>
            </span>
            <span class="now-strip-eq ${audio.paused ? 'paused' : ''}" data-now-eq aria-hidden="true">
                <i></i><i></i><i></i><i></i>
            </span>
            <span class="now-strip-open">${icon('i-expand')}</span>
        </button>` : ''}

        <section class="focus-hero" aria-label="Fokus-Timer">
            <div class="focus-hero-main">
                <div class="hero-top">
                    <div class="presets" role="group" aria-label="Session-Länge">
                        ${PRESETS.map((m) => `<button class="preset ${settings.preset === m ? 'active' : ''}" data-action="preset" data-preset="${m}">${m} Min</button>`).join('')}
                    </div>
                    <button class="ghost-pill" data-action="open-focus">${icon('i-expand')}<span>Fokus-Modus</span></button>
                </div>
                <div class="hero-time-row">
                    <div class="hero-time" id="heroTime">${fmtClock(displayedTime())}</div>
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
                <div>
                    <h2>Klangraum</h2>
                    <p class="hint">Mische ruhige Hintergründe zu deiner Musik — oder lass sie allein laufen.</p>
                </div>
                <span class="chip" id="ambientCount">Klangraum</span>
            </div>
            <div class="ambient-grid">${AMBIENTS.map(ambientTileHTML).join('')}</div>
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
                <a class="link-more" href="#/library">Bibliothek ${icon('i-arrow-right')}</a>
            </div>
            ${trackListHTML(focusIds, { ids: focusIds, label: focusTitle, type: 'home' })}
        </section>
    `;
    syncAmbientUI();
    syncPlayer();
}

/* ---------- Sammlungen ---------- */
function renderCollections() {
    view.innerHTML = `
        <div class="view-head view-enter">
            <div>
                <p class="eyebrow"><span class="dot"></span> Kuratiert vom Studio</p>
                <h1 class="display">Sammlungen für <em>jede Art von Fokus.</em></h1>
                <p class="view-head-sub">Sechs Handverlesene Welten aus 79 Titeln — und deine eigenen Playlists an einem Ort.</p>
            </div>
        </div>

        <section class="section" style="margin-top:0">
            <div class="section-head"><h2>Kuratiert</h2><span class="hint">${TRACKS.length} Titel · ${MIXES.length} Sammlungen</span></div>
            <div class="collection-row">
                ${MIXES.map((mix, i) => `
                    <div class="collection-card">
                        <div class="collection-art">
                            <a class="cover-link" href="#/mix/${mix.id}" aria-label="${esc(mix.title)} öffnen">${coverImg(mix.cover, { sizes: '(max-width: 760px) 40vw, 260px' })}</a>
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
                ${playlists.map(collectionCardHTML).join('')}
                ${addCollectionCardHTML()}
            </div>
        </section>
    `;
}

/* ---------- Bibliothek ---------- */
const libraryState = { query: '', genre: 'Alle', sort: 'name' };

function renderLibrary() {
    const genres = ['Alle', ...uniqueGenres()];
    view.innerHTML = `
        <div class="view-head view-enter">
            <div>
                <p class="eyebrow"><span class="dot"></span> ${TRACKS.length} Titel</p>
                <h1 class="display">Die <em>Bibliothek.</em></h1>
                <p class="view-head-sub">Jeder Track ist für Konzentration gemacht. Suche, filtere und baue dir deinen eigenen Fokus-Mix.</p>
            </div>
        </div>

        <div class="toolbar">
            <label class="search-field ${libraryState.query ? 'has-value' : ''}" id="searchField">
                ${icon('i-search')}
                <input type="search" id="librarySearch" placeholder="Titel oder Genre suchen …" value="${esc(libraryState.query)}" aria-label="Bibliothek durchsuchen">
                <button class="search-clear" data-action="clear-search" aria-label="Suche löschen">${icon('i-close')}</button>
            </label>
            <div class="filter-chips">
                ${genres.map((g) => `<button class="filter-chip ${libraryState.genre === g ? 'active' : ''}" data-action="filter-genre" data-genre="${esc(g)}">${esc(g)}</button>`).join('')}
            </div>
            <button class="btn btn-quiet" data-action="sort-library">${icon('i-chart')} ${libraryState.sort === 'name' ? 'A–Z' : libraryState.sort === 'bpm' ? 'BPM' : 'Beliebt'}</button>
        </div>

        <p class="result-count" id="resultCount" style="margin:0 0 12px"></p>
        <div id="libraryList"></div>
    `;
    renderLibraryList();
}

function uniqueGenres() {
    const set = new Set(TRACKS.map((t) => t.genre));
    return [...set].sort((a, b) => a.localeCompare(b, 'de'));
}

const normalize = (str) => String(str).toLowerCase().replace(/[^a-z0-9äöüß]+/g, '');

function filteredTracks() {
    const rawQuery = libraryState.query.trim();
    const q = normalize(rawQuery);
    const qLoose = rawQuery.toLowerCase();
    let list = TRACKS.filter((t) => {
        const genreOk = libraryState.genre === 'Alle' || t.genre === libraryState.genre;
        const queryOk = !q || normalize(t.name).includes(q) || normalize(t.genre).includes(q) || t.name.toLowerCase().includes(qLoose) || String(t.bpm || '').includes(qLoose);
        return genreOk && queryOk;
    });
    if (libraryState.sort === 'name') list = [...list].sort((a, b) => a.name.localeCompare(b.name, 'de'));
    else if (libraryState.sort === 'bpm') list = sortedByBpm(list);
    else list = [...list].sort((a, b) => (stats.plays[b.id] || 0) - (stats.plays[a.id] || 0) || a.name.localeCompare(b.name, 'de'));
    return list;
}

function renderLibraryList() {
    const listEl = $('#libraryList');
    const countEl = $('#resultCount');
    if (!listEl) return;
    const list = filteredTracks();
    if (countEl) countEl.textContent = `${list.length} ${list.length === 1 ? 'Titel' : 'Titel'}${libraryState.genre !== 'Alle' ? ` · ${libraryState.genre}` : ''}`;
    listEl.innerHTML = trackListHTML(list.map((t) => t.id), {
        ids: list.map((t) => t.id),
        label: libraryState.genre === 'Alle' ? 'Bibliothek' : libraryState.genre,
        type: 'library'
    });
    if (list.length === 0) {
        listEl.innerHTML = `<div class="empty-state">
            <span class="empty-icon">${icon('i-search')}</span>
            <b>Nichts gefunden</b>
            <p>Versuche einen anderen Begriff oder setze die Filter zurück.</p>
            <button class="btn btn-ghost" data-action="reset-library" style="margin-top:12px">Filter zurücksetzen</button>
        </div>`;
    }
    syncPlayer();
}

/* ---------- Statistik ---------- */
function renderStats() {
    const today = todaySeconds();
    const goal = settings.goal || DEFAULT_GOAL;
    const pct = clamp((today / 60) / goal * 100, 0, 100);
    const week = weekSeconds();
    const weekAvg = week / 7;
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const date = shiftDay(-i);
        const key = dayKey(date);
        days.push({
            key,
            date,
            seconds: stats.days[key] || 0,
            label: new Intl.DateTimeFormat('de-DE', { weekday: 'short' }).format(date).replace('.', ''),
            isToday: i === 0
        });
    }
    /* Achse auf schöne Stufen runden, damit Balken nicht an der Decke kleben */
    const peak = Math.max(600, ...days.map((d) => d.seconds));
    const stepMinutes = peak <= 3600 ? 30 : peak <= 7200 ? 60 : 120;
    const axisSeconds = Math.ceil(peak / 60 / stepMinutes) * stepMinutes * 60;

    const top = Object.entries(stats.plays || {})
        .map(([id, plays]) => ({ track: TRACK_BY_ID.get(Number(id)), plays }))
        .filter((x) => x.track)
        .sort((a, b) => b.plays - a.plays)
        .slice(0, 5);

    view.innerHTML = `
        <div class="view-head view-enter">
            <div>
                <p class="eyebrow"><span class="dot"></span> Dein Fortschritt</p>
                <h1 class="display">Konzentration, <em>die sich lohnt.</em></h1>
                <p class="view-head-sub">Jede Minute, die dein Timer läuft, wird hier zu deiner Fokus-Bilanz.</p>
            </div>
        </div>

        <div class="stat-cards">
            <div class="stat-card">
                <div class="stat-card-label">${icon('i-timer')} Heute</div>
                <div class="stat-card-value"><span data-today-minutes-plain>${Math.round(today / 60)}</span><small>Min</small></div>
                <div class="stat-card-foot">${pct >= 100 ? 'Tagesziel erreicht' : `Noch ${Math.max(0, goal - Math.round(today / 60))} Min bis zum Ziel`}</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-label">${icon('i-target')} Wochenfokus</div>
                <div class="stat-card-value"><span data-week-hours>${(week / 3600).toFixed(1)}</span><small>Std</small></div>
                <div class="stat-card-foot">Ø ${Math.round(weekAvg / 60)} Min pro Tag</div>
            </div>
            <div class="stat-card">
                <div class="stat-card-label">${icon('i-flame')} Serie</div>
                <div class="stat-card-value"><span data-streak>${streakDays()}</span><small>Tage</small></div>
                <div class="stat-card-foot">${streakDays() > 0 ? 'Bleib im Rhythmus' : 'Starte heute eine Serie'}</div>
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
                        <p class="hint" id="goalRemain">${pct >= 100 ? 'Tagesziel erreicht' : `Noch ${Math.max(0, goal - Math.round(today / 60))} Min bis zum Tagesziel`}</p>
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
                        <p>Deine Fokus-Favoriten</p>
                    </div>
                </div>
                ${top.length ? `<div class="top-list">
                    ${top.map((row, i) => `
                        <div class="top-item">
                            <span class="top-rank">${i + 1}</span>
                            <span class="top-art">${coverImg(row.track.cover)}</span>
                            <span class="top-meta"><b>${esc(row.track.name)}</b><span>${esc(row.track.genre)}${row.track.bpm ? ` · ${row.track.bpm} BPM` : ''}</span></span>
                            <span class="top-count">${row.plays}×</span>
                        </div>`).join('')}
                </div>` : `<div class="empty-state" style="padding:36px 12px">
                    <span class="empty-icon">${icon('i-headphones')}</span>
                    <b>Noch keine Wiedergaben</b>
                    <p>Starte einen Mix — deine Statistik füllt sich von selbst.</p>
                </div>`}
            </div>
        </div>
    `;
}

/* ---------- Detail ---------- */
function renderDetail(type, id) {
    if (type === 'mix') {
        const mix = MIX_BY_ID.get(id);
        if (!mix) return renderNotFound();
        const ids = mix.tracks;
        view.innerHTML = `
            <a class="detail-back" href="#/collections">${icon('i-arrow-left')} Sammlungen</a>
            <div class="detail-hero view-enter">
                <div class="detail-cover">${coverImg(mix.cover, { sizes: 'min(300px, 60vw)' })}</div>
                <div class="detail-info">
                    <p class="eyebrow" style="margin-bottom:0">${icon(mix.icon)} Kuratierte Sammlung</p>
                    <h1>${esc(mix.title)}</h1>
                    <div class="detail-sub">
                        <span>${esc(mix.tagline)}</span><span class="sep"></span>
                        <span>${ids.length} Titel</span><span class="sep"></span>
                        <span>${Math.round(ids.reduce((s, i) => s + (durations[i] || 210), 0) / 60)} Min</span>
                    </div>
                    <p class="detail-desc">${esc(mix.desc)}</p>
                    <div class="detail-actions">
                        <button class="btn btn-primary btn-lg" data-action="play-mix" data-mix="${mix.id}">${icon('i-play')} Abspielen</button>
                        <button class="btn btn-ghost" data-action="shuffle-mix" data-mix="${mix.id}">${icon('i-shuffle')} Mischen</button>
                        <button class="btn btn-ghost" data-action="timer-start-preset" data-minutes="25" data-mix="${mix.id}">${icon('i-timer')} 25-Min-Session</button>
                    </div>
                </div>
            </div>
            ${trackListHTML(ids, mixContext(mix))}
        `;
    } else {
        const pl = playlists.find((p) => p.id === id);
        if (!pl) return renderNotFound();
        const ids = pl.trackIds.filter((tid) => TRACK_BY_ID.has(tid));
        view.innerHTML = `
            <a class="detail-back" href="#/collections">${icon('i-arrow-left')} Sammlungen</a>
            <div class="detail-hero view-enter">
                <div class="detail-cover">${playlistCover(pl)}</div>
                <div class="detail-info">
                    <p class="eyebrow" style="margin-bottom:0">${icon('i-stack')} Deine Playlist</p>
                    <h1>${esc(pl.name)}</h1>
                    <div class="detail-sub">
                        <span>${ids.length} Titel</span><span class="sep"></span>
                        <span>${Math.round(ids.reduce((s, i) => s + (durations[i] || 210), 0) / 60)} Min</span>
                        <span class="sep"></span>
                        <span>Erstellt am ${new Intl.DateTimeFormat('de-DE', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(pl.createdAt || Date.now()))}</span>
                    </div>
                    <div class="detail-actions">
                        <button class="btn btn-primary btn-lg" data-action="play-playlist" data-playlist="${pl.id}">${icon('i-play')} Abspielen</button>
                        <button class="btn btn-ghost" data-action="shuffle-playlist" data-playlist="${pl.id}">${icon('i-shuffle')} Mischen</button>
                        <button class="btn btn-ghost" data-action="edit-playlist" data-playlist="${pl.id}">${icon('i-edit')} Bearbeiten</button>
                        <button class="icon-btn" data-action="playlist-menu" data-playlist="${pl.id}" data-menu-anchor aria-expanded="false" aria-label="Weitere Optionen">${icon('i-more')}</button>
                    </div>
                </div>
            </div>
            ${ids.length ? trackListHTML(ids, playlistContext(pl)) : `
                <div class="empty-state">
                    <span class="empty-icon">${icon('i-music')}</span>
                    <b>Diese Playlist ist noch leer</b>
                    <p>Füge Titel aus der Bibliothek hinzu, um deinen Mix zu bauen.</p>
                    <a class="btn btn-ghost" href="#/library" style="margin-top:12px">${icon('i-music')} Zur Bibliothek</a>
                </div>`}
        `;
    }
    syncPlayer();
}

function renderNotFound() {
    view.innerHTML = `
        <div class="empty-state" style="padding:120px 20px">
            <span class="empty-icon">${icon('i-search')}</span>
            <b>Seite nicht gefunden</b>
            <p>Diese Sammlung existiert nicht (mehr).</p>
            <a class="btn btn-ghost" href="#/" style="margin-top:12px">Zurück zum Fokus</a>
        </div>`;
}

/* ---------- Router ---------- */
function parseHash() {
    const raw = (location.hash || '#/').replace(/^#/, '');
    const parts = raw.split('/').filter(Boolean);
    if (!parts.length) return { name: 'home', param: null };
    if (parts[0] === 'mix' && parts[1]) return { name: 'detail', param: ['mix', parts[1]] };
    if (parts[0] === 'playlist' && parts[1]) return { name: 'detail', param: ['playlist', parts[1]] };
    if (['collections', 'library', 'stats'].includes(parts[0])) return { name: parts[0], param: null };
    return { name: 'home', param: null };
}

function renderRoute(keepPosition = false) {
    const parsed = parseHash();
    const changed = parsed.name !== route.name || String(parsed.param) !== String(route.param);
    route.name = parsed.name;
    route.param = parsed.param;

    for (const key in contexts) delete contexts[key];
    const scrollY = window.scrollY;
    if (route.name === 'home') renderHome();
    else if (route.name === 'collections') renderCollections();
    else if (route.name === 'library') renderLibrary();
    else if (route.name === 'stats') renderStats();
    else if (route.name === 'detail') renderDetail(route.param[0], route.param[1]);

    updateNav();
    syncPlayer();
    updateStatsSurfaces();
    if (!keepPosition) window.scrollTo(0, 0);
    else if (!changed) window.scrollTo(0, scrollY);
    return changed;
}

function updateNav() {
    const navName = route.name === 'detail' ? (route.param[0] === 'mix' ? 'collections' : 'collections') : route.name;
    $$('[data-nav]').forEach((el) => {
        el.classList.toggle('active', el.dataset.nav === navName);
    });
}

/* --------------------------------------------------------------------------
   11 · Player UI / Queue
   -------------------------------------------------------------------------- */

/* Scroll-Sperre für Overlays.
   Auf iOS reicht `overflow: hidden` nicht — das Gummiband reicht weiter an die
   Seite durch. Deshalb wird die Seite fixiert und die Position gemerkt, damit
   beim Schließen nichts springt. */
const scrollLock = { y: 0, count: 0 };

function lockScroll() {
    if (scrollLock.count === 0) {
        scrollLock.y = window.scrollY || window.pageYOffset || 0;
        document.body.style.top = `-${scrollLock.y}px`;
        document.body.classList.add('no-scroll');
    }
    scrollLock.count++;
}

function unlockScroll() {
    scrollLock.count = Math.max(0, scrollLock.count - 1);
    if (scrollLock.count > 0) return;
    const y = scrollLock.y;
    document.body.classList.remove('no-scroll');
    document.body.style.top = '';
    window.scrollTo(0, y);
}

function openPlayer() {
    if (!currentTrack()) return;
    playerEl.classList.add('open');
    playerEl.setAttribute('aria-hidden', 'false');
    lockScroll();
    renderQueue();
}

function closePlayer() {
    if (playerEl.classList.contains('open')) {
        playerEl.classList.remove('open', 'show-queue');
        playerEl.setAttribute('aria-hidden', 'true');
        unlockScroll();
    }
}

function renderQueue() {
    const list = $('#queueList');
    if (!list) return;
    if (!currentTrack()) {
        list.innerHTML = '<div class="queue-empty">Noch keine Warteschlange.</div>';
        return;
    }
    const label = playback.context ? playback.context.label : 'Warteschlange';
    const head = $('.queue-head h2');
    if (head) head.textContent = label;
    list.innerHTML = playback.queue.map((id, i) => {
        const t = TRACK_BY_ID.get(id);
        if (!t) return '';
        return `<li>
            <button class="queue-item ${i === playback.index ? 'is-current' : ''}" data-action="queue-jump" data-index="${i}">
                <span class="queue-item-index">${i === playback.index ? '▸' : pad(i + 1)}</span>
                <span class="queue-item-art">${coverImg(t.cover)}</span>
                <span class="queue-item-meta"><b>${esc(t.name)}</b><span>${esc(t.genre)}${t.bpm ? ` · ${t.bpm} BPM` : ''}</span></span>
            </button>
        </li>`;
    }).join('');
    const current = list.querySelector('.is-current');
    if (current) current.scrollIntoView({ block: 'nearest' });
}

function renderQueueIfVisible() {
    if (playerEl.classList.contains('open')) renderQueue();
}

function seekInit(el, useThumb) {
    const ratioFromEvent = (event) => {
        const rect = el.getBoundingClientRect();
        return clamp((event.clientX - rect.left) / rect.width, 0, 1);
    };
    el.addEventListener('pointerdown', (event) => {
        if (!audio.duration) return;
        el.classList.add('dragging');
        if (el.setPointerCapture) el.setPointerCapture(event.pointerId);
        const ratio = ratioFromEvent(event);
        if (useThumb) {
            const pct = `${ratio * 100}%`;
            const fill = $('#playerSeekFill');
            const thumb = $('#playerSeekThumb');
            if (fill) fill.style.width = pct;
            if (thumb) thumb.style.left = pct;
        }
        seekTo(ratio);
        const move = (e) => {
            const r = ratioFromEvent(e);
            if (useThumb) {
                const fill = $('#playerSeekFill');
                const thumb = $('#playerSeekThumb');
                if (fill) fill.style.width = `${r * 100}%`;
                if (thumb) thumb.style.left = `${r * 100}%`;
            }
            seekTo(r);
        };
        const up = () => {
            el.classList.remove('dragging');
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerup', up);
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerup', up);
    });
}

/* --------------------------------------------------------------------------
   12 · Playlist-Modals
   -------------------------------------------------------------------------- */
function playlistPickerMount(overlay, selectedIds, name = '') {
    const listEl = overlay.querySelector('#pickerList');
    const nameInput = overlay.querySelector('#playlistName');
    const countEl = overlay.querySelector('#pickCount');
    const selected = new Set(selectedIds);

    const paint = () => {
        if (countEl) countEl.innerHTML = `<b>${selected.size}</b> Titel ausgewählt`;
        overlay.querySelectorAll('.pick-row').forEach((row) => {
            row.classList.toggle('selected', selected.has(Number(row.dataset.track)));
        });
    };

    listEl.innerHTML = TRACKS.map((t) => `
        <div class="pick-row ${selected.has(t.id) ? 'selected' : ''}" data-track="${t.id}" role="button" tabindex="0">
            <span class="pick-art">${coverImg(t.cover)}</span>
            <span class="pick-meta"><b>${esc(t.name)}</b><span>${esc(t.genre)}${t.bpm ? ` · ${t.bpm} BPM` : ''}</span></span>
            <span class="pick-box">${icon('i-check')}</span>
        </div>`).join('');

    const toggle = (row) => {
        const id = Number(row.dataset.track);
        if (selected.has(id)) selected.delete(id);
        else selected.add(id);
        paint();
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
            const visible = !q || normalize(t.name).includes(q) || normalize(t.genre).includes(q);
            row.style.display = visible ? '' : 'none';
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
        onMount(overlay) {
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
                overlay.remove();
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
        onMount(overlay) {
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
                overlay.remove();
                            renderRoute(true);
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
        onMount(overlay) {
            overlay.querySelectorAll('[data-add]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const pl = playlists.find((p) => p.id === btn.dataset.add);
                    if (!pl || pl.trackIds.includes(trackId)) return;
                    pl.trackIds.push(trackId);
                    savePlaylists();
                    overlay.remove();
                    toast(`Zu „${pl.name}“ hinzugefügt`, 'i-check');
                    renderRoute(true);
                });
            });
            overlay.querySelector('[data-new]').addEventListener('click', () => {
                overlay.remove();
                openPlaylistCreator(trackId);
            });
        }
    });
}

/* --------------------------------------------------------------------------
   13 · Chime (sanfter Abschluss-Ton)
   -------------------------------------------------------------------------- */
function chime() {
    try {
        const ctx = ambientContext();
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
   14 · Events
   -------------------------------------------------------------------------- */
function handleAction(action, el) {
    switch (action) {
        case 'play-mix': {
            const mix = MIX_BY_ID.get(el.dataset.mix);
            if (!mix) return;
            const isSame = playback.context && playback.context.type === 'mix' && playback.context.id === mix.id;
            if (isSame) {
                togglePlay();
                return;
            }
            playContext(mix.tracks, 0, { id: mix.id, label: mix.title, cover: mix.cover, type: 'mix' });
            return;
        }
        case 'shuffle-mix': {
            const mix = MIX_BY_ID.get(el.dataset.mix);
            if (!mix) return;
            playback.shuffle = true;
            settings.shuffle = true;
            saveSettings();
            playContext(mix.tracks, Math.floor(Math.random() * mix.tracks.length), mixContext(mix));
                return;
        }
        case 'play-playlist': {
            const pl = playlists.find((p) => p.id === el.dataset.playlist);
            if (!pl || !pl.trackIds.length) return toast('Diese Playlist ist noch leer.');
            playContext(pl.trackIds, 0, playlistContext(pl));
            return;
        }
        case 'shuffle-playlist': {
            const pl = playlists.find((p) => p.id === el.dataset.playlist);
            if (!pl || !pl.trackIds.length) return toast('Diese Playlist ist noch leer.');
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
        case 'like': {
            toggleLike(Number(el.dataset.likeTrack));
            return;
        }
        case 'track-menu': {
            const track = TRACK_BY_ID.get(Number(el.dataset.track));
            if (!track) return;
            openMenu(el, [
                { icon: 'i-play', label: 'Jetzt abspielen', action: () => {
                    const ctxEntry = Object.values(contexts).reverse().find((c) => c.ids.includes(track.id));
                    if (ctxEntry) playContext(ctxEntry.ids, ctxEntry.ids.indexOf(track.id), { id: ctxEntry.id, label: ctxEntry.label, cover: ctxEntry.cover, type: ctxEntry.type });
                    else playContext([track.id], 0, { label: track.name, cover: track.cover, type: 'single' });
                } },
                { icon: 'i-queue', label: 'Als Nächstes', small: 'Warteschlange', action: () => {
                    const insertAt = playback.queue.length ? playback.index + 1 : 0;
                    playback.queue.splice(insertAt, 0, track.id);
                    if (playback.index < 0) playback.index = 0;
                    renderQueue();
                                } },
                { icon: liked.has(track.id) ? 'i-heart-fill' : 'i-heart', label: liked.has(track.id) ? 'Aus Favoriten entfernen' : 'Zu Favoriten', action: () => toggleLike(track.id) },
                { icon: 'i-stack', label: 'Zu Sammlung hinzufügen', action: () => openAddToPlaylist(track.id) }
            ]);
            return;
        }
        case 'playlist-menu': {
            const pl = playlists.find((p) => p.id === el.dataset.playlist);
            if (!pl) return;
            openMenu(el, [
                { icon: 'i-play', label: 'Abspielen', action: () => {
                    if (!pl.trackIds.length) return toast('Diese Playlist ist noch leer.');
                    playContext(pl.trackIds, 0, playlistContext(pl));
                } },
                { icon: 'i-edit', label: 'Umbenennen & bearbeiten', action: () => openPlaylistEditor(pl.id) },
                { icon: 'i-arrow-up-right', label: 'Öffnen', action: () => navigate(`#/playlist/${pl.id}`) },
                { icon: 'i-trash', label: 'Playlist löschen', danger: true, action: () => {
                    confirmDialog({
                        title: 'Playlist löschen?',
                        message: `„${pl.name}“ wird dauerhaft entfernt. Die Titel bleiben in der Bibliothek.`,
                        onConfirm: () => {
                            playlists = playlists.filter((p) => p.id !== pl.id);
                            savePlaylists();
                                                if (location.hash === `#/playlist/${pl.id}`) navigate('#/collections');
                            else renderRoute(true);
                        }
                    });
                } }
            ]);
            return;
        }
        case 'new-playlist':
            openPlaylistCreator();
            return;
        case 'edit-playlist':
            openPlaylistEditor(el.dataset.playlist);
            return;
        case 'ambient-toggle':
            toggleAmbient(el.dataset.ambientTileToggle);
            return;
        case 'ambient-focus-toggle':
            toggleAmbient(el.dataset.ambientChip);
            return;
        case 'preset': {
            const minutes = Number(el.dataset.preset);
            if (timer.state === 'running' || timer.state === 'paused') {
                timer.duration = minutes * 60;
                timer.remaining = minutes * 60;
                timer.state = 'idle';
                stopTimerLoop();
            }
            setPreset(minutes);
            return;
        }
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
        case 'check-update':
            if (window.bmCheckUpdate) window.bmCheckUpdate();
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
            renderQueue();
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
            renderRoute(true);
            return;
        }
        case 'reset-library': {
            libraryState.query = '';
            libraryState.genre = 'Alle';
            renderRoute(true);
            return;
        }
        case 'timer-start-preset': {
            const minutes = Number(el.dataset.minutes) || 25;
            const mix = el.dataset.mix ? MIX_BY_ID.get(el.dataset.mix) : null;
            setPreset(minutes);
            if (mix) playContext(mix.tracks, 0, mixContext(mix));
            if (timer.state !== 'running') timerToggle();
            return;
        }
        default:
    }
}

/* Globaler Klick-Handler */
document.addEventListener('click', (event) => {
    const actionEl = event.target.closest('[data-action]');
    if (actionEl) {
        event.preventDefault();
        handleAction(actionEl.dataset.action, actionEl);
        const action = actionEl.dataset.action;
        if (action !== 'track-menu' && action !== 'playlist-menu') $('.popover')?.remove();
        return;
    }
    const row = event.target.closest('.track-row');
    if (row && !event.target.closest('button, a, input')) {
        const trackId = Number(row.dataset.trackRow);
        const ctxEntry = Object.values(contexts).reverse().find((c) => c.ids.includes(trackId));
        if (ctxEntry) {
            if (currentTrack() && currentTrack().id === trackId) togglePlay();
            else playContext(ctxEntry.ids, ctxEntry.ids.indexOf(trackId), { id: ctxEntry.id, label: ctxEntry.label, cover: ctxEntry.cover, type: ctxEntry.type });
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
    // Player actions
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
            const labels = { off: 'Wiederholen aus', all: 'Ganze Warteschlange wiederholen', one: 'Titel wiederholen' };
            } else if (action === 'mute') {
            audio.muted = !audio.muted;
            updateVolumeUI();
        } else if (action === 'seek') {
            // handled by pointer
        }
        return;
    }
    // Navigation
    const navA = event.target.closest('a[href^="#/"]');
    if (navA) {
        const href = navA.getAttribute('href');
        if (href === '#/' || href.startsWith('#/collections')) {
            closePlayer();
            closeOverlays();
        }
    }
    if (!event.target.closest('.popover') && !event.target.closest('[data-menu-anchor]')) {
        $('.popover')?.remove();
    }
});

document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.matches('[data-ambient-range]')) {
        setAmbient(target.dataset.ambientRange, Number(target.value) / 100);
    }
    if (target.id === 'playerVolume') {
        setVolume(Number(target.value));
    }
});

document.addEventListener('input', (event) => {
    const target = event.target;
    if (target.matches('[data-ambient-range]')) {
        target.style.setProperty('--fill', `${target.value}%`);
        setAmbient(target.dataset.ambientRange, Number(target.value) / 100);
    }
    if (target.id === 'playerVolume') {
        target.style.setProperty('--fill', `${Number(target.value) * 100}%`);
        setVolume(Number(target.value));
    }
    if (target.id === 'librarySearch') {
        libraryState.query = target.value;
        $('#searchField')?.classList.toggle('has-value', !!target.value);
        renderLibraryList();
        return;
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        if ($('.overlay')) {
            $('.overlay').remove();
            return;
        }
        if ($('.popover')) {
            $('.popover').remove();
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

/* Audio events */
audio.addEventListener('play', () => { syncPlayer(); syncFocusMode(); });
audio.addEventListener('pause', () => {
    stopPlaceholder();
    syncPlayer();
    syncFocusMode();
});
/* Fortschritt über rAF statt bei jedem timeupdate neu layouten. */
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
        durations[t.id] = Math.round(audio.duration);
        write(LS.durations, durations);
        const row = document.querySelector(`[data-track-row="${t.id}"] .track-dur`);
        if (row) row.textContent = fmtClock(audio.duration);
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
    /* Während einer laufenden Fokus-Session läuft der Soundtrack weiter. */
    if (atEnd && timer.state === 'running' && playback.queue.length > 1) {
        playback.history.push(playback.index);
        playQueueAt(0);
        return;
    }
    nextTrack(true);
});
audio.addEventListener('playing', () => {
    playback.errors = 0;
    stopPlaceholder();
    ensureAmbientNodes();
    if (audio.volume < settings.volume - 0.02) fadeTo(settings.volume, 420);
});

function ensureAmbientNodes() {
    AMBIENTS.forEach((a) => {
        const level = ambientLevel(a.id);
        if (level > 0.001 && !ambient.nodes[a.id] && ambient.ctx) {
            setAmbient(a.id, level);
        }
    });
}
audio.addEventListener('waiting', () => setBuffering(true));
audio.addEventListener('stalled', () => setBuffering(true));
audio.addEventListener('playing', () => setBuffering(false));
audio.addEventListener('canplay', () => setBuffering(false));
audio.addEventListener('pause', () => setBuffering(false));
audio.addEventListener('error', () => {
    const t = currentTrack();
    stopPlaceholder();
    setBuffering(false);
    playback.errors = (playback.errors || 0) + 1;
    if (!navigator.onLine) {
        document.body.classList.remove('is-playing');
        toast('Du bist offline — die Musik pausiert, der Timer läuft weiter.', 'i-waves');
        return;
    }
    if (playback.errors <= 2) {
        toast(`„${t ? t.name : 'Titel'}“ konnte nicht geladen werden — nächster Titel.`, 'i-waves');
        setTimeout(() => nextTrack(true), 700);
    } else {
        toast('Audio-Quelle nicht erreichbar. Prüfe deine Verbindung.', 'i-waves');
        audio.pause();
    }
});

/* Player-Overlay öffnen/schließen per Klick auf Mini-Cover etc. */
$('#mini').addEventListener('click', (event) => {
    if (event.target.closest('[data-player="toggle"], [data-player="like"], [data-player="prev"], [data-player="next"]')) return;
    if (event.target.closest('.mini-seek')) return;
    openPlayer();
});

/* --------------------------------------------------------------------------
   15 · Fokus-Modus
   -------------------------------------------------------------------------- */
function renderFocusAmbient() {
    const wrap = $('#focusAmbient');
    if (!wrap) return;
    wrap.innerHTML = AMBIENTS.map((a) => {
        const on = ambientLevel(a.id) > 0.001;
        return `<button class="ambient-chip ${on ? 'on' : ''}" data-action="ambient-focus-toggle" data-ambient-chip="${a.id}" aria-pressed="${on}">${icon(a.icon)} ${esc(a.label)}</button>`;
    }).join('');
}

function openFocusMode() {
    renderFocusAmbient();
    focusModeEl.classList.add('open');
    focusModeEl.setAttribute('aria-hidden', 'false');
    lockScroll();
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
    unlockScroll();
}

/* --------------------------------------------------------------------------
   16 · Metadaten-Sonde
   Lädt Dauer-Infos im Hintergrund (nur wenige parallel, nur wenn online).
   -------------------------------------------------------------------------- */
/* Dauer-Ermittlung: läuft höchstens einmal pro Sitzung und höchstens mit
   zwei Anfragen gleichzeitig. Vorher feuerte jeder Reiterwechsel bis zu
   14 versteckte Audio-Requests gegen Dropbox — das blockierte Bilder und
   ließ die App träge wirken. */
const probe = { queue: [], active: 0, max: 1, seen: new Set(), booted: false };

function queueDurationProbe(ids) {
    if (!navigator.onLine) return;
    const list = (ids || []).filter((id) => {
        if (!TRACK_BY_ID.has(id) || durations[id] || probe.seen.has(id)) return false;
        probe.seen.add(id);
        return true;
    });
    probe.queue = [...probe.queue, ...list];
    pumpDurationProbe();
}

/* Nur die tatsächlich sichtbaren Titel bekommen eine Dauer-Probe —
   begrenzt, damit Musikdaten nie mit den Covern um Bandbreite streiten. */
function probeVisibleDurations() {
    if (probe.booted) return;
    probe.booted = true;
    const ids = [];
    $$('#view [data-track-row]').forEach((row) => {
        const id = Number(row.dataset.trackRow);
        if (id && ids.length < 6) ids.push(id);
    });
    queueDurationProbe(ids);
}

function pumpDurationProbe() {
    while (probe.active < probe.max && probe.queue.length) {
        const id = probe.queue.shift();
        const track = TRACK_BY_ID.get(id);
        if (!track || durations[id]) continue;
        probe.active++;
        const audioProbe = document.createElement('audio');
        audioProbe.preload = 'metadata';
        audioProbe.muted = true;
        let done = false;
        const finish = () => {
            if (done) return;
            done = true;
            probe.active--;
            audioProbe.src = '';
            pumpDurationProbe();
        };
        const timerId = setTimeout(finish, 12000);
        audioProbe.addEventListener('loadedmetadata', () => {
            clearTimeout(timerId);
            if (audioProbe.duration && isFinite(audioProbe.duration) && audioProbe.duration > 1) {
                durations[id] = Math.round(audioProbe.duration);
                write(LS.durations, durations);
                const row = document.querySelector(`[data-track-row="${id}"] .track-dur`);
                if (row) row.textContent = fmtClock(durations[id]);
            }
            finish();
        }, { once: true });
        audioProbe.addEventListener('error', () => {
            clearTimeout(timerId);
            finish();
        }, { once: true });
        audioProbe.src = track.src;
    }
}

/* --------------------------------------------------------------------------
   17 · Init
   -------------------------------------------------------------------------- */
function init() {
    /* Seek-Bereiche */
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
    if (miniSeek) {
        miniSeek.addEventListener('click', (event) => {
            if (!audio.duration) return;
            const rect = miniSeek.getBoundingClientRect();
            seekTo((event.clientX - rect.left) / rect.width);
        });
    }

    audio.volume = settings.volume;

    playback.shuffle = !!settings.shuffle;
    playback.repeat = settings.repeat || 'off';

    if (!PRESETS.includes(settings.preset)) settings.preset = 25;
    timer.duration = settings.preset * 60;
    timer.remaining = settings.preset * 60;

    /* Laufende oder pausierte Session aus der letzten Sitzung zurückholen.
       Das ist auch für Auto-Updates wichtig: ein Reload darf keine
       Fokus-Session vernichten. */
    if (restoreTimer() && timer.state === 'running') {
        startTimerLoop();
    }

    window.addEventListener('hashchange', () => {
        closePlayer();
        closeOverlays();
        renderRoute();
    });
    window.addEventListener('popstate', () => {
        closePlayer();
        closeOverlays();
        renderRoute();
    });

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) saveStats();
    });
    window.addEventListener('online', () => {
        updateConnection();
    });
    window.addEventListener('offline', () => {
        updateConnection();
        toast('Offline — Timer läuft weiter, Musik pausiert', 'i-waves');
    });

    window.addEventListener('pagehide', () => {
        saveStats();
        saveTimer();
        probe.queue = [];
    });

    renderRoute();
    updateVolumeUI();
    updateStatsSurfaces();
    syncAmbientUI();
    renderTimer();
    updateSeekUI();
    syncLikeButtons();
    updateConnection();

    /* Dauer-Metadaten erst nach dem ersten Nutzerkontakt (oder nach 12 s
       Leerlauf). Direkt nach dem Start konkurriert sonst jeder Request mit
       den Covern um dieselbe Leitung. */
    const scheduleProbe = () => {
        const start = () => probeVisibleDurations();
        ['pointerdown', 'keydown', 'touchstart'].forEach((evt) => {
            window.addEventListener(evt, start, { once: true, passive: true });
        });
        setTimeout(start, 12000);
    };
    scheduleProbe();

    /* URL-Sync für Nav */
    if (!location.hash) history.replaceState(null, '', '#/');

    /* Versionsanzeige ist unabhängig vom Service Worker — sie soll auch dann
       stimmen, wenn die Registrierung scheitert (z. B. im privaten Modus). */
    paintVersionLabel();

    /* PWA: Service Worker registrieren (nur über http/https) */
    if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
        window.addEventListener('load', () => setupUpdater());
    }
}

/* --------------------------------------------------------------------------
   Automatische Updates
   --------------------------------------------------------------------------
   Die App-Shell läuft „Netzwerk zuerst“, ist online also ohnehin frisch.
   Zusätzlich prüft die App beim Start, beim Zurückkehren in den Vordergrund
   und alle 30 Minuten nach einer neuen SW-Version. Findet sie eine, übernimmt
   sie diese und lädt einmal neu — Playlists, Favoriten und Statistiken liegen
   in localStorage und bleiben dabei unberührt.

   Läuft gerade Musik, wird der Reload verschoben, bis sie pausiert: ein
   Update soll niemals mitten in einen Track grätschen.
   -------------------------------------------------------------------------- */
const APP_VERSION = '2026.11.29.2';

function paintVersionLabel() {
    const label = $('#updateLabel');
    if (label) label.textContent = `Version ${APP_VERSION}`;
}

/* Manueller Anstoß — wichtig für installierte Apps, die lange im Hintergrund
   lagen: ein Tipp genügt. Gibt es keinen Service Worker (privater Modus,
   älterer Browser), holt ein Reload die frische Version direkt vom Netz. */
window.bmCheckUpdate = async () => {
    if (requestUpdateCheck) {
        requestUpdateCheck();
        return;
    }
    if (!navigator.onLine) {
        toast('Offline — Update-Prüfung später', 'i-download');
        return;
    }
    flushState();
    location.reload();
};
const UPDATE_CHECK_MS = 30 * 60 * 1000;
const RELOAD_FLAG = 'bm.reloadedAt';
let updatePending = false;
let reloading = false;
/* Wird von setupUpdater gesetzt; ohne Service Worker bleibt der Rückfall aktiv. */
let requestUpdateCheck = null;

/* Vor dem Reload alles hart sichern, damit offene Änderungen nicht verloren gehen. */
function flushState() {
    try {
        saveSettings();
        write(LS.playlists, playlists);
        write(LS.likes, [...liked]);
        write(LS.stats, stats);
        write(LS.durations, durations);
        write(LS.recent, recent);
        saveTimer();
    } catch (err) { /* Speicher voll — was geschrieben ist, bleibt geschrieben */ }
}

/* Nimmt ein bereitliegendes Update an.
   Bewusst ohne Rücksicht auf laufende Musik: Wer die App nachts schließt,
   bekommt sonst nie ein Update, weil der Reload auf eine Pause wartet, die
   nie kommt. Der Zustand (inklusive Timer) ist gesichert, der Neustart
   dauert wenige Zehntelsekunden. */
function takeUpdate() {
    if (!updatePending || reloading) return;
    reloading = true;
    const last = Number(sessionStorage.getItem(RELOAD_FLAG) || 0);
    if (Date.now() - last < 15000) {  /* Schleifenschutz */
        reloading = false;
        return;
    }
    sessionStorage.setItem(RELOAD_FLAG, String(Date.now()));
    flushState();
    location.reload();
}

function setupUpdater() {
    const sw = navigator.serviceWorker;
    /* Nur eine bereits kontrollierte Seite muss neu laden. Bei der allerersten
       Installation hat die Seite noch keinen Controller — dort wäre ein
       Reload unnötig und würde die User Experience stören. */
    const hadController = !!sw.controller;
    let registration = null;
    let checking = false;

    const paintUpdateLabel = () => {
        const label = $('#updateLabel');
        if (!label) return;
        label.textContent = updatePending ? 'Neue Version bereit' : `Version ${APP_VERSION}`;
        const dot = $('#updateDot');
        if (dot) dot.classList.toggle('is-fresh', updatePending);
    };

    const requestUpdate = () => {
        if (!hadController) return;
        if (!updatePending) toast('Neue Version wird geladen …', 'i-download');
        updatePending = true;
        paintUpdateLabel();
        takeUpdate();
    };

    /* Der Versions-Button übergibt hierher, sobald ein Service Worker da ist. */
    requestUpdateCheck = async () => {
        paintUpdateLabel();
        if (!navigator.onLine) {
            toast('Offline — Update-Prüfung später', 'i-download');
            return;
        }
        if (!registration) {
            try { registration = await sw.register('sw.js', { updateViaCache: 'none' }); } catch (err) { /* egal */ }
        }
        checking = false;
        await check();
        /* Der SW antwortet über 'message'/'controllerchange'; bleibt es ruhig,
           ist die App bereits aktuell. */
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
        if (!registration || checking || !navigator.onLine) return;
        checking = true;
        try {
            await registration.update();
            if (registration.waiting) requestUpdate();
            if (registration.installing) watch(registration.installing);
        } catch (err) { /* offline oder Update-Server nicht erreichbar */ }
        checking = false;
    };

    sw.addEventListener('message', (event) => {
        if (event.data && event.data.type === 'bm:update') requestUpdate();
    });

    sw.addEventListener('controllerchange', requestUpdate);

    const boot = async () => {
        try {
            registration = await sw.register('sw.js', { updateViaCache: 'none' });
            watch(registration.installing || registration.waiting);
            if (registration.waiting) requestUpdate();

            window.setInterval(check, UPDATE_CHECK_MS);

            /* Beim Zurückkehren aus dem Hintergrund sofort prüfen. Auf dem
               Homescreen passiert das nach jedem Entsperren — so wird ein
               Update bemerkt, ohne dass man die App neu starten muss. */
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState !== 'visible') return;
                check();
                /* Zweite Chance nach kurzer Wartezeit: direkt nach dem
                   Aufwachen ist das Netz manchmal noch nicht bereit. */
                window.setTimeout(check, 3000);
            });

            window.addEventListener('online', check);
            window.addEventListener('pageshow', (event) => {
                if (event.persisted) check();
            });
            paintUpdateLabel();
            check();
        } catch (err) { /* offline nicht verfügbar */ }
    };

    boot();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
