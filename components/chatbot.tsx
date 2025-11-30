"use client";
import { useState } from "react";
import { MessageCircle, X, Bot } from "lucide-react";

const QA = [
    {
        q: "営業時間は？",
        a: "営業時間は9:30〜19:30です。金曜日は定休日です。",
    },
    {
        q: "定休日は？",
        a: "定休日は金曜日です。",
    },
    {
        q: "配達サービスはありますか？",
        a: "ホームデリバリーはまだ開始していません。",
    },
    {
        q: "店舗の場所は？",
        a: "東京都中野区新井５−１６−1にあります。",
    },
    {
        q: "電話注文できますか？",
        a: "お電話でのご注文も承っております。店舗までお電話ください。",
    },


];

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [selected, setSelected] = useState<number | null>(null);

    return (
        <>
            {/* Chat Toggle Button */}
            <button
                onClick={() => setIsOpen((v) => !v)}
                className="fixed bottom-6 right-6 z-50 w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white rounded-full shadow-lg flex items-center justify-center"
                aria-label="Open chat"
            >
                {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
                {!isOpen && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 items-center justify-center text-xs font-bold text-white">
                            1
                        </span>
                    </span>
                )}
            </button>

            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-6 z-40 w-64 h-72 bg-white dark:bg-gray-900 rounded-xl shadow-2xl border border-green-200 dark:border-green-800 flex flex-col">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white p-3 rounded-t-xl flex items-center space-x-2 border-b-4 border-green-700 shadow-md">
                        <span className="text-2xl"></span>
                        <span className="font-bold text-base tracking-wide drop-shadow">ベジロボAIチャット</span>
                    </div>

                    {/* Q&A */}
                    <div className="flex-1 p-3 flex flex-col space-y-2 overflow-y-auto">
                        {selected === null ? (
                            QA.map((item, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelected(idx)}
                                    className="w-full text-left px-3 py-2 bg-green-50 dark:bg-green-900/30 rounded-lg hover:bg-green-100 dark:hover:bg-green-800/50 text-sm text-green-900 dark:text-green-100 border border-green-100 dark:border-green-800 transition-colors"
                                >
                                    {item.q}
                                </button>
                            ))
                        ) : (
                            <div className="flex flex-col space-y-3 items-end">
                                <div className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-4 py-2 rounded-lg text-sm max-w-[80%] self-end">
                                    {QA[selected].q}
                                </div>
                                <div className="flex items-center space-x-2 self-start">
                                    <Bot className="w-4 h-4 text-green-600" />
                                    <div className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 px-4 py-2 rounded-lg text-sm max-w-[80%]">
                                        {QA[selected].a}
                                    </div>
                                </div>
                                <button
                                    onClick={() => setSelected(null)}
                                    className="text-xs text-green-600 dark:text-green-300 underline mt-2 self-center"
                                >
                                    質問一覧に戻る
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </>
    );
} 