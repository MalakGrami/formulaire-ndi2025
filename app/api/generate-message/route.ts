import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  let body: any;

  try {
    body = await request.json();
    const { name, missionType, amount, subject, category } = body;

    // Build the prompt based on mission type
    let prompt = '';

    switch (missionType) {
      case 'donation':
        prompt = `Écris un message de remerciement chaleureux et personnel pour ${name} qui vient de faire un don de ${amount}€. Le message doit:
- Mentionner explicitement l'année 2025 au moins 3 fois
- Utiliser des métaphores liées à l'eau (irrigue, vagues, couler, plonger, océan)
- Être enthousiaste et reconnaissant
- Parler de l'impact positif du don pour les projets d'eau en 2025
- Faire environ 4-5 phrases
- Être en français

Message:`;
        break;

      case 'contact':
        prompt = `Écris un message de confirmation amical pour ${name} qui vient de nous contacter${subject ? ` concernant "${subject}"` : ''}. Le message doit:
- Mentionner explicitement l'année 2025 au moins 3 fois
- Utiliser des métaphores liées à l'eau (naviguer, couler, vagues, plonger)
- Rassurer sur le délai de réponse (24h)
- Parler de notre mission eau en 2025
- Faire environ 4-5 phrases
- Être en français

Message:`;
        break;

      case 'volunteer':
        prompt = `Écris un message d'accueil enthousiaste pour ${name} qui vient de postuler comme bénévole. Le message doit:
- Mentionner explicitement l'année 2025 au moins 3 fois
- Utiliser des métaphores liées à l'eau (plonger, rejoindre le courant, faire des vagues)
- Exprimer l'enthousiasme pour sa candidature
- Parler des opportunités de bénévolat en 2025
- Faire environ 4-5 phrases
- Être en français

Message:`;
        break;

      case 'info':
        prompt = `Écris un message de confirmation pour ${name} qui demande des informations${category ? ` sur "${category}"` : ''}. Le message doit:
- Mentionner explicitement l'année 2025 au moins 3 fois
- Utiliser des métaphores liées à l'eau (naviguer, explorer, plonger)
- Promettre une réponse détaillée prochainement
- Parler de nos initiatives eau en 2025
- Faire environ 4-5 phrases
- Être en français

Message:`;
        break;

      default:
        throw new Error('Type de mission non reconnu');
    }

    // Call Hugging Face API
    const HF_API_KEY = process.env.HUGGING_FACE_API_KEY;

    if (!HF_API_KEY) {
      // Fallback to pre-written messages if no API key
      return NextResponse.json({
        message: generateFallbackMessage(name, missionType, amount, subject, category),
        source: 'fallback'
      });
    }

    const response = await fetch(
      'https://api-inference.huggingface.co/models/mistralai/Mistral-7B-Instruct-v0.2',
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${HF_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          inputs: prompt,
          parameters: {
            max_new_tokens: 250,
            temperature: 0.8,
            top_p: 0.9,
            return_full_text: false,
          },
        }),
      }
    );

    if (!response.ok) {
      throw new Error('Hugging Face API error');
    }

    const data = await response.json();
    let generatedMessage = '';

    if (Array.isArray(data) && data[0]?.generated_text) {
      generatedMessage = data[0].generated_text.trim();
    } else {
      throw new Error('Invalid response format');
    }

    return NextResponse.json({
      message: generatedMessage,
      source: 'ai'
    });

  } catch (error) {
    console.error('Error generating message:', error);

    // Return fallback message on error
    // body is already parsed above
    if (!body) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
    }

    return NextResponse.json({
      message: generateFallbackMessage(
        body.name,
        body.missionType,
        body.amount,
        body.subject,
        body.category
      ),
      source: 'fallback'
    });
  }
}

function generateFallbackMessage(
  name: string,
  missionType: string,
  amount?: number,
  subject?: string,
  category?: string
): string {
  const messages = {
    donation: `Un immense merci ${name} pour ton don généreux de ${amount}€ ! 🌊

Ton soutien en 2025 est crucial pour notre progression et fait partie des ressources qui irriguent nos projets d'eau propre cette année. Grâce à toi, nous pouvons continuer à faire des vagues positives dans les communautés qui en ont besoin.

Cette année 2025 marque un tournant pour notre mission, et ta contribution nous permet d'avancer avec confiance vers nos objectifs ambitieux. Ton geste généreux coule comme une source d'espoir pour des milliers de personnes.

Reste connecté pour suivre l'impact de ton don tout au long de l'année 2025 ! Ensemble, faisons couler l'eau là où elle manque le plus. 💧`,

    contact: `Salutations ${name} ! 👋

Ton message a bien navigué jusqu'à nos serveurs centraux ! 📡 Nos équipes le traiteront avec attention et te répondront sous 24 heures.

Ton intérêt en 2025 nous motive à poursuivre notre mission d'accès à l'eau pour tous. Cette année 2025, nous travaillons sur des projets innovants qui feront des vagues dans le secteur de l'eau potable.

Plonge dans notre actualité en 2025 sur nos réseaux sociaux pour découvrir comment nous transformons des vies grâce à l'eau ! 🌊`,

    volunteer: `Bienvenue dans notre équipe, ${name} ! 🎉

Nous sommes ravis que tu souhaites plonger dans l'aventure du bénévolat avec nous ! Ta candidature pour rejoindre notre mouvement en 2025 nous enthousiasme énormément.

Cette année 2025 regorge d'opportunités pour faire la différence dans nos projets d'accès à l'eau. Ton énergie et tes compétences vont irriguer nos initiatives et créer des vagues de changement positif.

Nous examinerons ta candidature avec soin et te contacterons rapidement pour discuter de ton implication en 2025. Prépare-toi à faire couler beaucoup d'espoir ! 💧`,

    info: `Merci pour ton intérêt, ${name} ! 🌊

Ta demande d'informations${category ? ` concernant "${category}"` : ''} a bien été reçue ! Nous sommes ravis de naviguer avec toi à travers nos initiatives pour l'eau en 2025.

Notre équipe te fournira une réponse détaillée très prochainement. L'année 2025 est une période passionnante pour notre organisation, avec de nombreux projets qui font des vagues dans le domaine de l'eau potable.

Continue d'explorer notre univers aquatique en 2025 - ensemble, faisons couler l'information et l'innovation ! 💧`
  };

  return messages[missionType as keyof typeof messages] || messages.contact;
}
