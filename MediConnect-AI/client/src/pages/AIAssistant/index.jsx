import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBrain, FaCircleExclamation, FaPaperPlane, FaShieldHeart, FaStethoscope, FaXmark } from 'react-icons/fa6';
import { quickHealthTips, symptomAnalysis } from '../../data/aiResponses';
import { aiAPI } from '../../services/api';

const welcomeMessage = {
  role: 'assistant',
  content: 'Hi, I’m MediBot. I can help you understand symptoms, prepare for a doctor visit, or offer general wellness guidance. What would you like to discuss?',
};

const AIAssistant = () => {
  const [messages, setMessages] = useState([welcomeMessage]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [symptoms, setSymptoms] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedTip, setSelectedTip] = useState(null);
  const endRef = useRef(null);

  useEffect(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), [messages, loading]);

  const addQuestion = (question) => {
    setInput(question);
    document.getElementById('health-chat-input')?.focus();
  };

  const handleChat = async (event) => {
    event.preventDefault();
    const question = input.trim();
    if (!question || loading) return;
    const history = messages.slice(-8);
    setInput('');
    setMessages((current) => [...current, { role: 'user', content: question }]);
    setLoading(true);
    try {
      const { data } = await aiAPI.chatWithAI({ message: question, conversationHistory: history });
      setMessages((current) => [...current, { role: 'assistant', content: data.response }]);
    } catch {
      setMessages((current) => [...current, { role: 'assistant', content: getLocalResponse(question) }]);
    } finally { setLoading(false); }
  };

  const handleAnalyze = async () => {
    const text = symptoms.trim();
    if (!text) return;
    setAnalyzing(true);
    try {
      const { data } = await aiAPI.analyzeSymptoms({ symptoms: text });
      setAnalysis(data);
    } catch {
      const match = findSymptom(text);
      setAnalysis(match ? { ...match, local: true } : genericAnalysis);
    } finally { setAnalyzing(false); }
  };

  return <main className="min-h-screen bg-slate-50 pt-20 dark:bg-dark-900">
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-900 via-primary-700 to-cyan-600 py-14 text-white sm:py-16">
      <div className="absolute inset-0 opacity-20 [background-image:radial-gradient(circle_at_1px_1px,white_1px,transparent_0)] [background-size:22px_22px]" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold ring-1 ring-white/20"><FaBrain /> AI-powered health guidance</span>
        <div className="mt-5 grid gap-8 lg:grid-cols-[1.5fr_.8fr] lg:items-end"><div><h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">A clearer next step for your health.</h1><p className="mt-4 max-w-2xl text-lg leading-8 text-primary-50">Describe what you’re feeling, get general guidance, and find the right specialist — all in one calm, private space.</p></div><div className="rounded-2xl bg-white/10 p-5 backdrop-blur-sm ring-1 ring-white/15"><FaShieldHeart className="text-3xl text-cyan-200" /><p className="mt-3 font-semibold">Your safety comes first</p><p className="mt-1 text-sm leading-6 text-primary-100">MediBot supports, not replaces, professional medical care.</p></div></div>
      </div>
    </section>

    <section className="mx-auto grid max-w-7xl gap-7 px-4 py-10 sm:px-6 lg:grid-cols-[1.35fr_.85fr] lg:px-8">
      <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 dark:bg-dark-800 dark:ring-dark-700">
        <div className="flex items-center justify-between border-b border-gray-100 bg-gradient-to-r from-primary-50 to-cyan-50 px-5 py-4 dark:border-dark-700 dark:from-primary-500/10 dark:to-cyan-500/10"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-primary-600 text-white"><FaBrain /></div><div><h2 className="font-bold text-gray-900 dark:text-white">Chat with MediBot</h2><p className="text-sm text-emerald-600 dark:text-emerald-400">● Online and ready to help</p></div></div><button onClick={() => setMessages([welcomeMessage])} className="text-sm font-semibold text-primary-600 hover:text-primary-700">New chat</button></div>
        <div className="h-[430px] space-y-4 overflow-y-auto p-5 sm:h-[500px]">{messages.map((message, index) => <ChatBubble key={index} message={message} />)}{loading && <TypingIndicator />}<div ref={endRef} /></div>
        <div className="border-t border-gray-100 p-4 dark:border-dark-700"><div className="mb-3 flex flex-wrap gap-2">{['What can I do for a headache?', 'How can I improve sleep?', 'When should I see a doctor?'].map((question) => <button key={question} onClick={() => addQuestion(question)} className="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 transition hover:bg-primary-50 hover:text-primary-700 dark:bg-dark-700 dark:text-dark-300">{question}</button>)}</div><form onSubmit={handleChat} className="flex gap-2"><input id="health-chat-input" value={input} onChange={(event) => setInput(event.target.value)} className="input-field py-3" placeholder="Ask a health question..." /><button disabled={loading || !input.trim()} className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-primary-600 text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50" aria-label="Send message"><FaPaperPlane /></button></form></div>
      </div>

      <aside className="space-y-6"><div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 dark:bg-dark-800 dark:ring-dark-700"><div className="flex items-center gap-3"><div className="grid h-10 w-10 place-items-center rounded-xl bg-accent-100 text-accent-700 dark:bg-accent-500/15 dark:text-accent-300"><FaStethoscope /></div><div><h2 className="font-bold text-gray-900 dark:text-white">Symptom checker</h2><p className="text-sm text-gray-500 dark:text-dark-400">Understand your next best step</p></div></div><textarea value={symptoms} onChange={(event) => setSymptoms(event.target.value)} className="input-field mt-5 min-h-32 resize-none" placeholder="For example: I have a headache and fever for two days..." /><button onClick={handleAnalyze} disabled={analyzing || !symptoms.trim()} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 font-semibold text-white transition hover:bg-primary-700 disabled:cursor-not-allowed disabled:opacity-50">{analyzing ? 'Reviewing symptoms...' : <>Check symptoms <FaArrowRight /></>}</button></div>
        {analysis && <AnalysisCard analysis={analysis} />}
        <div className="rounded-2xl bg-amber-50 p-5 ring-1 ring-amber-200 dark:bg-amber-500/10 dark:ring-amber-500/20"><div className="flex gap-3"><FaCircleExclamation className="mt-0.5 shrink-0 text-amber-600" /><p className="text-sm leading-6 text-amber-800 dark:text-amber-200">For severe chest pain, breathing difficulty, sudden weakness, confusion, or heavy bleeding, seek emergency care immediately.</p></div><Link to="/emergency" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:text-red-700">Get emergency help <FaArrowRight /></Link></div>
      </aside>
    </section>

    <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8"><div className="mb-6"><p className="text-sm font-semibold uppercase tracking-wider text-primary-600">Build healthier habits</p><h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">Small steps, meaningful progress</h2></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{quickHealthTips.slice(0, 4).map((tip) => <button onClick={() => setSelectedTip(tip)} key={tip.id} className="rounded-2xl bg-white p-5 text-left shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-lg dark:bg-dark-800 dark:ring-dark-700"><span className="text-2xl">{tip.icon}</span><h3 className="mt-3 font-bold text-gray-900 dark:text-white">{tip.title}</h3><p className="mt-1 text-sm text-gray-500 dark:text-dark-400">Tap to learn more</p></button>)}</div></section>
    {selectedTip && <TipDialog tip={selectedTip} onClose={() => setSelectedTip(null)} />}
  </main>;
};

const ChatBubble = ({ message }) => <div className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === 'user' ? 'rounded-br-sm bg-primary-600 text-white' : 'rounded-bl-sm bg-gray-100 text-gray-700 dark:bg-dark-700 dark:text-dark-100'}`}>{message.content}</div></div>;
const TypingIndicator = () => <div className="flex"><div className="flex gap-1 rounded-2xl rounded-bl-sm bg-gray-100 px-4 py-4 dark:bg-dark-700"><i className="h-2 w-2 animate-bounce rounded-full bg-primary-500" /><i className="h-2 w-2 animate-bounce rounded-full bg-primary-500 [animation-delay:150ms]" /><i className="h-2 w-2 animate-bounce rounded-full bg-primary-500 [animation-delay:300ms]" /></div></div>;
const AnalysisCard = ({ analysis }) => <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-gray-100 dark:bg-dark-800 dark:ring-dark-700"><p className="text-sm font-semibold uppercase tracking-wider text-primary-600">Guidance</p><h2 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">Your symptom overview</h2>{analysis.analysis ? <p className="mt-4 whitespace-pre-line text-sm leading-6 text-gray-600 dark:text-dark-300">{analysis.analysis}</p> : <><div className="mt-4 rounded-xl bg-gray-50 p-4 dark:bg-dark-700"><p className="text-xs font-semibold uppercase tracking-wide text-gray-500">Suggested specialist</p><p className="mt-1 font-bold text-gray-900 dark:text-white">{analysis.specialist}</p><p className="mt-2 text-sm text-gray-600 dark:text-dark-300">{analysis.urgency}</p></div><h3 className="mt-5 font-bold text-gray-900 dark:text-white">Possible causes to discuss</h3><div className="mt-2 space-y-2">{analysis.possibleConditions?.slice(0, 3).map((condition) => <div key={condition.name} className="text-sm text-gray-600 dark:text-dark-300"><span className="font-semibold text-gray-900 dark:text-white">{condition.name}</span> <span className="text-primary-600">({condition.probability})</span></div>)}</div><h3 className="mt-5 font-bold text-gray-900 dark:text-white">What you can do now</h3><ul className="mt-2 space-y-2 text-sm leading-5 text-gray-600 dark:text-dark-300">{analysis.precautions?.slice(0, 3).map((item) => <li key={item} className="flex gap-2"><span className="text-primary-500">•</span>{item}</li>)}</ul></>}<p className="mt-5 border-t border-gray-100 pt-4 text-xs leading-5 text-gray-500 dark:border-dark-700 dark:text-dark-400">This information is educational and is not a diagnosis. Contact a qualified clinician for medical advice.</p></div>;
const TipDialog = ({ tip, onClose }) => <div className="fixed inset-0 z-[60] grid place-items-center bg-gray-950/60 p-4" role="dialog" aria-modal="true"><div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl dark:bg-dark-800"><div className="flex items-start justify-between"><span className="text-4xl">{tip.icon}</span><button onClick={onClose} className="rounded-full p-2 text-gray-500 hover:bg-gray-100 dark:hover:bg-dark-700" aria-label="Close"><FaXmark /></button></div><h2 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">{tip.title}</h2><p className="mt-3 leading-7 text-gray-600 dark:text-dark-300">{tip.tip}</p><button onClick={onClose} className="mt-6 w-full rounded-xl bg-primary-600 py-3 font-semibold text-white">Got it</button></div></div>;

const findSymptom = (text) => Object.entries(symptomAnalysis).find(([key]) => text.toLowerCase().includes(key))?.[1];
const genericAnalysis = { specialist: 'General Physician', urgency: 'Consider a clinical consultation if symptoms persist or worsen.', possibleConditions: [{ name: 'Several causes are possible', probability: 'Unknown' }], precautions: ['Rest, keep hydrated, and monitor your symptoms.', 'Seek prompt care if symptoms worsen or new concerning symptoms appear.', 'Share duration, severity, and triggers with your clinician.'] };
const getLocalResponse = (question) => { const match = findSymptom(question); return match ? `Based on the symptoms you mentioned, it may be useful to speak with a ${match.specialist}. ${match.urgency}. This is general guidance, not a diagnosis.` : 'I’m here to offer general health information. For symptoms that are severe, worsening, or worrying, please contact a healthcare professional or use emergency services.'; };

export default AIAssistant;
