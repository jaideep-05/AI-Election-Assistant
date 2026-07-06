export const electionKnowledge = {
  dates: [
    {
      id: "reg-close",
      labelKey: "Voter Registration Deadline",
      dateStr: "2026-10-15T23:59:59",
      desc: {
        en: "Last day to register online or by mail to vote in the upcoming National Election.",
        te: "రాబోయే జాతీయ ఎన్నికలలో ఓటు వేయడానికి ఆన్‌లైన్ లేదా మెయిల్ ద్వారా నమోదు చేసుకోవడానికి చివరి రోజు.",
        hi: "आगामी राष्ट्रीय चुनाव में मतदान करने के लिए ऑनलाइन या डाक द्वारा पंजीकरण करने का अंतिम दिन।",
        es: "Último día para registrarse en línea o por correo para votar en las próximas elecciones nacionales."
      }
    },
    {
      id: "mail-ballot",
      labelKey: "Mail-in Ballot Application",
      dateStr: "2026-10-25T23:59:59",
      desc: {
        en: "Deadline to request an absentee/mail-in ballot from your local election office.",
        te: "మీ స్థానిక ఎన్నికల కార్యాలయం నుండి అబ్సెంటీ/మెయిల్-ఇన్ బ్యాలెట్‌ను అభ్యర్థించడానికి గడువు.",
        hi: "अपने स्थानीय चुनाव कार्यालय से अनुपस्थित/डाक-मतपत्र का अनुरोध करने की अंतिम तिथि।",
        es: "Fecha límite para solicitar una boleta de voto ausente o por correo en su oficina electoral local."
      }
    },
    {
      id: "election-day",
      labelKey: "National Election Day",
      dateStr: "2026-11-03T07:00:00",
      desc: {
        en: "Polls are open from 7:00 AM to 6:00 PM. Make sure to bring your Voter ID card or accepted document.",
        te: "పోలింగ్ కేంద్రాలు ఉదయం 7:00 నుండి సాయంత్రం 6:00 వరకు తెరిచి ఉంటాయి. మీ ఓటరు ఐడి కార్డును తీసుకురావడం మర్చిపోవద్దు.",
        hi: "मतदान केंद्र सुबह 7:00 बजे से शाम 6:00 बजे तक खुले रहेंगे। अपना वोटर आईडी कार्ड या स्वीकृत दस्तावेज साथ लाना न भूलें।",
        es: "Los centros de votación están abiertos de 7:00 AM a 6:00 PM. Asegúrese de traer su tarjeta de identificación de votante u otro documento aceptado."
      }
    },
    {
      id: "counting",
      labelKey: "Counting & Results Declaration",
      dateStr: "2026-11-06T08:00:00",
      desc: {
        en: "Official counting of ballots begins across all voting districts.",
        te: "అన్ని నియోజకవర్గాల్లో బ్యాలెట్ల అధికారిక లెక్కింపు ప్రారంభమవుతుంది.",
        hi: "सभी मतदान क्षेत्रों में मतपत्रों की आधिकारिक गिनती शुरू होगी।",
        es: "Comienza el conteo oficial de votos en todos los distritos electorales."
      }
    }
  ],

  faqs: [
    {
      id: "how-to-register",
      category: "registration",
      keywords: ["register", "how to register", "new voter", "sign up", "నమోదు", "पंजीकरण", "registro", "cómo registrarse"],
      q: {
        en: "How do I register to vote?",
        te: "నేను ఓటరుగా ఎలా నమోదు చేసుకోవాలి?",
        hi: "मैं वोट देने के लिए पंजीकरण कैसे करूँ?",
        es: "¿Cómo me registro para votar?"
      },
      a: {
        en: "You can register to vote online through the official voter portal, by mail, or in person at your local election commission office. You must fill out Form 6 for new registration, providing a valid proof of age and proof of address.",
        te: "మీరు ఓటరుగా నమోదు చేసుకోవడానికి అధికారిక ఓటర్ పోర్టల్ ద్వారా ఆన్‌లైన్‌లో, మెయిల్ ద్వారా లేదా మీ స్థానిక ఎన్నికల సంఘం కార్యాలయంలో స్వయంగా దరఖాస్తు చేసుకోవచ్చు. కొత్త నమోదు కోసం మీరు ఫారమ్ 6ని పూరించాలి, వయస్సు మరియు చిరునామా ఆధారాలను సమర్పించాలి.",
        hi: "आप आधिकारिक मतदाता पोर्टल के माध्यम से ऑनलाइन, डाक द्वारा, या अपने स्थानीय चुनाव आयोग कार्यालय में जाकर व्यक्तिगत रूप से वोट देने के लिए पंजीकरण कर सकते हैं। नए पंजीकरण के लिए आपको फॉर्म 6 भरना होगा, जिसमें आयु और पते का वैध प्रमाण देना होगा।",
        es: "Puede registrarse para votar en línea a través del portal oficial de votantes, por correo o en persona en la oficina de la comisión electoral local. Debe completar el Formulario 6 para el nuevo registro, proporcionando un comprobante de edad y dirección válido."
      }
    },
    {
      id: "voter-id-docs",
      category: "documentation",
      keywords: ["documents", "id card", "voter id", "passport", "driving license", "గుర్తింపు", "पहचान पत्र", "documentos", "identificación"],
      q: {
        en: "What documents are accepted as Voter ID at the polling station?",
        te: "పోలింగ్ కేంద్రం వద్ద ఓటరు గుర్తింపు కార్డుగా ఏ పత్రాలు అంగీకరించబడతాయి?",
        hi: "मतदान केंद्र पर वोटर आईडी के रूप में कौन से दस्तावेज स्वीकार किए जाते हैं?",
        es: "¿Qué documentos se aceptan como identificación de votante en el centro de votación?"
      },
      a: {
        en: "While the official Voter Photo Identity Card (EPIC) is preferred, you can also vote using other government-approved photo IDs, including: Passport, Driving License, Aadhaar Card, PAN Card, Government Employee Service ID cards, or Pension Documents with photos.",
        te: "అధికారిక ఓటరు ఫోటో గుర్తింపు కార్డు (EPIC) ప్రాధాన్యత ఇవ్వబడినప్పటికీ, మీరు ఇతర ప్రభుత్వం ఆమోదించిన ఫోటో గుర్తింపు కార్డులను ఉపయోగించి కూడా ఓటు వేయవచ్చు. వీటిలో: పాస్‌పోర్ట్, డ్రైవింగ్ లైసెన్స్, ఆధార్ కార్డ్, పాన్ కార్డ్, ప్రభుత్వ ఉద్యోగి గుర్తింపు కార్డులు లేదా ఫోటోతో కూడిన పెన్షన్ పత్రాలు ఉన్నాయి.",
        hi: "हालांकि आधिकारिक मतदाता फोटो पहचान पत्र (EPIC) को प्राथमिकता दी जाती है, आप अन्य सरकार-स्वीकृत फोटो आईडी का उपयोग करके भी मतदान कर सकते हैं, जिनमें शामिल हैं: पासपोर्ट, ड्राइविंग लाइसेंस, आधार कार्ड, पैन कार्ड, सरकारी कर्मचारी सेवा आईडी कार्ड, या फोटोयुक्त पेंशन दस्तावेज।",
        es: "Aunque se prefiere la Tarjeta de Identidad con Foto del Votante (EPIC) oficial, también puede votar utilizando otras identificaciones con foto aprobadas por el gobierno, que incluyen: Pasaporte, Licencia de conducir, Tarjeta Aadhaar, Tarjeta PAN, tarjetas de identificación de servicio de empleados del gobierno o Documentos de pensión con fotos."
      }
    },
    {
      id: "eligibility-rules",
      category: "registration",
      keywords: ["eligible", "who can vote", "age limit", "qualification", "అర్హత", "योग्यता", "requisitos", "quién puede votar"],
      q: {
        en: "Who is eligible to vote in the elections?",
        te: "ఎన్నికలలో ఓటు వేయడానికి ఎవరు అర్హులు?",
        hi: "चुनाव में वोट देने के लिए कौन पात्र है?",
        es: "¿Quién es elegible para votar en las elecciones?"
      },
      a: {
        en: "To vote, you must be a citizen of the country, at least 18 years old on the qualifying date (usually January 1st of the election year), a resident of the polling constituency, and not declared disqualified by any law or court due to unsound mind or criminal conviction.",
        te: "ఓటు వేయడానికి, మీరు ఈ దేశ పౌరులై ఉండాలి, అర్హత తేదీ నాటికి (సాధారణంగా ఎన్నికల సంవత్సరం జనవరి 1) కనీసం 18 సంవత్సరాలు నిండి ఉండాలి, పోలింగ్ నియోజకవర్గ నివాసి అయి ఉండాలి మరియు మానసిక అస్వస్థత లేదా క్రిమినల్ శిక్ష కారణంగా ఏ చట్టం లేదా కోర్టు ద్వారా అనర్హులుగా ప్రకటించబడి ఉండకూడదు.",
        hi: "मतदान करने के लिए, आपको देश का नागरिक होना चाहिए, पात्रता तिथि (आमतौर पर चुनावी वर्ष की 1 जनवरी) को कम से कम 18 वर्ष का होना चाहिए, मतदान निर्वाचन क्षेत्र का निवासी होना चाहिए, और मानसिक अस्वस्थता या आपराधिक दोषसिद्धि के कारण किसी कानून या अदालत द्वारा अयोग्य घोषित नहीं किया जाना चाहिए।",
        es: "Para votar, debe ser ciudadano del país, tener al menos 18 años de edad en la fecha de calificación (generalmente el 1 de enero del año electoral), ser residente del distrito electoral y no haber sido declarado descalificado por ninguna ley o tribunal debido a incapacidad mental o condena penal."
      }
    },
    {
      id: "accessibility-services",
      category: "accessibility",
      keywords: ["disabled", "blind", "wheelchair", "ramp", "braille", "సౌకర్యాలు", "विकलांग", "सुलभता", "accesibilidad", "discapacidad"],
      q: {
        en: "What facilities are available for disabled and senior citizens?",
        te: "దివ్యాంగులు మరియు వృద్ధులకు ఏ సౌకర్యాలు అందుబాటులో ఉన్నాయి?",
        hi: "दिव्यांगों और वरिष्ठ नागरिकों के लिए क्या सुविधाएं उपलब्ध हैं?",
        es: "¿Qué facilidades hay disponibles para ciudadanos discapacitados y de la tercera edad?"
      },
      a: {
        en: "Polling booths are equipped with ramps for wheelchair access, priority queues for seniors and pregnant women, Braille ballot papers/EVMS for visually impaired voters, and free pick-up/drop-off transport assistance in many regions. You may also bring a companion to assist you in voting if approved by the presiding officer.",
        te: "పోలింగ్ బూత్‌లలో వీల్‌చైర్ యాక్సెస్ కోసం ర్యాంప్‌లు, వృద్ధులు మరియు గర్భిణీ స్త్రీలకు ప్రాధాన్యత క్యూలు, దృష్టి లోపం ఉన్న ఓటర్ల కోసం బ్రెయిలీ బ్యాలెట్ పేపర్లు/EVMలు మరియు ఉచిత రవాణా సహాయం అందుబాటులో ఉన్నాయి. ప్రిసైడింగ్ అధికారి అనుమతితో మీకు సహాయం చేయడానికి ఒక తోడు వ్యక్తిని కూడా తీసుకురావచ్చు.",
        hi: "मतदान केंद्रों पर व्हीलचेयर पहुंच के लिए रैंप, वरिष्ठ नागरिकों और गर्भवती महिलाओं के लिए प्राथमिकता कतारें, दृष्टिबाधित मतदाताओं के लिए ब्रेल मतपत्र/ईवीएम और मुफ्त पिक-अप/ड्रॉप-ऑफ परिवहन सहायता उपलब्ध हैं। पीठासीन अधिकारी की मंजूरी होने पर आप मतदान में सहायता के लिए एक साथी को भी ला सकते हैं।",
        es: "Los centros de votación están equipados con rampas para acceso en silla de ruedas, filas prioritarias para personas mayores y mujeres embarazadas, boletas o máquinas de votación en sistema Braille para votantes con discapacidad visual, y transporte gratuito en muchas regiones. También puede traer un acompañante para que le ayude a votar si es aprobado por el funcionario a cargo."
      }
    },
    {
      id: "polling-station-find",
      category: "voting",
      keywords: ["booth", "where to vote", "polling station", "location", "పోలింగ్ కేంద్రం", "मतदान केंद्र", "dónde votar", "casilla electoral"],
      q: {
        en: "How do I find my assigned polling station?",
        te: "నాకు కేటాయించిన పోలింగ్ కేంద్రాన్ని నేను ఎలా కనుగొనగలను?",
        hi: "मैं अपना निर्दिष्ट मतदान केंद्र कैसे ढूंढूं?",
        es: "¿Cómo encuentro mi centro de votación designado?"
      },
      a: {
        en: "You can find your assigned polling booth by entering your Voter ID card number (EPIC) on the official Election Commission website, using our built-in Polling Station Locator tab with your PIN code, or texting your EPIC number to the election voter service helpline.",
        te: "మీరు మీ ఓటరు గుర్తింపు కార్డు సంఖ్య (EPIC) ను అధికారిక ఎన్నికల సంఘం వెబ్‌సైట్‌లో నమోదు చేయడం ద్వారా, మా అప్లికేషన్ లోని పోలింగ్ కేంద్రం ట్యాబ్ లో పిన్ కోడ్‌ను నమోదు చేయడం ద్వారా లేదా మీ EPIC నంబర్‌ను ఎన్నికల హెల్ప్‌లైన్‌కు ఎస్ఎంఎస్ చేయడం ద్వారా కనుగొనవచ్చు.",
        hi: "आप आधिकारिक चुनाव आयोग की वेबसाइट पर अपना वोटर आईडी कार्ड नंबर (EPIC) दर्ज करके, अपने पिन कोड के साथ हमारे इन-बिल्ट मतदान केंद्र खोजक टैब का उपयोग करके, या चुनाव वोटर सर्विस हेल्पलाइन पर अपना EPIC नंबर एसएमएस करके अपना मतदान केंद्र खोज सकते हैं।",
        es: "Puede encontrar su centro de votación asignado ingresando el número de su tarjeta de identificación de votante (EPIC) en el sitio web oficial de la Comisión Electoral, utilizando nuestra pestaña de Localizador de Centros de Votación con su código postal, o enviando un mensaje de texto con su número EPIC a la línea de ayuda electoral."
      }
    }
  ],

  pollingStations: {
    "default": [
      {
        id: "ps-def-1",
        name: "Central High School Community Hall",
        address: "Room A, Ground Floor, Sector 4, Civic Center",
        waitState: "pollQueueLow",
        coords: [12.9716, 77.5946]
      },
      {
        id: "ps-def-2",
        name: "Government Primary School Welfare Building",
        address: "Block B, Main Street, Near Public Library",
        waitState: "pollQueueMed",
        coords: [12.9780, 77.5912]
      }
    ],
    // Mapped by first digits of ZIP / PIN code
    "500": [ // Hyderabad region (Telugu)
      {
        id: "ps-hyd-1",
        name: "Zilla Parishad High School Auditorium",
        address: "Gandhi Nagar Road, Ward No. 12, Secunderabad, 500003",
        waitState: "pollQueueLow",
        coords: [17.4399, 78.4983]
      },
      {
        id: "ps-hyd-2",
        name: "MCH Community Hall & Library",
        address: "Lane 4, Near Metro Pillar C182, Jubilee Hills, 500033",
        waitState: "pollQueueHigh",
        coords: [17.4325, 78.4071]
      }
    ],
    "110": [ // Delhi region (Hindi)
      {
        id: "ps-del-1",
        name: "Sarvodaya Bal Vidyalaya Main Hall",
        address: "Pocket C, Near Central Park, Connaught Place, New Delhi, 110001",
        waitState: "pollQueueMed",
        coords: [28.6304, 77.2177]
      },
      {
        id: "ps-del-2",
        name: "Municipal Corporation Sports Complex",
        address: "Gate 2, Ring Road, Lajpat Nagar III, New Delhi, 110024",
        waitState: "pollQueueLow",
        coords: [28.5684, 77.2422]
      }
    ],
    "902": [ // Los Angeles region (English/Spanish)
      {
        id: "ps-la-1",
        name: "Westside Public Library Event Center",
        address: "1244 Westwood Blvd, Los Angeles, CA 90024",
        waitState: "pollQueueMed",
        coords: [34.0583, -118.4441]
      },
      {
        id: "ps-la-2",
        name: "Sawtelle Recreational Park Gym",
        address: "2401 Corinth Ave, Los Angeles, CA 90064",
        waitState: "pollQueueLow",
        coords: [34.0329, -118.4497]
      }
    ]
  },

  voterGuideSteps: [
    {
      step: 1,
      title: {
        en: "Check Voter Registration Status",
        te: "ఓటరు నమోదు స్థితిని తనిఖీ చేయండి",
        hi: "मतदाता पंजीकरण स्थिति की जाँच करें",
        es: "Verifique el Estado de Registro de Votante"
      },
      desc: {
        en: "Verify if your name is already listed in the electoral roll. If not, proceed to registration.",
        te: "ఎలక్టోరల్ రోల్‌లో మీ పేరు ఇప్పటికే ఉందో లేదో సరిచూసుకోండి. లేకపోతే, నమోదుతో ముందుకు సాగండి.",
        hi: "जांचें कि क्या आपका नाम पहले से ही मतदाता सूची में है। यदि नहीं, तो पंजीकरण के लिए आगे बढ़ें।",
        es: "Verifique si su nombre ya figura en el padrón electoral. Si no es así, proceda al registro."
      }
    },
    {
      step: 2,
      title: {
        en: "Submit Form 6 (For New Voters)",
        te: "ఫారమ్ 6 సమర్పించండి (కొత్త ఓటర్ల కోసం)",
        hi: "फॉर्म 6 जमा करें (नए मतदाताओं के लिए)",
        es: "Presentar el Formulario 6 (Para Nuevos Votantes)"
      },
      desc: {
        en: "Fill out the official application (Form 6) online or offline. Provide passport photo, proof of age (e.g. Birth Certificate, PAN, Passport), and proof of address.",
        te: "అధికారిక దరఖాస్తును (ఫారమ్ 6) ఆన్‌లైన్ లేదా ఆఫ్‌లైన్‌లో పూరించండి. పాస్‌పోర్ట్ ఫోటో, వయస్సు రుజువు మరియు చిరునామా రుజువును సమర్పించండి.",
        hi: "आधिकारिक आवेदन (फॉर्म 6) ऑनलाइन या ऑफ़लाइन भरें। पासपोर्ट फोटो, आयु का प्रमाण और पते का प्रमाण प्रदान करें।",
        es: "Complete la solicitud oficial (Formulario 6) en línea o fuera de línea. Proporcione una foto tamaño pasaporte, un comprobante de edad y un comprobante de domicilio."
      }
    },
    {
      step: 3,
      title: {
        en: "Verification by Booth Level Officer (BLO)",
        te: "బూత్ స్థాయి అధికారి (BLO) ద్వారా ధృవీకరణ",
        hi: "बूथ स्तर के अधिकारी (BLO) द्वारा सत्यापन",
        es: "Verificación por el Oficial de Nivel de Casilla (BLO)"
      },
      desc: {
        en: "An election officer will review your application and documents. In some regions, they may perform a physical home verification.",
        te: "ఎన్నికల అధికారి మీ దరఖాస్తు మరియు పత్రాలను సమీక్షిస్తారు. కొన్ని ప్రాంతాల్లో, వారు భౌతిక గృహ ధృవీకరణను కూడా చేయవచ్చు.",
        hi: "एक चुनाव अधिकारी आपके आवेदन और दस्तावेजों की समीक्षा करेगा। कुछ क्षेत्रों में, वे भौतिक गृह सत्यापन भी कर सकते हैं।",
        es: "Un oficial electoral revisará su solicitud y documentos. En algunas regiones, pueden realizar una verificación física en el hogar."
      }
    },
    {
      step: 4,
      title: {
        en: "Receive Voter ID (EPIC) Card",
        te: "ఓటరు గుర్తింపు (EPIC) కార్డును పొందండి",
        hi: "वोटर आईडी (EPIC) कार्ड प्राप्त करें",
        es: "Recibir la Tarjeta de Identificación de Votante (EPIC)"
      },
      desc: {
        en: "Once approved, your name will be added to the electoral roll, and your physical Voter ID card will be dispatched to your registered address.",
        te: "ఆమోదించబడిన తర్వాత, మీ పేరు ఓటరు జాబితాకు చేర్చబడుతుంది మరియు మీ భౌతిక ఓటరు ఐడి కార్డు మీ నమోదిత చిరునామాకు పంపబడుతుంది.",
        hi: "एक बार स्वीकृत होने के बाद, आपका नाम मतदाता सूची में जोड़ दिया जाएगा, और आपका भौतिक वोटर आईडी कार्ड आपके पंजीकृत पते पर भेज दिया जाएगा।",
        es: "Una vez aprobado, su nombre se agregará al padrón electoral y su tarjeta física de identificación de votante se enviará a su dirección registrada."
      }
    }
  ]
};
