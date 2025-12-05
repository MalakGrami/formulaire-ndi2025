'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ConfirmationPage() {
  const router = useRouter();
  const [formData, setFormData] = useState<any>(null);
  const [aiMessage, setAiMessage] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [messageSource, setMessageSource] = useState<'ai' | 'fallback'>('fallback');

  useEffect(() => {
    // Retrieve form data from sessionStorage
    const storedData = sessionStorage.getItem('formSubmission');

    if (!storedData) {
      router.push('/');
      return;
    }

    const data = JSON.parse(storedData);
    setFormData(data);

    // Generate AI message
    generateAIMessage(data);
  }, [router]);

  const generateAIMessage = async (data: any) => {
    try {
      const response = await fetch('/api/generate-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          missionType: data.missionType,
          amount: data.amount,
          subject: data.subject,
          category: data.category,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate message');
      }

      const result = await response.json();
      setAiMessage(result.message);
      setMessageSource(result.source);
    } catch (error) {
      console.error('Error generating AI message:', error);
      setAiMessage(getFallbackMessage(data));
      setMessageSource('fallback');
    } finally {
      setIsLoading(false);
    }
  };

  const getFallbackMessage = (data: any) => {
    const messages = {
      donation: `Un immense merci ${data.name} pour ton don généreux de ${data.amount}€ ! 🌊\n\nTon soutien en 2025 est crucial pour notre progression et fait partie des ressources qui irriguent nos projets d'eau propre cette année. Grâce à toi, nous pouvons continuer à faire des vagues positives dans les communautés qui en ont besoin.\n\nCette année 2025 marque un tournant pour notre mission, et ta contribution nous permet d'avancer avec confiance vers nos objectifs ambitieux. Ton geste généreux coule comme une source d'espoir pour des milliers de personnes.\n\nReste connecté pour suivre l'impact de ton don tout au long de l'année 2025 ! Ensemble, faisons couler l'eau là où elle manque le plus. 💧`,

      contact: `Salutations ${data.name} ! 👋\n\nTon message a bien navigué jusqu'à nos serveurs centraux ! 📡 Nos équipes le traiteront avec attention et te répondront sous 24 heures.\n\nTon intérêt en 2025 nous motive à poursuivre notre mission d'accès à l'eau pour tous. Cette année 2025, nous travaillons sur des projets innovants qui feront des vagues dans le secteur de l'eau potable.\n\nPlonge dans notre actualité en 2025 sur nos réseaux sociaux pour découvrir comment nous transformons des vies grâce à l'eau ! 🌊`,

      volunteer: `Bienvenue dans notre équipe, ${data.name} ! 🎉\n\nNous sommes ravis que tu souhaites plonger dans l'aventure du bénévolat avec nous ! Ta candidature pour rejoindre notre mouvement en 2025 nous enthousiasme énormément.\n\nCette année 2025 regorge d'opportunités pour faire la différence dans nos projets d'accès à l'eau. Ton énergie et tes compétences vont irriguer nos initiatives et créer des vagues de changement positif.\n\nNous examinerons ta candidature avec soin et te contacterons rapidement pour discuter de ton implication en 2025. Prépare-toi à faire couler beaucoup d'espoir ! 💧`,

      info: `Merci pour ton intérêt, ${data.name} ! 🌊\n\nTa demande d'informations a bien été reçue ! Nous sommes ravis de naviguer avec toi à travers nos initiatives pour l'eau en 2025.\n\nNotre équipe te fournira une réponse détaillée très prochainement. L'année 2025 est une période passionnante pour notre organisation, avec de nombreux projets qui font des vagues dans le domaine de l'eau potable.\n\nContinue d'explorer notre univers aquatique en 2025 - ensemble, faisons couler l'information et l'innovation ! 💧`
    };

    return messages[data.missionType as keyof typeof messages] || messages.contact;
  };

  const getMissionEmoji = (type: string) => {
    const emojis: Record<string, string> = {
      contact: '📞',
      donation: '💰',
      volunteer: '🛡️',
      info: '❓',
    };
    return emojis[type] || '✨';
  };

  const getMissionTitle = (type: string) => {
    const titles: Record<string, string> = {
      contact: 'Message Reçu',
      donation: 'Don Confirmé',
      volunteer: 'Candidature Reçue',
      info: 'Demande Enregistrée',
    };
    return titles[type] || 'Confirmation';
  };

  const getGradient = (type: string) => {
    const gradients: Record<string, string> = {
      contact: 'from-cyan-400 to-blue-500',
      donation: 'from-blue-400 to-indigo-500',
      volunteer: 'from-teal-400 to-cyan-500',
      info: 'from-sky-400 to-blue-400',
    };
    return gradients[type] || 'from-cyan-400 to-blue-500';
  };

  if (isLoading || !formData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-cyan-500 mb-4"></div>
          <p className="text-xl text-gray-700">Génération de ton message personnalisé... 🌊</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated water droplets background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="water-droplet" style={{ left: '15%', animationDelay: '0s' }}>💧</div>
        <div className="water-droplet" style={{ left: '35%', animationDelay: '1.5s' }}>💧</div>
        <div className="water-droplet" style={{ left: '55%', animationDelay: '3s' }}>💧</div>
        <div className="water-droplet" style={{ left: '75%', animationDelay: '0.5s' }}>💧</div>
        <div className="water-droplet" style={{ left: '85%', animationDelay: '2.5s' }}>💧</div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
        <div className="bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 max-w-3xl mx-auto border-4 border-cyan-200 animate-wave-in">
          {/* Header with mission icon */}
          <div className="text-center mb-8">
            <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br ${getGradient(formData.missionType)} mb-6 shadow-lg`}>
              <span className="text-5xl">{getMissionEmoji(formData.missionType)}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600">
              {getMissionTitle(formData.missionType)} !
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto rounded-full"></div>
          </div>

          {/* AI Generated Message */}
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-8 mb-8 border-2 border-cyan-200 shadow-inner">
            <div className="prose prose-lg max-w-none">
              {aiMessage.split('\n').map((paragraph, index) => (
                paragraph.trim() && (
                  <p key={index} className="text-gray-800 leading-relaxed mb-4 last:mb-0">
                    {paragraph}
                  </p>
                )
              ))}
            </div>
          </div>

          {/* AI Badge */}
          <div className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full text-sm font-medium text-purple-700 border border-purple-200">
              <span>🤖</span>
              <span>
                {messageSource === 'ai'
                  ? 'Message généré avec IA Hugging Face'
                  : 'Message personnalisé pour 2025'
                }
              </span>
            </div>
          </div>

          {/* Summary Card */}
          <div className="bg-white rounded-xl p-6 border-2 border-gray-200 mb-8 shadow-sm">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">Récapitulatif</h2>
            <div className="space-y-2 text-gray-700">
              <div className="flex justify-between">
                <span className="font-medium">Nom:</span>
                <span>{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-medium">Email:</span>
                <span>{formData.email}</span>
              </div>
              {formData.amount && (
                <div className="flex justify-between">
                  <span className="font-medium">Montant:</span>
                  <span className="text-green-600 font-semibold">{formData.amount}€</span>
                </div>
              )}
              {formData.phone && (
                <div className="flex justify-between">
                  <span className="font-medium">Téléphone:</span>
                  <span>{formData.phone}</span>
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-cyan-300"
            >
              Retour à l'accueil 🏠
            </Link>
            <button
              onClick={() => {
                sessionStorage.removeItem('formSubmission');
                router.push('/');
              }}
              className="inline-flex items-center justify-center px-8 py-4 bg-white border-2 border-cyan-500 text-cyan-600 font-bold text-lg rounded-xl shadow hover:bg-cyan-50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-cyan-300"
            >
              Nouveau formulaire 📝
            </button>
          </div>

          {/* Footer Message */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 text-sm">
              💧 Merci de faire partie de notre communauté pour l'eau en 2025 💧
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Généré avec Claude Code | Nuit de l'Info 2025
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
