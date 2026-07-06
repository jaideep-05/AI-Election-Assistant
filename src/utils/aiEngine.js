import { electionKnowledge } from "../data/electionKnowledge";

// Helper to calculate simple keyword match score
function getMatchScore(query, keywords) {
  const normalizedQuery = query.toLowerCase();
  let score = 0;
  for (const kw of keywords) {
    if (normalizedQuery.includes(kw.toLowerCase())) {
      score += kw.length; // weight longer keyword matches higher
    }
  }
  return score;
}

// Local smart engine that searches the FAQ and generates dynamic synthesised responses
export function getLocalResponse(query, lang = "en") {
  const normalizedQuery = query.toLowerCase();
  
  // 1. Try to find the best FAQ match
  let bestFaq = null;
  let highestScore = 0;
  
  for (const faq of electionKnowledge.faqs) {
    const score = getMatchScore(normalizedQuery, faq.keywords);
    if (score > highestScore) {
      highestScore = score;
      bestFaq = faq;
    }
  }
  
  if (bestFaq && highestScore > 2) {
    return bestFaq.a[lang];
  }
  
  // 2. Intent matching for special widgets
  if (normalizedQuery.includes("eligib") || normalizedQuery.includes("can i vote") || normalizedQuery.includes("qualif") || normalizedQuery.includes("అర్హత") || normalizedQuery.includes("योग्यता") || normalizedQuery.includes("elegib")) {
    const texts = {
      en: "To verify your voter eligibility, please navigate to the 'Eligibility Checker' card on the dashboard. In general, you must be a citizen, at least 18 years old, and registered in your local constituency.",
      te: "మీ ఓటరు అర్హతను ధృవీకరించడానికి, దయచేసి డాష్‌బోర్డ్‌లోని 'అర్హత తనిఖీ' కార్డుకు వెళ్ళండి. సాధారణంగా, మీరు తప్పనిసరిగా పౌరులై ఉండాలి, కనీసం 18 సంవత్సరాల వయస్సు కలిగి ఉండాలి మరియు మీ స్థానిక నియోజకవర్గంలో నమోదై ఉండాలి.",
      hi: "अपनी मतदाता योग्यता को सत्यापित करने के लिए, कृपया डैशबोर्ड पर 'योग्यता जाँचकर्ता' कार्ड पर जाएँ। सामान्य तौर पर, आपको नागरिक होना चाहिए, कम से कम 18 वर्ष का होना चाहिए, और अपने स्थानीय निर्वाचन क्षेत्र में पंजीकृत होना चाहिए।",
      es: "Para verificar su elegibilidad como votante, navegue a la tarjeta 'Verificador de elegibilidad' en el tablero. En general, debe ser ciudadano, tener al menos 18 años y estar registrado en su distrito local."
    };
    return texts[lang];
  }

  if (normalizedQuery.includes("date") || normalizedQuery.includes("when is") || normalizedQuery.includes("deadline") || normalizedQuery.includes("timeline") || normalizedQuery.includes("తేదీ") || normalizedQuery.includes("तारीख") || normalizedQuery.includes("fecha") || normalizedQuery.includes("plazo")) {
    // Generate a quick summary of dates
    let response = "";
    if (lang === "en") response = "Here are the key election dates and deadlines:\n";
    else if (lang === "te") response = "ఇక్కడ ముఖ్యమైన ఎన్నికల తేదీలు మరియు గడువులు ఉన్నాయి:\n";
    else if (lang === "hi") response = "यहाँ महत्वपूर्ण चुनाव तिथियां और समय सीमाएं दी गई हैं:\n";
    else response = "Aquí están las fechas y plazos electorales clave:\n";

    electionKnowledge.dates.forEach(d => {
      const formattedDate = new Date(d.dateStr).toLocaleDateString(lang, { day: 'numeric', month: 'long', year: 'numeric' });
      response += `• ${d.labelKey}: ${formattedDate} (${d.desc[lang]})\n`;
    });
    return response;
  }

  if (normalizedQuery.includes("station") || normalizedQuery.includes("booth") || normalizedQuery.includes("where to vote") || normalizedQuery.includes("location") || normalizedQuery.includes("కేంద్రం") || normalizedQuery.includes("केंद्र") || normalizedQuery.includes("centro") || normalizedQuery.includes("casilla")) {
    const texts = {
      en: "You can find your designated polling station using the 'Polling Station Locator' card. Enter your PIN/ZIP code (for example: 500003 for Hyderabad, 110001 for Delhi, or 90024 for Los Angeles) to view live location coordinates and estimated queue wait times.",
      te: "మీరు 'పోలింగ్ కేంద్రం గుర్తింపు' కార్డ్ ఉపయోగించి మీకు కేటాయించిన పోలింగ్ కేంద్రాన్ని కనుగొనవచ్చు. పిన్ కోడ్‌ను నమోదు చేయండి (ఉదాహరణకు: హైదరాబాద్ కోసం 500003, ఢిల్లీ కోసం 110001) పోలింగ్ కేంద్రం స్థానం మరియు లైవ్ నిరీక్షణ సమయాన్ని చూడండి.",
      hi: "आप 'मतदान केंद्र खोजक' कार्ड का उपयोग करके अपना निर्दिष्ट मतदान केंद्र ढूंढ सकते हैं। लाइव स्थान निर्देशांक और अनुमानित कतार प्रतीक्षा समय देखने के लिए अपना पिन/ज़िप कोड दर्ज करें (जैसे: हैदराबाद के लिए 500003, दिल्ली के लिए 110001)।",
      es: "Puede encontrar su centro de votación designado usando la tarjeta 'Localizador de centros de votación'. Ingrese su código postal (por ejemplo: 90024 para Los Ángeles, 110001 para Delhi) para ver las coordenadas de ubicación y los tiempos de espera de la fila."
    };
    return texts[lang];
  }

  if (normalizedQuery.includes("register") || normalizedQuery.includes("how to apply") || normalizedQuery.includes("form 6") || normalizedQuery.includes("నమోదు") || normalizedQuery.includes("पंजीकरण") || normalizedQuery.includes("registro")) {
    let response = "";
    if (lang === "en") response = "Here is the step-by-step voter registration guide:\n";
    else if (lang === "te") response = "ఓటరు నమోదు ప్రక్రియ యొక్క దశలవారీ గైడ్ ఇక్కడ ఉంది:\n";
    else if (lang === "hi") response = "यहाँ चरण-दर-चरण मतदाता पंजीकरण मार्गदर्शिका दी गई है:\n";
    else response = "Aquí está la guía de registro de votantes paso a paso:\n";

    electionKnowledge.voterGuideSteps.forEach(s => {
      response += `${s.step}. ${s.title[lang]} - ${s.desc[lang]}\n`;
    });
    return response;
  }

  // 3. Complete Fallback
  const fallbacks = {
    en: "I'm sorry, I couldn't find a direct answer in my local knowledge base. You can try asking about: \n- How to register to vote\n- Required documents for Voter ID\n- Election deadlines and dates\n- Polling booth locations\n- Voter eligibility criteria.",
    te: "క్షమించండి, నా స్థానిక నాలెడ్జ్ బేస్‌లో దీనికి సమాధానం కనుగొనబడలేదు. మీరు వీటి గురించి అడగవచ్చు: \n- ఓటరుగా ఎలా నమోదు చేసుకోవాలి\n- ఓటరు ఐడి కోసం అవసరమైన పత్రాలు\n- ఎన్నికల తేదీలు మరియు గడువులు\n- పోలింగ్ కేంద్రాల స్థానాలు\n- ఓటరు అర్హత నిబంధనలు.",
    hi: "क्षमा करें, मुझे अपने स्थानीय ज्ञानकोष में इसका सीधा उत्तर नहीं मिला। आप निम्न के बारे में पूछ सकते हैं:\n- वोट देने के लिए पंजीकरण कैसे करें\n- वोटर आईडी के लिए आवश्यक दस्तावेज\n- चुनाव की समय सीमा और तारीखें\n- मतदान केंद्र का स्थान\n- मतदाता पात्रता मानदंड।",
    es: "Lo siento, no pude encontrar una respuesta directa en mi base de conocimientos local. Puede intentar preguntar sobre:\n- Cómo registrarse para votar\n- Documentos requeridos para la identificación de votante\n- Plazos y fechas electorales\n- Ubicación de los centros de votación\n- Criterios de elegibilidad del votante."
  };
  return fallbacks[lang];
}

// Main response router that integrates local heuristics or fetches Gemini API content
export async function getAIResponse(query, lang = "en", history = []) {
  const apiKey = localStorage.getItem("election_gemini_api_key");
  
  if (!apiKey || apiKey.trim() === "") {
    // Simulate thinking network delay for standard feeling
    await new Promise(resolve => setTimeout(resolve, 800));
    return getLocalResponse(query, lang);
  }

  try {
    // Inject system instructions instructing it to be a professional multi-lingual Election Assistant
    const systemPrompt = `You are a helpful, professional AI Election Assistant. 
Your goal is to provide citizens with accurate, neutral, and clear election information, voter guidance, timelines, eligibility criteria, and procedures.
Always respond in the requested language: "${lang}". Keep your answers concise, structured, and easy to read. 
Only output verified facts. If you do not know the answer, politely say so. Do not state personal or political biases.
For reference, here is the election knowledge database: ${JSON.stringify(electionKnowledge)}. Use it as context where appropriate.`;

    const formattedContents = [
      {
        role: "user",
        parts: [{ text: systemPrompt }]
      }
    ];

    // Append chat history (handling standard user/model format)
    history.forEach(msg => {
      formattedContents.push({
        role: msg.sender === "user" ? "user" : "model",
        parts: [{ text: msg.text }]
      });
    });

    // Add current user prompt
    formattedContents.push({
      role: "user",
      parts: [{ text: query }]
    });

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          contents: formattedContents,
          generationConfig: {
            temperature: 0.2,
            maxOutputTokens: 1000
          }
        })
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      console.error("Gemini API error response:", errText);
      throw new Error(`API returned status ${response.status}`);
    }

    const data = await response.json();
    const replyText = data.candidates?.[0]?.content?.parts?.[0]?.text;
    
    if (replyText) {
      return replyText;
    } else {
      throw new Error("Invalid API response format");
    }
  } catch (error) {
    console.error("Gemini API call failed, falling back to local engine:", error);
    // If the API key is invalid or rate limited, fall back to local rule matching so the user never gets an error
    return getLocalResponse(query, lang) + "\n\n*(Note: Gemini API request encountered an issue. Falling back to local offline Knowledge Base).*";
  }
}
