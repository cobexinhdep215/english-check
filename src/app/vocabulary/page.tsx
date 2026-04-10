'use client';

import { useState } from 'react';
import { vocabDb } from '@/data/vocabDb';
import { Layers, Volume2, Search } from 'lucide-react';

export default function VocabularyPage() {
    const grades = Array.from({ length: 12 }, (_, i) => i + 1);
    const [selectedGrade, setSelectedGrade] = useState<number>(1);
    const [searchQuery, setSearchQuery] = useState('');

    const currentVocab = vocabDb[selectedGrade] || [];

    const filteredVocab = currentVocab.filter(v =>
        v.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.topic.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Grouping by topic for better visuals
    const vocabularyByTopic = filteredVocab.reduce((acc, vocab) => {
        if (!acc[vocab.topic]) acc[vocab.topic] = [];
        acc[vocab.topic].push(vocab);
        return acc;
    }, {} as Record<string, typeof currentVocab>);

    return (
        <div className="flex flex-col h-full bg-slate-50/50">
            {/* Header */}
            <div className="bg-white border-b border-slate-100 p-6 md:p-8 shrink-0">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 tracking-tight flex items-center gap-3">
                            <Layers className="text-amber-500 w-8 h-8" />
                            Từ vựng theo Giáo khoa
                        </h1>
                        <p className="text-slate-500 text-sm mt-2">
                            Bộ sưu tập Flashcard từ vựng theo chuẩn Lớp 1 - 12.
                        </p>
                    </div>

                    <div className="relative w-full md:w-64 shrink-0">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <Search className="text-slate-400 w-4 h-4" />
                        </div>
                        <input
                            type="text"
                            placeholder="Tra từ..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 rounded-xl border-2 border-slate-100 bg-slate-50 text-slate-800 focus:bg-white focus:border-amber-500 focus:ring-4 focus:ring-amber-100 transition-all outline-none text-sm"
                        />
                    </div>
                </div>

                {/* Grade Selector Tabs */}
                <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                    {grades.map(grade => {
                        const isActive = selectedGrade === grade;
                        const hasData = vocabDb[grade]?.length > 0;
                        return (
                            <button
                                key={grade}
                                onClick={() => setSelectedGrade(grade)}
                                className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-bold transition-all border-2 ${isActive
                                    ? 'bg-amber-500 border-amber-500 text-white shadow-md shadow-amber-200'
                                    : 'bg-white border-slate-200 text-slate-500 hover:border-amber-300 hover:text-amber-600'
                                    }`}
                            >
                                Lớp {grade} {hasData && !isActive && <span className="ml-1 w-2 h-2 inline-block rounded-full bg-blue-500 -translate-y-1"></span>}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 md:p-8 overflow-y-auto w-full">
                {currentVocab.length === 0 ? (
                    <div className="flex flex-col items-center justify-center p-12 text-slate-400 h-full">
                        <Layers className="w-16 h-16 mb-4 opacity-30" />
                        <h3 className="text-xl font-bold text-slate-600 mb-2">Đang cập nhật</h3>
                        <p className="text-center font-medium max-w-md">Dữ liệu từ vựng cho Lớp {selectedGrade} hiện chưa được nhập đầy đủ vào ngân hàng dữ liệu.</p>
                    </div>
                ) : Object.keys(vocabularyByTopic).length === 0 ? (
                    <div className="text-center py-12 text-slate-500">
                        Không tìm thấy từ vựng nào khớp với "{searchQuery}"
                    </div>
                ) : (
                    <div className="space-y-10 pb-20">
                        {Object.entries(vocabularyByTopic).map(([topicName, vocabs]) => (
                            <div key={topicName}>
                                <h2 className="text-sm font-black uppercase text-slate-400 tracking-widest mb-4 flex items-center gap-2">
                                    <span className="w-8 h-[2px] bg-slate-200 block"></span>
                                    Chủ đề: <span className="text-amber-500">{topicName}</span>
                                </h2>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                                    {vocabs.map(v => (
                                        <div key={v.id} className="group perspective bg-transparent h-40 cursor-pointer">
                                            {/* We simulate a modern flip flashcard using basic CSS transition on hover, or just a beautiful static card */}
                                            <div className="relative w-full h-full bg-white rounded-2xl border border-slate-200 p-5 shadow-sm hover:shadow-xl hover:border-amber-300 transition-all duration-300 flex flex-col justify-between">
                                                <div>
                                                    <div className="flex justify-between items-start">
                                                        <h3 className="text-2xl font-black text-slate-800 tracking-tight">{v.word}</h3>
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                const speech = new SpeechSynthesisUtterance(v.word);
                                                                speech.lang = 'en-US';
                                                                window.speechSynthesis.speak(speech);
                                                            }}
                                                            className="p-1.5 text-slate-400 hover:bg-amber-100 hover:text-amber-600 rounded-lg transition-colors"
                                                            title="Nghe phát âm"
                                                        >
                                                            <Volume2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                    <p className="text-slate-400 font-medium font-mono text-sm mt-1">{v.phonetic}</p>
                                                </div>
                                                <div className="pt-4 border-t border-slate-100">
                                                    <p className="text-amber-600 font-bold">{v.meaning}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
