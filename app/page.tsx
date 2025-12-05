'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

type MissionType = 'contact' | 'donation' | 'volunteer' | 'info' | null;

export default function Home() {
  const router = useRouter();
  const [selectedMission, setSelectedMission] = useState<MissionType>(null);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const missions = [
    {
      id: 'contact',
      label: 'Nous contacter',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      color: 'from-cyan-400 to-blue-500'
    },
    {
      id: 'donation',
      label: 'Faire un don',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-blue-400 to-indigo-500'
    },
    {
      id: 'volunteer',
      label: 'Devenir bénévole',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'from-teal-400 to-cyan-500'
    },
    {
      id: 'info',
      label: 'Demander des infos',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'from-sky-400 to-blue-400'
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;

    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({
        ...prev,
        [name]: checked
          ? [...(prev[name] || []), value]
          : (prev[name] || []).filter((item: string) => item !== value),
      }));
    } else if (type === 'radio') {
      setFormData((prev) => ({ ...prev, [name]: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const submissionData = {
      ...formData,
      missionType: selectedMission,
      timestamp: new Date().toISOString(),
    };

    // Store in sessionStorage for the confirmation page
    sessionStorage.setItem('formSubmission', JSON.stringify(submissionData));

    // Redirect to confirmation page
    router.push('/confirmation');
  };

  const renderForm = () => {
    switch (selectedMission) {
      case 'contact':
        return (
          <div className="space-y-6 animate-wave-in">
            <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
              Formulaire de Contact
            </h2>
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Nom complet
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-cyan-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="Jean Dupont"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-cyan-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="jean.dupont@example.com"
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
                Sujet
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-cyan-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="Votre sujet"
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-cyan-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none resize-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="Laisse couler ton message..."
              />
            </div>
          </div>
        );

      case 'donation':
        return (
          <div className="space-y-6 animate-wave-in">
            <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
              Formulaire de Don
            </h2>
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Nom complet
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="Jean Dupont"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="jean.dupont@example.com"
              />
            </div>
            <div>
              <label htmlFor="amount" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Montant du don (€)
              </label>
              <input
                type="number"
                id="amount"
                name="amount"
                required
                min="1"
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-blue-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Fréquence
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="frequency"
                    value="unique"
                    onChange={handleInputChange}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Don unique</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="frequency"
                    value="monthly"
                    onChange={handleInputChange}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Don mensuel</span>
                </label>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Méthode de paiement
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    onChange={handleInputChange}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Carte bancaire</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    onChange={handleInputChange}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>PayPal</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="transfer"
                    onChange={handleInputChange}
                    className="w-4 h-4 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span>Virement</span>
                </label>
              </div>
            </div>
          </div>
        );

      case 'volunteer':
        return (
          <div className="space-y-6 animate-wave-in">
            <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-600">
              Candidature Bénévolat
            </h2>
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Nom complet
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-teal-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="Jean Dupont"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-teal-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="jean.dupont@example.com"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                Téléphone
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-teal-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="+33 6 12 34 56 78"
              />
            </div>
            <div>
              <label htmlFor="skills" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                Compétences
              </label>
              <input
                type="text"
                id="skills"
                name="skills"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-teal-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="Communication, organisation, technique..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Disponibilité
              </label>
              <div className="space-y-2">
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="availability"
                    value="weekend"
                    onChange={handleInputChange}
                    className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500"
                  />
                  <span>Week-end</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="availability"
                    value="weekday"
                    onChange={handleInputChange}
                    className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500"
                  />
                  <span>Semaine</span>
                </label>
                <label className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    name="availability"
                    value="evening"
                    onChange={handleInputChange}
                    className="w-4 h-4 text-cyan-600 rounded focus:ring-cyan-500"
                  />
                  <span>Soirées</span>
                </label>
              </div>
            </div>
            <div>
              <label htmlFor="motivation" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Motivation
              </label>
              <textarea
                id="motivation"
                name="motivation"
                required
                rows={4}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-teal-200 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-200 transition-all outline-none resize-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="Partage ta motivation..."
              />
            </div>
          </div>
        );

      case 'info':
        return (
          <div className="space-y-6 animate-wave-in">
            <h2 className="text-3xl font-bold text-center mb-8 text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-blue-600">
              Demande d'Informations
            </h2>
            <div>
              <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Nom complet
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-sky-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="Jean Dupont"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-sky-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="jean.dupont@example.com"
              />
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                Catégorie d'information
              </label>
              <select
                id="category"
                name="category"
                required
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-sky-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none bg-white text-gray-900"
              >
                <option value="">Sélectionne une catégorie</option>
                <option value="projects">Nos projets eau 2025</option>
                <option value="partnership">Partenariat</option>
                <option value="events">Événements 2025</option>
                <option value="other">Autre</option>
              </select>
            </div>
            <div>
              <label htmlFor="question" className="block text-sm font-semibold text-gray-700 mb-2">
                <svg className="inline w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Ta question
              </label>
              <textarea
                id="question"
                name="question"
                required
                rows={5}
                onChange={handleInputChange}
                className="w-full px-4 py-3 rounded-lg border-2 border-sky-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all outline-none resize-none bg-white text-gray-900 placeholder-gray-400"
                placeholder="Pose ta question..."
              />
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100 relative overflow-hidden">
      {/* Animated water droplets background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="water-droplet" style={{ left: '10%', animationDelay: '0s' }}>💧</div>
        <div className="water-droplet" style={{ left: '30%', animationDelay: '2s' }}>💧</div>
        <div className="water-droplet" style={{ left: '50%', animationDelay: '4s' }}>💧</div>
        <div className="water-droplet" style={{ left: '70%', animationDelay: '1s' }}>💧</div>
        <div className="water-droplet" style={{ left: '90%', animationDelay: '3s' }}>💧</div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-12 max-w-4xl">
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-cyan-500 to-teal-500 animate-pulse-slow">
            🌊 Eau pour Tous - 2025 🌊
          </h1>
          <p className="text-xl text-gray-700">
            Plonge dans notre communauté et irrigue nos projets 2025
          </p>
        </header>

        {!selectedMission ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            <h2 className="col-span-full text-2xl font-semibold text-center mb-4 text-gray-800">
              Que veux-tu faire aujourd'hui ?
            </h2>
            {missions.map((mission) => (
              <button
                key={mission.id}
                onClick={() => setSelectedMission(mission.id as MissionType)}
                className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${mission.color} p-8 text-white shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-cyan-300`}
                aria-label={mission.label}
              >
                <div className="relative z-10 flex flex-col items-center">
                  <div className="mb-4">{mission.icon}</div>
                  <div className="text-xl font-semibold text-center">{mission.label}</div>
                </div>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </button>
            ))}
          </div>
        ) : (
          <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 max-w-2xl mx-auto border-4 border-cyan-200">
            <button
              onClick={() => {
                setSelectedMission(null);
                setFormData({});
              }}
              className="mb-6 text-cyan-600 hover:text-cyan-800 font-medium flex items-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-300 rounded px-2 py-1"
              aria-label="Retour aux options"
            >
              ← Retour
            </button>

            <form onSubmit={handleSubmit}>
              {renderForm()}

              {/* Honeypot anti-spam field */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="honeypot"
                  tabIndex={-1}
                  autoComplete="off"
                  onChange={handleInputChange}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-8 py-4 px-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold text-lg rounded-xl shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-cyan-300"
              >
                {isSubmitting ? 'Envoi en cours... 🌊' : 'Valider'}
              </button>
            </form>
          </div>
        )}

        <footer className="mt-16 text-center text-gray-600">
          <p className="text-sm">
            💧 Ensemble, faisons des vagues pour l'eau en 2025 💧
          </p>
        </footer>
      </div>
    </div>
  );
}
