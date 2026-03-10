'use client'

import { useState, useEffect, ChangeEvent, FormEvent } from 'react'

interface Score {
  id: number
  game: string
  player: string
  score: number
  date: string
}

export default function Home() {
  const [scores, setScores] = useState<Score[]>([])
  const [game, setGame] = useState<string>('')
  const [player, setPlayer] = useState<string>('')
  const [score, setScore] = useState<string>('')
  //cotoh ya say

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedScores = localStorage.getItem('boardgame-scores')
      if (savedScores) {
        try {
          setScores(JSON.parse(savedScores))
        } catch (error) {
          console.error('Failed to parse scores:', error)
        }
      }
    }
  }, [])

  const saveScore = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!game || !player || !score) return

    const newScore: Score = {
      id: Date.now(),
      game,
      player,
      score: parseInt(score, 10),
      date: new Date().toLocaleDateString()
    }

    const updatedScores = [...scores, newScore]
    setScores(updatedScores)
    
    if (typeof window !== 'undefined') {
      localStorage.setItem('boardgame-scores', JSON.stringify(updatedScores))
    }

    setGame('')
    setPlayer('')
    setScore('')
  }

  const deleteScore = (id: number) => {
    const updatedScores = scores.filter(s => s.id !== id)
    setScores(updatedScores)
    if (typeof window !== 'undefined') {
      localStorage.setItem('boardgame-scores', JSON.stringify(updatedScores))
    }
  }

  const handleGameChange = (e: ChangeEvent<HTMLInputElement>) => {
    setGame(e.target.value)
  }

  const handlePlayerChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPlayer(e.target.value)
  }

  const handleScoreChange = (e: ChangeEvent<HTMLInputElement>) => {
    setScore(e.target.value)
  }

  const highestScore = scores.length > 0 ? Math.max(...scores.map(s => s.score)) : 0
  const totalGames = scores.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 min-h-screen p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12 pt-8">
            <div className="inline-flex items-center justify-center gap-3 mb-4">
              <span className="text-4xl">🎲</span>
              <h1 className="text-5xl md:text-6xl font-black bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400">
                Game Tracker
              </h1>
              <span className="text-4xl">🎯</span>
            </div>
            <p className="text-slate-400 text-lg">Catat skor board game favoritmu dengan gaya yang modern</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="bg-gradient-to-br from-cyan-500/30 to-cyan-600/20 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/50 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-cyan-300 text-sm font-semibold mb-1">Total Permainan</p>
                  <p className="text-4xl font-bold text-white">{totalGames}</p>
                </div>
                <span className="text-4xl">📊</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-pink-500/30 to-pink-600/20 backdrop-blur-xl rounded-2xl p-6 border border-pink-500/50 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-pink-300 text-sm font-semibold mb-1">Skor Tertinggi</p>
                  <p className="text-4xl font-bold text-white">{highestScore}</p>
                </div>
                <span className="text-4xl">⭐</span>
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-500/30 to-purple-600/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/50 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-300 text-sm font-semibold mb-1">Rata-rata Skor</p>
                  <p className="text-4xl font-bold text-white">
                    {totalGames > 0 ? Math.round(scores.reduce((sum, s) => sum + s.score, 0) / totalGames) : 0}
                  </p>
                </div>
                <span className="text-4xl">📈</span>
              </div>
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={saveScore} className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 mb-12 border border-slate-700/50 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-2xl">✏️</span> Tambah Skor Baru
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-slate-300 text-sm font-semibold mb-2">Nama Game</label>
                <input
                  type="text"
                  placeholder="Catan, Monopoly, dll"
                  value={game}
                  onChange={handleGameChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-700/50 text-white placeholder-slate-500 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="block text-slate-300 text-sm font-semibold mb-2">Nama Pemain</label>
                <input
                  type="text"
                  placeholder="Nama kamu"
                  value={player}
                  onChange={handlePlayerChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-700/50 text-white placeholder-slate-500 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-pink-400 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="block text-slate-300 text-sm font-semibold mb-2">Skor</label>
                <input
                  type="number"
                  placeholder="0"
                  value={score}
                  onChange={handleScoreChange}
                  className="w-full px-4 py-3 rounded-xl bg-slate-700/50 text-white placeholder-slate-500 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition"
                />
              </div>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 via-pink-500 to-purple-500 hover:from-cyan-600 hover:via-pink-600 hover:to-purple-600 text-white font-bold py-3 px-6 rounded-xl transition duration-300 transform hover:scale-105 active:scale-95 shadow-lg"
                >
                  💾 Simpan
                </button>
              </div>
            </div>
          </form>

          {/* Score History */}
          <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-700/50 shadow-2xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span className="text-2xl">📜</span> Riwayat Skor
            </h2>
            {scores.length === 0 ? (
              <div className="text-center py-12">
                <span className="text-6xl block mb-4">🎮</span>
                <p className="text-slate-400 text-lg font-semibold">Belum ada skor yang tercatat</p>
                <p className="text-slate-500">Mulai dengan menambahkan skor game pertamamu di atas!</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-slate-600">
                      <th className="text-left py-4 px-6 text-slate-300 font-semibold">Game</th>
                      <th className="text-left py-4 px-6 text-slate-300 font-semibold">Pemain</th>
                      <th className="text-left py-4 px-6 text-slate-300 font-semibold">Skor</th>
                      <th className="text-left py-4 px-6 text-slate-300 font-semibold">Tanggal</th>
                      <th className="text-left py-4 px-6 text-slate-300 font-semibold">Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {scores.map((s: Score, idx: number) => (
                      <tr
                        key={s.id}
                        className={`border-b border-slate-700 transition-colors hover:bg-slate-700/50 ${
                          idx % 2 === 0 ? 'bg-slate-800/30' : 'bg-slate-700/20'
                        }`}
                      >
                        <td className="py-4 px-6 text-white font-semibold">
                          <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                            {s.game}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-slate-300">{s.player}</td>
                        <td className="py-4 px-6">
                          <span className="bg-gradient-to-r from-pink-500 to-purple-500 text-white font-bold py-1 px-3 rounded-lg">
                            {s.score}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-slate-400">{s.date}</td>
                        <td className="py-4 px-6">
                          <button
                            onClick={() => deleteScore(s.id)}
                            className="text-red-400 hover:text-red-300 font-semibold transition hover:scale-110"
                          >
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="text-center mt-12 mb-8">
            <p className="text-slate-500 text-sm">
              ✨ Board Game Score Tracker | Dibuat untuk anak SMA yang suka main board game
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}