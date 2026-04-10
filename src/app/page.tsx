'use client';

import { useState } from 'react';

type TestConfig = {
    grade: number;
    format: 'choice' | 'essay' | 'mixed';
    duration: 15 | 60 | 90;
    mixRatio: number; // Percentage of choice questions (0-100)
};

export default function Home() {
    const [config, setConfig] = useState<TestConfig>({
        grade: 5,
        format: 'mixed',
        duration: 60,
        mixRatio: 70,
    });

    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    // Trạng thái làm bài
    const [answers, setAnswers] = useState<Record<number, string>>({});
    const [submitted, setSubmitted] = useState(false);
    const [finalScore, setFinalScore] = useState<number>(0);

    const durationOptions = [
        { value: 15, label: '15 phút (20 câu)' },
        { value: 60, label: '60 phút (50 câu)' },
        { value: 90, label: '90 phút (70 câu)' },
    ];

    const handleGenerate = async () => {
        setLoading(true);
        setResult(null);
        setAnswers({});
        setSubmitted(false);
        setFinalScore(0);
        try {
            const res = await fetch('/api/generate-test', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(config),
            });
            const data = await res.json();
            setResult(data);
        } catch (err) {
            console.error(err);
            alert('Đã xảy ra lỗi khi tạo đề bài.');
        } finally {
            setLoading(false);
        }
    };

    const handleAnswer = (qIndex: number, val: string) => {
        if (submitted) return;
        setAnswers(prev => ({ ...prev, [qIndex]: val }));
    };

    const handleSubmitTest = () => {
        if (!result) return;
        let score = 0;
        result.questions.forEach((q: any, idx: number) => {
            if (q.type === 'choice') {
                if (answers[idx] === q.correctAnswer) {
                    score += q.points;
                }
            }
        });
        setFinalScore(score);
        setSubmitted(true);
    };

    return (
        <div className="flex h-full w-full flex-col md:flex-row">
            <div className="w-full md:w-5/12 p-8 bg-slate-50/50 border-r border-slate-100">
                <div className="mb-6">
                    <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
                        English Test Configurator
                    </h1>
                    <p className="text-slate-500 text-sm mt-1">
                        Thiết lập bài kiểm tra tiếng Anh trong vài giây.
                    </p>
                </div>

                <div className="space-y-6">
                    {/* Trình độ (Grade) */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700">Trình độ (Lớp)</label>
                        <select
                            title="grade"
                            className="w-full rounded-xl border-slate-200 shadow-sm p-3 bg-white hover:border-blue-400 focus:border-blue-500 focus:ring focus:ring-blue-200 outline-none transition-all cursor-pointer"
                            value={config.grade}
                            onChange={(e) => setConfig({ ...config, grade: Number(e.target.value) })}
                        >
                            {Array.from({ length: 10 }, (_, i) => i + 1).map((grade) => (
                                <option key={grade} value={grade}>Lớp {grade}</option>
                            ))}
                        </select>
                    </div>

                    {/* Thời lượng (Duration) */}
                    <div className="space-y-3">
                        <label className="text-sm font-semibold text-slate-700">Thời lượng làm bài</label>
                        <div className="grid grid-cols-3 gap-2">
                            {durationOptions.map((opt) => (
                                <button
                                    key={opt.value}
                                    type="button"
                                    onClick={() => setConfig({ ...config, duration: opt.value as 15 | 60 | 90 })}
                                    className={`py-2 px-1 text-center rounded-lg text-sm font-medium transition-all ${config.duration === opt.value
                                        ? 'bg-blue-600 text-white shadow-md shadow-blue-200'
                                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 cursor-pointer'
                                        }`}
                                >
                                    {opt.value} phút
                                </button>
                            ))}
                        </div>
                        <p className="text-xs text-slate-400">
                            {config.duration === 15 ? 'Hệ thống tự phân bổ 20 câu.' :
                                config.duration === 60 ? 'Hệ thống tự phân bổ 50 câu.' : 'Hệ thống tự phân bổ 70 câu.'}
                        </p>
                    </div>

                    {/* Hình thức & Ratio */}
                    <div className="space-y-3 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                        <label className="text-sm font-semibold text-slate-700">Hình thức bài thi</label>
                        <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="format"
                                    value="choice"
                                    className="accent-blue-600 w-4 h-4 cursor-pointer"
                                    checked={config.format === 'choice'}
                                    onChange={() => setConfig({ ...config, format: 'choice' })}
                                />
                                <span className="text-sm text-slate-600">Trắc nghiệm</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="format"
                                    value="essay"
                                    className="accent-blue-600 w-4 h-4 cursor-pointer"
                                    checked={config.format === 'essay'}
                                    onChange={() => setConfig({ ...config, format: 'essay' })}
                                />
                                <span className="text-sm text-slate-600">Tự luận</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="format"
                                    value="mixed"
                                    className="accent-blue-600 w-4 h-4 cursor-pointer"
                                    checked={config.format === 'mixed'}
                                    onChange={() => setConfig({ ...config, format: 'mixed' })}
                                />
                                <span className="text-sm text-slate-600">Kết hợp</span>
                            </label>
                        </div>

                        {config.format === 'mixed' && (
                            <div className="mt-4 pt-4 border-t border-slate-100">
                                <div className="flex justify-between items-end mb-2">
                                    <label className="text-sm font-semibold text-slate-700">Tỷ lệ Trắc nghiệm / Tự luận</label>
                                    <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                                        {config.mixRatio}% / {100 - config.mixRatio}%
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    min="10"
                                    title="mix ratio"
                                    max="90"
                                    step="10"
                                    value={config.mixRatio}
                                    onChange={(e) => setConfig({ ...config, mixRatio: Number(e.target.value) })}
                                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                                />
                                <div className="flex justify-between text-xs text-slate-400 mt-2">
                                    <span>Trắc nghiệm ({config.mixRatio}%)</span>
                                    <span>Tự luận ({100 - config.mixRatio}%)</span>
                                </div>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleGenerate}
                        disabled={loading}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 px-4 rounded-xl shadow-lg transition-transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Đang tạo bài thi...' : 'Tạo bài thi mới'}
                    </button>
                </div>
            </div>

            <div className="w-full md:w-7/12 p-8 bg-white overflow-y-auto max-h-[800px] relative">
                {result ? (
                    <div className="pb-24"> {/* Padding bottom for submit button */}
                        <div className="flex items-center justify-between border-b pb-4 mb-6 sticky top-0 bg-white z-10">
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">Nội dung bài thi</h2>
                                {submitted && (
                                    <p className="text-sm font-medium text-blue-600 mt-1">Đã chấm điểm</p>
                                )}
                            </div>
                            <div className="flex flex-col items-end">
                                <div className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-sm font-semibold mb-1">
                                    Thang điểm: 100
                                </div>
                                {submitted && (
                                    <div className="bg-emerald-500 text-white shadow-md shadow-emerald-200 px-4 py-1.5 rounded-full text-lg font-bold">
                                        Đạt: {finalScore.toFixed(2)}đ
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="space-y-6">
                            {result.questions.map((q: any, idx: number) => {
                                const isChoice = q.type === 'choice';
                                const userAns = answers[idx];
                                const isCorrect = userAns === q.correctAnswer;

                                return (
                                    <div key={idx} className={`p-5 border rounded-xl transition-colors ${submitted
                                        ? isChoice
                                            ? isCorrect
                                                ? 'border-emerald-300 bg-emerald-50/30'
                                                : 'border-red-300 bg-red-50/30'
                                            : 'border-amber-200 bg-amber-50/30'
                                        : 'border-slate-200 hover:border-blue-300'
                                        }`}>
                                        <div className="flex justify-between items-start mb-3">
                                            <span className="inline-block bg-slate-100 text-slate-600 text-xs px-2 py-1 rounded uppercase font-semibold tracking-wider">
                                                Câu {idx + 1} - {isChoice ? 'Trắc nghiệm' : 'Tự luận'}
                                            </span>
                                            <span className="text-sm font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                                                {q.points.toFixed(2)} đ
                                            </span>
                                        </div>

                                        <p className="font-medium text-slate-800 text-lg mb-4">{q.content}</p>

                                        {isChoice && (
                                            <div className="space-y-2">
                                                {q.options?.map((opt: string, i: number) => {
                                                    let optStyle = "bg-slate-50 border-slate-100 hover:bg-blue-50";

                                                    if (submitted) {
                                                        const isThisOptCorrect = opt === q.correctAnswer;
                                                        const isThisOptSelected = opt === userAns;

                                                        if (isThisOptCorrect) {
                                                            optStyle = "bg-emerald-100 border-emerald-400 text-emerald-800 font-medium shadow-sm";
                                                        } else if (isThisOptSelected && !isThisOptCorrect) {
                                                            optStyle = "bg-red-100 border-red-400 text-red-800 line-through opacity-70";
                                                        } else {
                                                            optStyle = "bg-slate-50 border-slate-100 opacity-50";
                                                        }
                                                    } else if (userAns === opt) {
                                                        optStyle = "bg-blue-50 border-blue-400 text-blue-800 shadow-sm";
                                                    }

                                                    return (
                                                        <label key={i} className={`flex gap-3 items-center p-3 rounded-lg border cursor-pointer transition-all ${optStyle}`}>
                                                            <input
                                                                type="radio"
                                                                name={`question-${idx}`}
                                                                className="w-5 h-5 accent-blue-600 cursor-pointer shrink-0 disabled:opacity-50"
                                                                checked={userAns === opt}
                                                                onChange={() => handleAnswer(idx, opt)}
                                                                disabled={submitted}
                                                            />
                                                            <span className="text-sm">{opt}</span>
                                                        </label>
                                                    )
                                                })}
                                                {submitted && q.type === 'choice' && (
                                                    <div className="mt-3 text-sm">
                                                        {isCorrect ? (
                                                            <span className="text-emerald-600 font-bold flex items-center gap-1">
                                                                ✓ Trả lời chính xác (+{q.points.toFixed(2)}đ)
                                                            </span>
                                                        ) : (
                                                            <span className="text-red-500 font-bold flex items-center gap-1">
                                                                ✗ Trả lời sai (0đ)
                                                            </span>
                                                        )}
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {!isChoice && (
                                            <div>
                                                <textarea
                                                    title="essay answer"
                                                    value={userAns || ''}
                                                    onChange={(e) => handleAnswer(idx, e.target.value)}
                                                    disabled={submitted}
                                                    className={`w-full !min-h-[100px] border-2 border-dashed rounded-lg p-3 text-sm resize-none outline-none transition-all ${submitted
                                                        ? 'border-amber-200 bg-white text-slate-600'
                                                        : 'border-slate-200 text-slate-700 focus:border-blue-400 focus:ring-1 focus:ring-blue-100'
                                                        }`}
                                                    placeholder="Học sinh điền câu trả lời vào đây..."
                                                ></textarea>
                                                {submitted && (
                                                    <p className="text-amber-600 text-sm font-semibold mt-2">
                                                        ✎ Phần tự luận sẽ do giáo viên chấm điểm thủ công (Tối đa: {q.points.toFixed(2)}đ).
                                                    </p>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                )
                            })}
                        </div>

                        {!submitted && (
                            <div className="mt-8 pt-6 border-t border-slate-100">
                                <button
                                    onClick={handleSubmitTest}
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-blue-200 transition-transform active:scale-95"
                                >
                                    Nộp bài & Xem điểm
                                </button>
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="h-full flex flex-col items-center justify-center text-center opacity-50 space-y-4">
                        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <svg className="w-10 h-10 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                        </div>
                        <h3 className="text-xl font-bold text-slate-700">Chưa có bài thi nào</h3>
                        <p className="text-slate-500 max-w-sm">
                            Cấu hình các tham số bên trái và nhấn tạo bài thi để xem kết quả bản nháp cấu trúc được tính toán logic.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}

function MetricBox({ label, value }: { label: string, value: string | number }) {
    return (
        <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex flex-col items-center justify-center text-center">
            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500 block mb-1">{label}</span>
            <span className="text-sm font-semibold text-slate-800">{value}</span>
        </div>
    );
}
