'use client';

import { useState } from 'react';
import { Search, BookIcon, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';
import { grammarDb } from '@/data/grammarDb';

export default function GrammarPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

    // Quiz states for specific topics
    const [topicAnswers, setTopicAnswers] = useState<Record<string, Record<number, string>>>({});
    const [topicSubmitted, setTopicSubmitted] = useState<Record<string, boolean>>({});

    const toggleExpand = (id: string) => {
        const next = new Set(expandedIds);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        setExpandedIds(next);
    };

    const handleAnswer = (topicId: string, qIndex: number, val: string) => {
        if (topicSubmitted[topicId]) return;
        setTopicAnswers(prev => ({
            ...prev,
            [topicId]: { ...(prev[topicId] || {}), [qIndex]: val }
        }));
    };

    const handleSubmitQuiz = (topicId: string) => {
        setTopicSubmitted(prev => ({ ...prev, [topicId]: true }));
    };

    const getScore = (topicId: string, quizData: any[]) => {
        let score = 0;
        const answers = topicAnswers[topicId] || {};
        quizData.forEach((q, idx) => {
            if (answers[idx] === q.answer) score++;
        });
        return score;
    };

    const filteredGrammar = grammarDb.filter(topic =>
        topic.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        topic.definition.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full bg-slate-50/50">
            {/* Header / Search Area */}
            <div className="bg-white border-b border-slate-100 p-6 md:p-8 shrink-0">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 tracking-tight flex items-center gap-3">
                            <BookIcon className="text-blue-500 w-8 h-8" />
                            Ngữ pháp Tiếng Anh Bách Khoa
                        </h1>
                        <p className="text-slate-500 text-sm mt-2">
                            Lý thuyết chi tiết chuẩn xác kèm bài tập tổng hợp riêng cho từng dạng bài.
                        </p>
                    </div>
                </div>

                <div className="relative max-w-2xl">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <Search className="text-slate-400 w-5 h-5" />
                    </div>
                    <input
                        type="text"
                        placeholder="Tìm kiếm cấu trúc, ví dụ: 'Hiện tại đơn'..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-slate-100 bg-slate-50 text-slate-800 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all outline-none"
                    />
                </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                {filteredGrammar.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 text-slate-400">
                        <AlertCircle className="w-16 h-16 mb-4 opacity-50" />
                        <p className="text-lg font-medium">Không tìm thấy bài học nào phù hợp.</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-8 pb-20">
                        {filteredGrammar.map(topic => {
                            const isExpanded = expandedIds.has(topic.id);
                            const tAns = topicAnswers[topic.id] || {};
                            const isSub = topicSubmitted[topic.id];

                            return (
                                <div key={topic.id} className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                                    <div
                                        className="p-6 md:p-8 cursor-pointer hover:bg-slate-50 transition-colors"
                                        onClick={() => toggleExpand(topic.id)}
                                    >
                                        <div className="flex items-start justify-between">
                                            <h2 className="text-2xl font-bold text-slate-800 tracking-tight pr-4">
                                                {topic.title}
                                            </h2>
                                            <span className="shrink-0 px-4 py-1.5 bg-blue-50 text-blue-600 text-[11px] font-black uppercase tracking-widest rounded-lg border border-blue-100">
                                                {topic.level}
                                            </span>
                                        </div>
                                        <p className="text-slate-600 mt-4 text-base font-medium leading-relaxed max-w-4xl border-l-4 border-amber-300 pl-4 py-1 bg-amber-50/50 rounded-r-lg">
                                            {topic.definition}
                                        </p>

                                        {!isExpanded && (
                                            <div className="flex justify-center mt-6">
                                                <button className="text-blue-600 font-bold bg-blue-50 px-6 py-2 rounded-full hover:bg-blue-100 transition-colors flex items-center gap-2">
                                                    Mở xem chi tiết học & Thi ({topic.quiz.length} câu)
                                                    <svg className="w-4 h-4 ml-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    {isExpanded && (
                                        <div className="px-6 md:px-8 pb-8 pt-4 border-t border-slate-100 bg-slate-50/30">

                                            {/* Advanced Structure Section */}
                                            <div className="mb-10 grid grid-cols-1 xl:grid-cols-2 gap-8">
                                                <div>
                                                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                                        <div className="w-2 h-6 bg-blue-500 rounded-full"></div>
                                                        Công thức / Cấu trúc
                                                    </h3>
                                                    <div className="space-y-4">
                                                        {topic.formulas.map((formGroup, idx) => (
                                                            <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200">
                                                                <h4 className="font-exrabold text-slate-700 text-sm uppercase tracking-wide mb-3 text-blue-600">{formGroup.label}</h4>
                                                                <ul className="space-y-2">
                                                                    {formGroup.items.map((line, i) => (
                                                                        <li key={i} className="flex gap-3 text-slate-700 font-mono text-sm bg-slate-50 p-2 rounded-lg border border-slate-100">
                                                                            <span className="text-blue-500">•</span>
                                                                            {line}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="space-y-8">
                                                    <div>
                                                        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                                            <div className="w-2 h-6 bg-emerald-500 rounded-full"></div>
                                                            Cách dùng & Đặc điểm
                                                        </h3>
                                                        <ul className="bg-white p-5 rounded-2xl border border-emerald-100 space-y-3">
                                                            {topic.usages.map((line, i) => (
                                                                <li key={i} className="flex gap-3 text-slate-700 text-[15px]">
                                                                    <div className="w-2 h-2 rounded-full bg-emerald-400 mt-2 shrink-0"></div>
                                                                    <span>{line}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    <div>
                                                        <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                                                            <div className="w-2 h-6 bg-amber-500 rounded-full"></div>
                                                            Dấu hiệu nhận biết
                                                        </h3>
                                                        <ul className="bg-amber-50/50 p-5 rounded-2xl border border-amber-200 space-y-3">
                                                            {topic.signals.map((line, i) => (
                                                                <li key={i} className="flex gap-3 text-amber-900 text-[15px] font-medium">
                                                                    <div className="w-2 h-2 rounded-sm bg-amber-500 mt-2 shrink-0"></div>
                                                                    <span>{line}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Quiz Section For This Grammar Topic */}
                                            <div className="mt-12 bg-white rounded-3xl p-6 md:p-8 border-2 border-indigo-50 shadow-xl shadow-indigo-100/50 relative overflow-hidden">
                                                <div className="absolute top-0 right-0 bg-indigo-600 text-white font-black text-xs px-4 py-2 rounded-bl-2xl">MINI-TEST</div>
                                                <h3 className="text-2xl font-black text-indigo-900 mb-8 mt-2">Phần luyện tập: {topic.title}</h3>

                                                <div className="space-y-6">
                                                    {topic.quiz.map((q, idx) => {
                                                        const userAns = tAns[idx];
                                                        const isCorrect = userAns === q.answer;
                                                        return (
                                                            <div key={idx} className={`p-6 rounded-2xl border ${isSub ? (isCorrect ? 'border-emerald-200 bg-emerald-50/30' : 'border-red-200 bg-red-50/30') : 'border-slate-200 bg-slate-50'}`}>
                                                                <p className="font-bold text-slate-800 text-lg mb-4">{idx + 1}. {q.q}</p>

                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                                    {q.options.map((opt, i) => {
                                                                        let optStyle = "bg-white border-slate-200 hover:border-indigo-400 hover:shadow-md";
                                                                        if (isSub) {
                                                                            if (opt === q.answer) optStyle = "bg-emerald-100 border-emerald-500 text-emerald-800 font-bold shadow-sm";
                                                                            else if (userAns === opt) optStyle = "bg-red-100 border-red-500 text-red-800 line-through opacity-70";
                                                                            else optStyle = "bg-white border-slate-200 opacity-50";
                                                                        } else if (userAns === opt) {
                                                                            optStyle = "bg-indigo-50 border-indigo-500 text-indigo-800 shadow-md ring-1 ring-indigo-500";
                                                                        }

                                                                        return (
                                                                            <label key={i} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${optStyle}`}>
                                                                                <input
                                                                                    type="radio"
                                                                                    name={`gram-${topic.id}-${idx}`}
                                                                                    checked={userAns === opt}
                                                                                    onChange={() => handleAnswer(topic.id, idx, opt)}
                                                                                    disabled={isSub}
                                                                                    className="w-5 h-5 accent-indigo-600 cursor-pointer disabled:opacity-50 shrink-0"
                                                                                />
                                                                                <span className="font-medium">{opt}</span>
                                                                            </label>
                                                                        );
                                                                    })}
                                                                </div>
                                                                {isSub && (
                                                                    <div className="mt-4 pt-4 border-t border-slate-200/50 flex items-center">
                                                                        {isCorrect ? (
                                                                            <span className="text-emerald-600 font-bold flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Hoàn toàn chính xác</span>
                                                                        ) : (
                                                                            <span className="text-red-500 font-bold flex items-center gap-2"><XCircle className="w-5 h-5" /> Sai mất rồi. Đáp án đúng: {q.answer}</span>
                                                                        )}
                                                                    </div>
                                                                )}
                                                            </div>
                                                        )
                                                    })}
                                                </div>

                                                {!isSub ? (
                                                    <div className="mt-10">
                                                        <button
                                                            onClick={() => handleSubmitQuiz(topic.id)}
                                                            disabled={Object.keys(tAns).length < topic.quiz.length}
                                                            className="w-full md:w-auto px-10 bg-indigo-600 disabled:bg-slate-300 hover:bg-indigo-700 text-white font-black py-4 rounded-full shadow-xl shadow-indigo-200 transition-transform active:scale-95"
                                                        >
                                                            Nộp bài thi kiểm tra ({topic.quiz.length} câu)
                                                        </button>
                                                        {Object.keys(tAns).length < topic.quiz.length && (
                                                            <p className="text-sm text-slate-400 mt-3 font-medium">Bạn cần chọn đủ {topic.quiz.length} đáp án để có thể nộp bài.</p>
                                                        )}
                                                    </div>
                                                ) : (
                                                    <div className="mt-10 bg-indigo-900 text-white p-6 md:p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between shadow-2xl relative overflow-hidden">
                                                        <div className="absolute -right-10 -bottom-10 opacity-10">
                                                            <TargetIcon width={200} height={200} />
                                                        </div>
                                                        <div className="relative z-10 text-center md:text-left mb-6 md:mb-0">
                                                            <p className="text-indigo-200 text-sm font-bold uppercase tracking-widest mb-2">Thẻ điểm của bạn</p>
                                                            <p className="text-4xl font-black text-amber-400">{getScore(topic.id, topic.quiz)} / {topic.quiz.length} <span className="text-2xl text-white font-bold ml-2">Đạt</span></p>
                                                        </div>
                                                        <div className="relative z-10">
                                                            <button
                                                                onClick={() => {
                                                                    setTopicAnswers(prev => ({ ...prev, [topic.id]: {} }));
                                                                    setTopicSubmitted(prev => ({ ...prev, [topic.id]: false }));
                                                                }}
                                                                className="bg-white text-indigo-900 hover:bg-indigo-50 px-8 py-3 rounded-full font-bold shadow-lg transition-transform active:scale-95"
                                                            >
                                                                Thi lại mục này
                                                            </button>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                )}
            </div>
        </div>
    );
}

// simple inline svg helper
function TargetIcon(props: any) {
    return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></svg>
}
