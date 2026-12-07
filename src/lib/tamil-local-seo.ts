export interface TnLocalProfile {
  slug: string;
  enName: string;
  taName: string;
  enCorridors: string;
  enIndustrySummary: string;
  enAntiScamTip: string;
  taKeywords: string[];
  taTitle: string;
  taH1: string;
  taDescription: string;
  taLocalContext: string;
  taFaqs: { q: string; a: string }[];
}

export const TN_LOCAL_PROFILES: Record<string, TnLocalProfile> = {
  'tamil-nadu': {
    slug: 'tamil-nadu',
    enName: 'Tamil Nadu',
    taName: 'தமிழ்நாடு',
    enCorridors: 'Chennai OMR, Coimbatore Peelamedu, Tiruppur Knitwear Belt, Hosur SIPCOT, Madurai & Trichy',
    enIndustrySummary:
      'Tamil Nadu hosts India’s largest concentration of TNPSC/TRB competitive exam circles alongside IT corridors (Chennai/Coimbatore), automotive EV clusters (Hosur/Chengalpattu), and textile manufacturing (Tiruppur/Erode).',
    enAntiScamTip:
      'Never pay cash deposits or training-kit fees for purported government or SIPCOT factory job offers.',
    taKeywords: ['தமிழ்நாடு வாட்ஸ்அப் குரூப்', 'TNPSC படிப்பு குழுக்கள்', 'தமிழ் வேலைவாய்ப்பு குழு'],
    taTitle: 'தமிழ்நாடு வாட்ஸ்அப், டெலிகிராம் & அரட்டை குழுக்கள் (2027)',
    taH1: 'தமிழ்நாடு வாட்ஸ்அப் & சமூக குழுக்கள் – மாவட்ட வாரியான பட்டியல்',
    taDescription:
      'தமிழ்நாடு முழுவதும் உள்ள வேலைவாய்ப்பு, TNPSC படிப்பு, தொழில்முனைவோர் மற்றும் நகர வாட்ஸ்அப், டெலிகிராம், அரட்டை குழுக்களை இணைப்பதன் மூலம் பயனடையுங்கள்.',
    taLocalContext:
      'தமிழ்நாட்டில் சென்னை IT பணிகள், கோவை மற்றும் திருப்பூர் ஆடை தொழில், ஓசூர் சிப்காட் தொழிற்சாலைகள் மற்றும் அனைத்து மாவட்ட TNPSC தேர்வு தயாரிப்பு சமூகங்கள் ஒரே இடத்தில் வகைப்படுத்தப்பட்டுள்ளன.',
    taFaqs: [
      {
        q: 'தமிழ்நாடு வாட்ஸ்அப் மற்றும் டெலிகிராம் குழுக்களில் சேருவது இலவசமா?',
        a: 'ஆம். JoinGroupLinks.in தளத்தில் பட்டியலிடப்பட்டுள்ள அனைத்து பொது சமூக குழு இணைப்புகளும் முற்றிலும் இலவசமானவை.',
      },
      {
        q: 'TNPSC மற்றும் அரசு வேலைவாய்ப்பு தகவல்களை எவ்வாறு சரிபார்ப்பது?',
        a: 'குழுக்களில் பகிரப்படும் அறிவிப்புகளை எப்போதும் tnpsc.gov.in போன்ற அதிகாரப்பூர்வ அரசு இணையதளங்களில் உறுதிப்படுத்திக் கொள்ளுங்கள்.',
      },
    ],
  },
  chennai: {
    slug: 'chennai',
    enName: 'Chennai',
    taName: 'சென்னை',
    enCorridors: 'OMR IT Expressway, Guindy Industrial Estate, DLF IT Park (Porur), TIDEL Park & Ambattur',
    enIndustrySummary:
      'Peak campus and lateral walk-in hiring spans January–March and June–September across OMR, Taramani, Guindy, and Porur software campuses, alongside strong B2B logistics and home-service networks.',
    enAntiScamTip:
      'Genuine Chennai IT companies never charge "security deposits", "laptop fees", or upfront registration charges in WhatsApp walk-in threads.',
    taKeywords: ['சென்னை வேலைவாய்ப்பு வாட்ஸ்அப் குரூப்', 'சென்னை IT வேலைகள்', 'சென்னை தமிழ் குழுக்கள்'],
    taTitle: 'சென்னை வாட்ஸ்அப் குழுக்கள் – வேலைவாய்ப்பு, கல்வி & தொழில் (2027)',
    taH1: 'சென்னை வேலைவாய்ப்பு, கல்வி மற்றும் தொழில்நுட்ப வாட்ஸ்அப் குழுக்கள்',
    taDescription:
      'சென்னை OMR, கிண்டி, போரூர் IT வேலைவாய்ப்பு, மாணவர்கள், வணிகர்கள் மற்றும் உள்ளூர் சமூக வாட்ஸ்அப், டெலிகிராம் குழுக்கள்.',
    taLocalContext:
      'சென்னை OMR, தரமணி டைடல் பார்க், கிண்டி மற்றும் போரூர் பகுதியில் நடைபெறும் நேரடி நேர்காணல்கள் (Walk-ins), அறை வாடகை/PG தகவல்கள் மற்றும் தொழில்முறை நெட்வொர்க்கிங் குழுக்களை இங்கே காணலாம்.',
    taFaqs: [
      {
        q: 'சென்னை IT வேலைவாய்ப்பு குழுக்களில் புதிய பட்டதாரிகள் சேரலாமா?',
        a: 'ஆம். மென்பொருள் மேம்பாடு, சோதனை (Testing) மற்றும் Walk-in அறிவிப்புகளைப் பகிரும் பொது குழுக்களில் சேர்ந்து பயன்பெறலாம்.',
      },
      {
        q: 'சென்னை குழுக்களில் பணம் செலுத்தி வேலை வாங்கித் தருவதாக கூறினால் என்ன செய்வது?',
        a: 'எந்தவொரு நேர்காணலுக்கும் முன்பணம் அல்லது பதிவு கட்டணம் செலுத்த வேண்டாம்; அந்த இணைப்பை உடனடியாக Report செய்யவும்.',
      },
    ],
  },
  coimbatore: {
    slug: 'coimbatore',
    enName: 'Coimbatore',
    taName: 'கோயம்புத்தூர்',
    enCorridors: 'Peelamedu, TIDEL Park Coimbatore, Saravanampatti IT SEZ, SIDCO Kurichi & Pollachi Road',
    enIndustrySummary:
      'Coimbatore combines SaaS/IT teams around Saravanampatti & Peelamedu with precision CNC, pump manufacturing, foundry SMEs, and strong engineering college placement networks.',
    enAntiScamTip:
      'Verify MSME supplier GST details before transferring B2B advances discovered in trade groups.',
    taKeywords: ['கோயம்புத்தூர் வாட்ஸ்அப் குரூப்', 'கோவை வேலைவாய்ப்பு', 'கோவை தொழில் குழுக்கள்'],
    taTitle: 'கோயம்புத்தூர் வாட்ஸ்அப் குழுக்கள் – தொழில், கல்வி & வேலைகள்',
    taH1: 'கோயம்புத்தூர் (கோவை) வாட்ஸ்அப் மற்றும் டெலிகிராம் குழுக்கள்',
    taDescription:
      'கோயம்புத்தூர் பீளமேடு, சரவணம்பட்டி IT, இயந்திரத் தொழில் மற்றும் மாணவர் சமூகங்களுக்கான வாட்ஸ்அப் குழு இணைப்புகள்.',
    taLocalContext:
      'கோவை சரவணம்பட்டி, பீளமேடு தொழில்நுட்ப பூங்காக்கள், SIDCO உற்பத்தி நிறுவனங்கள் மற்றும் பொறியியல் கல்லூரி மாணவர் கலந்துரையாடல் குழுக்கள் இதில் அடங்கும்.',
    taFaqs: [
      {
        q: 'கோவை தொழில்முனைவோர் குழுக்களில் வணிக விளம்பரங்கள் அனுமதிக்கப்படுமா?',
        a: 'ஒவ்வொரு குழுவின் நிர்வாகி (Admin) விதிகளைப் பொறுத்தது; அனுமதி பெற்ற பிறகே வணிகத் தகவல்களைப் பகிரவும்.',
      },
    ],
  },
  tiruppur: {
    slug: 'tiruppur',
    enName: 'Tiruppur',
    taName: 'திருப்பூர்',
    enCorridors: 'Avinashi Road, Palladam Road, Kumaran Road Knitwear Hub & TEA Export Zones',
    enIndustrySummary:
      'Known globally as India’s Knitwear Capital, Tiruppur groups focus on apparel manufacturing, garment merchandiser jobs, yarn/fabric sourcing, job-work capacity, and textile machinery support.',
    enAntiScamTip:
      'Always verify garment exporter credentials and inspect sample terms before fulfilling bulk job-work orders.',
    taKeywords: ['திருப்பூர் ஆடை உற்பத்தியாளர்கள்', 'திருப்பூர் வாட்ஸ்அப் குரூப்', 'திருப்பூர் வேலைவாய்ப்பு'],
    taTitle: 'திருப்பூர் வாட்ஸ்அப் குழுக்கள் – ஆடை உற்பத்தி & வேலைவாய்ப்பு',
    taH1: 'திருப்பூர் ஆடை உற்பத்தியாளர்கள் & வேலைவாய்ப்பு வாட்ஸ்அப் குழுக்கள்',
    taDescription:
      'திருப்பூர் பின்னலாடை தொழில், மெர்ச்சண்டைசர் வேலைகள், நூல்/துணி வணிகம் மற்றும் உள்ளூர் சமூக வாட்ஸ்அப் குழுக்கள்.',
    taLocalContext:
      'பின்னலாடை ஏற்றுமதி நிறுவனங்கள், தையல் மற்றும் மெர்ச்சண்டைசிங் வேலைவாய்ப்புகள், மற்றும் ஜவுளி வணிக தொடர்புகளுக்கான திருப்பூர் குழுக்கள்.',
    taFaqs: [
      {
        q: 'திருப்பூர் ஆடை உற்பத்தி குழுக்களில் சிறு வணிகர்கள் இணையலாமா?',
        a: 'ஆம். துணி விற்பனையாளர்கள், உற்பத்தியாளர்கள் மற்றும் பணி ஒப்பந்ததாரர்கள் குழு விதிகளுக்குட்பட்டு இணையலாம்.',
      },
    ],
  },
  madurai: {
    slug: 'madurai',
    enName: 'Madurai',
    taName: 'மதுரை',
    enCorridors: 'ELCOT IT Park Vadapalanji, KK Nagar, Anna Nagar & Mattuthavani Commercial Hub',
    enIndustrySummary:
      'Madurai serves as Southern Tamil Nadu’s hub for TNPSC/SSC coaching academies, medical education, textile retail, and regional ELCOT software operations.',
    enAntiScamTip:
      'Cross-verify exam notes and government recruitment dates directly against official TNPSC and UPSC portals.',
    taKeywords: ['மதுரை வாட்ஸ்அப் குரூப்', 'மதுரை TNPSC குழுக்கள்', 'மதுரை வேலைவாய்ப்பு'],
    taTitle: 'மதுரை வாட்ஸ்அப் குழுக்கள் – TNPSC, கல்வி & உள்ளூர் செய்திகள்',
    taH1: 'மதுரை வாட்ஸ்அப் மற்றும் டெலிகிராம் சமூக குழுக்கள்',
    taDescription:
      'மதுரை TNPSC தேர்வு தயாரிப்பு, மாணவர் வழிகாட்டல், உள்ளூர் வணிகம் மற்றும் வேலைவாய்ப்பு வாட்ஸ்அப் குழுக்கள்.',
    taLocalContext:
      'தென் தமிழகத்தின் கல்வி மற்றும் போட்டித் தேர்வு மையமான மதுரையில் TNPSC, கல்லூரி படிப்பு மற்றும் வணிக சமூக குழுக்களைப் பார்வையிடலாம்.',
    taFaqs: [
      {
        q: 'மதுரை TNPSC படிப்பு குழுக்கள் தேர்வுக்கு உதவுமா?',
        a: 'சக மாணவர்களுடன் சந்தேகங்களைத் தீர்க்கவும் பாடக் குறிப்புகளைப் பகிரவும் உதவும்; அதிகாரப்பூர்வ பாடத்திட்டத்துடன் இணைந்து படியுங்கள்.',
      },
    ],
  },
  salem: {
    slug: 'salem',
    enName: 'Salem',
    taName: 'சேலம்',
    enCorridors: 'SALEM Steel Plant Zone, Dalmia Board, Five Roads, Omalur & Sago Commercial Belt',
    enIndustrySummary:
      'Salem communities highlight stainless steel trading, sago/agro industries, silver craft, textiles, and local engineering student cohorts.',
    enAntiScamTip:
      'Do not share OTPs or identity cards publicly inside commercial deal chats.',
    taKeywords: ['சேலம் வாட்ஸ்அப் குரூப்', 'சேலம் வணிகம்', 'சேலம் வேலைகள்'],
    taTitle: 'சேலம் வாட்ஸ்அப் குழுக்கள் – தொழில், கல்வி & வேலைவாய்ப்பு',
    taH1: 'சேலம் வாட்ஸ்அப் & டெலிகிராம் சமூக குழுக்கள்',
    taDescription:
      'சேலம் இரும்பு மற்றும் ஜவ்வரிசி தொழில், மாணவர்கள், வணிகர்கள் மற்றும் வேலைவாய்ப்பு வாட்ஸ்அப் குழுக்கள்.',
    taLocalContext:
      'சேலம் எஃகு, கைத்தறி நெசவு மற்றும் விவசாய வணிகத் துறைகளுடன் உள்ளூர் கல்வி மற்றும் வேலைவாய்ப்பு குழுக்கள்.',
    taFaqs: [
      {
        q: 'சேலம் உள்ளூர் குழுக்களில் சேர பதிவு தேவையா?',
        a: 'இல்லை. JoinGroupLinks.in வழியாக இலவசமாக நேரடி அழைப்பு இணைப்புகளைப் பார்க்கலாம்.',
      },
    ],
  },
  trichy: {
    slug: 'trichy',
    enName: 'Trichy',
    taName: 'திருச்சி',
    enCorridors: 'BHEL Thuvakudi, NIT Trichy Belt, Thillai Nagar, Woraiyur & ELCOT Navalpattu',
    enIndustrySummary:
      'Central Tamil Nadu’s engineering powerhouse featuring BHEL fabrication vendors, university STEM communities, and TNPSC preparation networks.',
    enAntiScamTip:
      'Verify official BHEL or public-sector apprenticeship notices exclusively on official govt portals.',
    taKeywords: ['திருச்சி வாட்ஸ்அப் குரூப்', 'திருச்சி கல்வி குழுக்கள்', 'திருச்சி வேலைவாய்ப்பு'],
    taTitle: 'திருச்சி வாட்ஸ்அப் குழுக்கள் – கல்வி, BHEL & வேலைவாய்ப்பு',
    taH1: 'திருச்சிராப்பள்ளி (திருச்சி) வாட்ஸ்அப் குழுக்கள்',
    taDescription:
      'திருச்சி பொறியியல், TNPSC போட்டித் தேர்வு, உள்ளூர் தொழில் மற்றும் சமூக வாட்ஸ்அப் குழு இணைப்புகள்.',
    taLocalContext:
      'திருச்சி துவாக்குடி BHEL, நவல்பட்டு ELCOT மற்றும் உயர்கல்வி மையங்களுக்கான மாணவர் மற்றும் தொழில்முறை குழுக்கள்.',
    taFaqs: [
      {
        q: 'திருச்சி பொறியியல் மாணவர்கள் தொழில்நுட்ப குழுக்களில் சேரலாமா?',
        a: 'ஆம். Java, Python மற்றும் முழு அடுக்கு மேம்பாட்டுக் குழுக்களில் இலவசமாக இணையலாம்.',
      },
    ],
  },
  erode: {
    slug: 'erode',
    enName: 'Erode',
    taName: 'ஈரோடு',
    enCorridors: 'Perundurai SIPCOT, Texvalley Market, Erode Turmeric Market & Chithode',
    enIndustrySummary:
      'Erode connects agricultural spice merchants, powerloom weavers, dyed fabrics, and Perundurai SIPCOT industrial professionals.',
    enAntiScamTip:
      'Confirm wholesale commodity terms in writing before dispatching consignments.',
    taKeywords: ['ஈரோடு வாட்ஸ்அப் குரூப்', 'ஈரோடு மஞ்சள் மற்றும் ஜவுளி வணிகம்'],
    taTitle: 'ஈரோடு வாட்ஸ்அப் குழுக்கள் – ஜவுளி, மஞ்சள் வணிகம் & வேலைகள்',
    taH1: 'ஈரோடு வாட்ஸ்அப் மற்றும் வணிக சமூக குழுக்கள்',
    taDescription: 'ஈரோடு பெருந்துறை சிப்காட், ஜவுளி சந்தை மற்றும் உள்ளூர் சமூக வாட்ஸ்அப் குழுக்கள்.',
    taLocalContext: 'ஈரோடு ஜவுளி மற்றும் மஞ்சள் சந்தை வணிகர்கள் மற்றும் பெருந்துறை SIPCOT பணியாளர் சமூகங்கள்.',
    taFaqs: [],
  },
  hosur: {
    slug: 'hosur',
    enName: 'Hosur',
    taName: 'ஓசூர்',
    enCorridors: 'SIPCOT Phase I & II, Bagalur Road EV Hub & Krishnagiri Industrial Corridor',
    enIndustrySummary:
      'Hosur SIPCOT hosts major two-wheeler, EV manufacturing, robotics, and precision auto-ancillary engineering jobs and supplier communities.',
    enAntiScamTip:
      'Never transfer money to middlemen promising SIPCOT factory gate passes.',
    taKeywords: ['ஓசூர் சிப்காட் வேலைவாய்ப்பு', 'ஓசூர் வாட்ஸ்அப் குரூப்'],
    taTitle: 'ஓசூர் SIPCOT வாட்ஸ்அப் குழுக்கள் – தொழிற்சாலை & EV வேலைவாய்ப்பு',
    taH1: 'ஓசூர் (Hosur SIPCOT) வேலைவாய்ப்பு மற்றும் தொழில் வாட்ஸ்அப் குழுக்கள்',
    taDescription: 'ஓசூர் SIPCOT ஆட்டோமொபைல், EV தொழிற்சாலை வேலைவாய்ப்பு மற்றும் உள்ளூர் சமூக வாட்ஸ்அப் குழுக்கள்.',
    taLocalContext: 'ஓசூர் SIPCOT Phase I & II தொழிற்சாலை வேலைகள், பொறியியல் மற்றும் EV விநியோகஸ்தர் சமூகங்கள்.',
    taFaqs: [],
  },
  vellore: {
    slug: 'vellore',
    enName: 'Vellore',
    taName: 'வேலூர்',
    enCorridors: 'Katpadi VIT Corridor, Ranipet SIPCOT, Ambur Leather Belt & CMC Hospital Area',
    enIndustrySummary:
      'Vellore groups focus on engineering campus hackathons, healthcare & medical support networks, and leather/footwear exports.',
    enAntiScamTip:
      'Protect personal medical or academic credentials in public group chats.',
    taKeywords: ['வேலூர் வாட்ஸ்அப் குரூப்', 'வேலூர் கல்வி & வேலைகள்'],
    taTitle: 'வேலூர் வாட்ஸ்அப் குழுக்கள் – கல்வி, மருத்துவம் & தொழில்',
    taH1: 'வேலூர் மாவட்ட வாட்ஸ்அப் சமூக குழுக்கள்',
    taDescription: 'வேலூர் காட்பாடி, ராணிப்பேட்டை சிப்காட் மற்றும் மாணவர் வாட்ஸ்அப் குழு இணைப்புகள்.',
    taLocalContext: 'வேலூர் கல்லூரி மாணவர்கள், சுகாதார சேவைகள் மற்றும் ராணிப்பேட்டை தொழிற்பேட்டை குழுக்கள்.',
    taFaqs: [],
  },
  chengalpattu: {
    slug: 'chengalpattu',
    enName: 'Chengalpattu',
    taName: 'செங்கல்பட்டு',
    enCorridors: 'Mahindra World City, Oragadam Auto Hub, Maraimalai Nagar & GST Corridor',
    enIndustrySummary:
      'Connects Mahindra World City IT/industrial employees, Oragadam automotive logistics teams, and South Chennai suburban resident communities.',
    enAntiScamTip:
      'Verify rental agreements and broker credentials before paying flat/PG tokens.',
    taKeywords: ['செங்கல்பட்டு வாட்ஸ்அப் குரூப்', 'ஒரகடம் வேலைவாய்ப்பு'],
    taTitle: 'செங்கல்பட்டு & ஒரகடம் வாட்ஸ்அப் குழுக்கள் (2027)',
    taH1: 'செங்கல்பட்டு வாட்ஸ்அப் & உள்ளூர் சமூக குழுக்கள்',
    taDescription: 'செங்கல்பட்டு, மஹிந்திரா வேர்ல்ட் சிட்டி மற்றும் ஒரகடம் வேலைவாய்ப்பு வாட்ஸ்அப் குழுக்கள்.',
    taLocalContext: 'மஹிந்திரா சிட்டி, மறைமலைநகர் மற்றும் ஒரகடம் தொழிற்பேட்டை தொடர்பான வேலை மற்றும் குடியிருப்பு குழுக்கள்.',
    taFaqs: [],
  },
};

export function getTnLocalProfile(cityOrStateSlug: string): TnLocalProfile | null {
  return TN_LOCAL_PROFILES[cityOrStateSlug.toLowerCase()] || null;
}
