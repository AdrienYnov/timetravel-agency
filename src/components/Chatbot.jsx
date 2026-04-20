import { useState, useRef, useEffect } from 'react';
import { destinations } from '../data/destinations';

// Chatbot knowledge base for local fallback responses
const knowledgeBase = {
  greetings: [
    "Bonjour et bienvenue chez TimeTravel Agency ! ✨ Je suis votre assistant de voyage temporel. Comment puis-je vous aider aujourd'hui ?",
    "Bienvenue, cher voyageur ! ⏳ Prêt à explorer les époques les plus fascinantes de l'Histoire ? Que souhaitez-vous savoir ?",
  ],
  paris: `**Paris 1889 — Belle Époque** 🗼

Un voyage inoubliable au cœur de l'Exposition Universelle ! Voici ce qui vous attend :

• 🗼 **Inauguration de la Tour Eiffel** — Assistez à ce moment historique
• 🎪 **Exposition Universelle** — Découvrez les merveilles du monde entier  
• 🎨 **Montmartre** — Croisez les Impressionnistes dans leurs ateliers
• 🍷 **Gastronomie** — Dégustez la cuisine raffinée de la Belle Époque
• 🎭 **Moulin Rouge** — Vivez la naissance du cabaret parisien

**Tarif** : à partir de 12 500€ / personne pour 3 jours
**Niveau de difficulté** : Facile — Idéal pour un premier voyage temporel !`,

  cretace: `**Crétacé — Ère Mésozoïque** 🦖

L'aventure ultime à -65 millions d'années ! Préparez-vous pour :

• 🦖 **Observation de T-Rex** — À distance sécurisée, promis !
• 🌋 **Volcans en activité** — Un spectacle naturel époustouflant
• 🌿 **Forêts primordiales** — Une végétation luxuriante jamais vue
• 🦕 **Troupeaux de Tricératops** — Majestueux et paisibles
• 🧬 **Faune unique** — Des espèces que plus personne ne verra

**Tarif** : à partir de 18 900€ / personne pour 2 jours
**Niveau de difficulté** : Extrême — Nous fournissons l'équipement de protection !`,

  florence: `**Florence 1504 — Renaissance** 🎨

Le voyage culturel par excellence au cœur de la Renaissance italienne :

• 🗿 **Le David de Michel-Ange** — Admirez le chef-d'œuvre fraîchement terminé
• 🖼️ **Atelier de Léonard de Vinci** — Rencontrez le génie en personne
• ⛪ **Duomo de Brunelleschi** — La merveille architecturale de Florence
• 🍝 **Cuisine toscane** — Savourez les vraies recettes de la Renaissance
• 🌉 **Ponte Vecchio** — Traversez le pont emblématique de Florence

**Tarif** : à partir de 15 200€ / personne pour 4 jours
**Niveau de difficulté** : Modéré — Quelques mots d'italien seront un plus !`,

  prix: `💰 **Nos tarifs** (par personne) :

| Destination | Durée | Prix |
|------------|-------|------|
| 🗼 Paris 1889 | 3 jours | 12 500€ |
| 🦖 Crétacé | 2 jours | 18 900€ |
| 🎨 Florence 1504 | 4 jours | 15 200€ |

Chaque forfait inclut :
• Transport temporel aller-retour
• Hébergement d'époque premium
• Guide historique personnel
• Assurance multi-temporelle
• Kit d'adaptation culturelle

Réductions disponibles pour les groupes de 4+ voyageurs ! 🎉`,

  faq: `📋 **Questions fréquentes** :

**Q : Le voyage temporel est-il sûr ?**
R : Absolument ! Notre technologie de pointe assure un taux de sécurité de 99,97%. Chaque voyage est supervisé par notre équipe d'experts.

**Q : Que dois-je emporter ?**
R : Rien ! Nous fournissons les vêtements d'époque, équipements de protection, et tout le nécessaire.

**Q : Puis-je modifier l'Histoire ?**
R : Non, nos voyages fonctionnent en mode « observateur ». Vous vivrez l'époque sans pouvoir la modifier — c'est notre Protocole Temporel.

**Q : Combien de temps dure un voyage ?**
R : De 2 à 4 jours selon la destination, mais vous revenez à l'heure exacte de votre départ !

**Q : Y a-t-il un âge minimum ?**
R : Oui, 18 ans pour le Crétacé, 12 ans accompagné pour Paris et Florence.`,

  conseils: `🎯 **Mes conseils pour choisir votre destination** :

**Vous êtes plutôt culture et élégance ?**
→ Paris 1889 est parfait pour vous ! L'atmosphère de la Belle Époque, les lumières de l'Exposition Universelle…

**Vous cherchez l'aventure et les sensations fortes ?**
→ Le Crétacé vous attend ! Rien de comparable à voir un T-Rex de vos propres yeux.

**Vous êtes passionné d'art et d'histoire ?**
→ Florence 1504 est un must ! Rencontrer Michel-Ange au travail, c'est une expérience unique.

N'hésitez pas à faire notre **quiz** pour une recommandation personnalisée ! 🧭`,

  default: [
    "C'est une excellente question ! Permettez-moi de vous orienter. Vous pouvez me demander des informations sur nos **destinations** (Paris, Crétacé, Florence), les **prix**, ou consulter notre **FAQ**. 😊",
    "Je serais ravi de vous aider ! Demandez-moi des détails sur une **destination** spécifique, nos **tarifs**, ou des **conseils** pour choisir votre voyage. ✨",
    "Hmm, je ne suis pas sûr de comprendre. Essayez de me poser une question sur nos **destinations**, les **prix**, la **sécurité** des voyages, ou demandez-moi des **conseils** ! 🧭",
  ],
};

function getLocalResponse(message) {
  const msg = message.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  
  if (msg.match(/\b(bonjour|salut|hello|hi|hey|bonsoir|coucou)\b/)) {
    return knowledgeBase.greetings[Math.floor(Math.random() * knowledgeBase.greetings.length)];
  }
  if (msg.match(/\b(paris|1889|eiffel|belle.?epoque|exposition)\b/)) {
    return knowledgeBase.paris;
  }
  if (msg.match(/\b(cretace|dinosaure|t.?rex|prehistoire|mesozoique|65.?million)\b/)) {
    return knowledgeBase.cretace;
  }
  if (msg.match(/\b(florence|1504|renaissance|michel.?ange|leonard|vinci|duomo)\b/)) {
    return knowledgeBase.florence;
  }
  if (msg.match(/\b(prix|tarif|cout|combien|cher|budget|euro)\b/)) {
    return knowledgeBase.prix;
  }
  if (msg.match(/\b(faq|question|securite|sur|danger|age|emporter|bagage|modifier|histoire)\b/)) {
    return knowledgeBase.faq;
  }
  if (msg.match(/\b(conseil|recommand|choisir|quel|meilleur|ideal|suggestion|aide)\b/)) {
    return knowledgeBase.conseils;
  }
  if (msg.match(/\b(destination|voyage|epoque|offre|quoi|propose)\b/)) {
    return `🌍 **Nos 3 destinations temporelles** :\n\n🗼 **Paris 1889** — Belle Époque & Tour Eiffel\n🦖 **Crétacé** — Dinosaures & nature préhistorique\n🎨 **Florence 1504** — Renaissance & Michel-Ange\n\nLaquelle vous intrigue le plus ? Je vous donne tous les détails ! ✨`;
  }
  if (msg.match(/\b(merci|thanks|genial|super|parfait|top)\b/)) {
    return "Avec plaisir ! N'hésitez pas si vous avez d'autres questions. Bon voyage dans le temps ! ⏳✨";
  }
  if (msg.match(/\b(reserver|book|reservation)\b/)) {
    return "Pour réserver, rendez-vous dans notre section **Réservation** en bas de page ! Vous pouvez choisir votre destination, vos dates et le nombre de voyageurs. Notre équipe vous contactera sous 24h pour confirmer votre voyage temporel. 🎫";
  }

  return knowledgeBase.default[Math.floor(Math.random() * knowledgeBase.default.length)];
}

// Try to use Mistral API if key is provided
async function getMistralResponse(message, apiKey) {
  if (!apiKey) return null;

  const systemPrompt = `Tu es l'assistant virtuel de TimeTravel Agency, une agence de voyage temporel de luxe.
Ton rôle : conseiller les clients sur les meilleures destinations temporelles.

Ton ton :
- Professionnel mais chaleureux
- Passionné d'histoire
- Toujours enthousiaste sans être trop familier
- Expertise en voyage temporel (fictif mais crédible)

Tu connais parfaitement :
- Paris 1889 (Belle Époque, Tour Eiffel, Exposition Universelle) - 12 500€/3 jours
- Crétacé -65M (dinosaures, nature préhistorique) - 18 900€/2 jours
- Florence 1504 (Renaissance, art, Michel-Ange) - 15 200€/4 jours

Tu peux suggérer des destinations selon les intérêts du client. Réponds de manière concise (max 200 mots) avec des emojis.`;

  try {
    const res = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'mistral-small-latest',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: message },
        ],
        max_tokens: 500,
        temperature: 0.7,
      }),
    });

    if (!res.ok) return null;
    const data = await res.json();
    return data.choices?.[0]?.message?.content || null;
  } catch {
    return null;
  }
}

const INITIAL_SUGGESTIONS = [
  'Quelles destinations proposez-vous ?',
  'Quels sont vos prix ?',
  'Parlez-moi de Paris 1889',
  'Conseillez-moi !',
];

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      type: 'bot',
      content: "Bonjour ! ✨ Je suis l'assistant de TimeTravel Agency. Comment puis-je vous aider à planifier votre voyage temporel ?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [apiKey, setApiKey] = useState('asSVf59RxhmpNM0cPy1tqgotxuhZqpTM'); // Clé Mistral
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    const userMessage = text || input.trim();
    if (!userMessage) return;

    setMessages((prev) => [...prev, { type: 'user', content: userMessage }]);
    setInput('');
    setIsTyping(true);

    // Small delay for realism
    await new Promise((r) => setTimeout(r, 800 + Math.random() * 1200));

    // Try Mistral API first, fallback to local
    let response = await getMistralResponse(userMessage, apiKey);
    if (!response) {
      response = getLocalResponse(userMessage);
    }

    setIsTyping(false);
    setMessages((prev) => [...prev, { type: 'bot', content: response }]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Simple markdown-like rendering
  const renderContent = (content) => {
    return content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br/>');
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label={isOpen ? 'Fermer le chat' : 'Ouvrir le chat'}
        style={{ display: isOpen ? 'none' : 'flex' }}
      >
        💬
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window" id="chatbot">
          <div className="chatbot-header">
            <div className="chatbot-avatar">⏳</div>
            <div className="chatbot-header-info">
              <h4>TimeTravel Assistant</h4>
              <p>● En ligne</p>
            </div>
            <button className="chatbot-close" onClick={() => setIsOpen(false)} aria-label="Fermer">
              ✕
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.type}`}>
                <div className="chat-message-avatar">
                  {msg.type === 'bot' ? '⏳' : '👤'}
                </div>
                <div
                  className="chat-message-content"
                  dangerouslySetInnerHTML={{ __html: renderContent(msg.content) }}
                />
              </div>
            ))}

            {isTyping && (
              <div className="chat-message bot">
                <div className="chat-message-avatar">⏳</div>
                <div className="chat-message-content">
                  <div className="chat-typing">
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
            )}

            {/* Suggestions on first message */}
            {messages.length === 1 && (
              <div className="chat-suggestions">
                {INITIAL_SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    className="chat-suggestion-btn"
                    onClick={() => sendMessage(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          <div className="chatbot-input-area">
            <input
              className="chatbot-input"
              type="text"
              placeholder="Posez-moi vos questions sur les voyages temporels..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={isTyping}
            />
            <button
              className="chatbot-send"
              onClick={() => sendMessage()}
              disabled={isTyping || !input.trim()}
              aria-label="Envoyer"
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
}
