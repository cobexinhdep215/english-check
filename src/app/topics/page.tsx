'use client';

import { useState } from 'react';
import { topicsDb } from '@/data/topicsDb';
import { Target, CheckCircle2, XCircle, RefreshCw } from 'lucide-react';

export default function TopicsPage() {
    const [selectedTopicId, setSelectedTopicId] = useState<string>('objects');
    const topic = topicsDb[selectedTopicId];

    // Quiz States
    const [startedQuiz, setStartedQuiz] = useState(false);
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [submitted, setSubmitted] = useState(false);

    const handleSelectTopic = (id: string) => {
        setSelectedTopicId(id);
        setStartedQuiz(false);
        setAnswers({});
        setSubmitted(false);
    };

    const submitQuiz = () => {
        setSubmitted(true);
    };

    const resetQuiz = () => {
        setStartedQuiz(false);
        setAnswers({});
        setSubmitted(false);
    };

    const allCorrect = submitted && topic.quiz.every((q, idx) => answers[idx] === q.answer);
    let score = 0;
    if (submitted) {
        topic.quiz.forEach((q, i) => { if (answers[i] === q.answer) score++; });
    }

    return (
        <div className="flex flex-col h-full bg-slate-50/50">
            {/* Header */}
            <div className="bg-white border-b border-slate-100 p-6 md:p-8">
                <h1 className="text-3xl font-bold text-slate-800 tracking-tight flex items-center gap-3">
                    <Target className="text-blue-500 w-8 h-8" />
                    Chuyên đề Ngữ Pháp Cốt Lõi
                </h1>
                <p className="text-slate-500 text-sm mt-2">
                    Lý thuyết và bài tập trọng điểm cho 3 chuyên đề quan trọng nhất.
                </p>

                {/* Topic Tabs */}
                <div className="flex gap-4 mt-8 overflow-x-auto pb-2">
                    {Object.values(topicsDb).map((t) => {
                        const isActive = t.id === selectedTopicId;
                        return (
                            <button
                                key={t.id}
                                onClick={() => handleSelectTopic(t.id)}
                                className={`shrink-0 px-6 py-3 rounded-2xl font-bold text-sm transition-all ${isActive
                                        ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-100'
                                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200 scale-95'
                                    }`}
                            >
                                {t.title}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                <div className="max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8">

                    {/* Theory Section */}
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-sm font-black">1</span>
                            Lý thuyết
                        </h2>

                        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
                            {topic.theory.map((line, idx) => (
                                <p key={idx} className="text-slate-700 leading-relaxed text-[15px]">
                                    {line}
                                </p>
                            ))}
                        </div>
                    </div>

                    {/* Quiz Section */}
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-black">2</span>
                            Bài tập (Mini-test)
                        </h2>

                        {!startedQuiz ? (
                            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 p-8 rounded-3xl border border-emerald-100 text-center flex flex-col items-center justify-center min-h-[300px]">
                                <h3 className="font-bold text-emerald-800 text-lg mb-2">Đã hiểu lý thuyết?</h3>
                                <p className="text-emerald-600/80 text-sm mb-8">Thử thách ngay với {topic.quiz.length} câu trắc nghiệm siêu tốc nhé.</p>
                                <button
                                    onClick={() => setStartedQuiz(true)}
                                    className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-3 rounded-full shadow-lg shadow-emerald-200 transition-transform active:scale-95"
                                >
                                    Bắt đầu luyện tập
                                </button>
                            </div>
                        ) : (
                            <div className="space-y-6">
                                {topic.quiz.map((q, idx) => {
                                    const userAns = answers[idx];
                                    return (
                                        <div key={idx} className={`p-6 rounded-2xl border bg-white ${submitted ? (userAns === q.answer ? 'border-emerald-200 bg-emerald-50/20' : 'border-red-200 bg-red-50/20') : 'border-slate-200'}`}>
                                            <p className="font-bold text-slate-800 mb-4">{idx + 1}. {q.question}</p>
                                            <div className="space-y-3">
                                                {q.options.map((opt, i) => {
                                                    let optStyle = "bg-slate-50 border-slate-200 hover:bg-blue-50";

                                                    if (submitted) {
                                                        const isCorrect = opt === q.answer;
                                                        const isSelected = userAns === opt;
                                                        if (isCorrect) optStyle = "bg-emerald-100 border-emerald-500 text-emerald-800 font-bold";
                                                        else if (isSelected && !isCorrect) optStyle = "bg-red-100 border-red-500 text-red-800 line-through opacity-70";
                                                        else optStyle = "bg-slate-50 border-slate-200 opacity-50";
                                                    } else if (userAns === opt) {
                                                        optStyle = "bg-blue-50 border-blue-500 text-blue-800 shadow-sm";
                                                    }

                                                    return (
                                                        <label key={i} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${optStyle}`}>
                                                            <input
                                                                type="radio"
                                                                name={`quiz-${topic.id}-${idx}`}
                                                                checked={userAns === opt}
                                                                onChange={() => !submitted && setAnswers(prev => ({ ...prev, [idx]: opt }))}
                                                                className="w-4 h-4 accent-blue-600 shrink-0 cursor-pointer disabled:opacity-50"
                                                                disabled={submitted}
                                                            />
                                                            <span className="text-sm">{opt}</span>
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                            {submitted && (
                                                <div className="mt-4 flex items-center">
                                                    {userAns === q.answer ? (
                                                        <CheckCircle2 className="text-emerald-500 w-5 h-5 mr-2" />
                                                    ) : (
                                                        <XCircle className="text-red-500 w-5 h-5 mr-2" />
                                                    )}
                                                    <span className={`text-sm font-bold ${userAns === q.answer ? 'text-emerald-600' : 'text-red-600'}`}>
                                                        {userAns === q.answer ? 'Chính xác' : `Đáp án đúng là: ${q.answer}`}
                                                    </span>
                                                </div>
                                            )}
                                        </div>
                                    )
                                })}

                                {!submitted ? (
                                    <button
                                        onClick={submitQuiz}
                                        disabled={Object.keys(answers).length < topic.quiz.length}
                                        className="w-full bg-blue-600 disabled:bg-slate-300 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg transition-transform active:scale-95"
                                    >
                                        Nộp bài kiểm tra
                                    </button>
                                ) : (
                                    <div className="bg-slate-900 text-white p-6 rounded-2xl flex items-center justify-between shadow-2xl">
                                        <div>
                                            <p className="text-slate-400 text-sm font-semibold uppercase tracking-wider mb-1">Kết quả của bạn</p>
                                            <p className="text-2xl font-black">{score}/{topic.quiz.length} Đạt</p>
                                        </div>
                                        <button
                                            onClick={resetQuiz}
                                            className="flex items-center gap-2 bg-white/20 hover:bg-white/30 px-4 py-2 rounded-xl transition-all font-semibold"
                                        >
                                            <RefreshCw className="w-4 h-4" /> Làm lại
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
