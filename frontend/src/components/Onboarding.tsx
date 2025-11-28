import React, { useState } from 'react';
import { cn } from '../lib/utils';

interface OnboardingProps {
    onJoin: (username: string, room: string) => void;
}

export function Onboarding({ onJoin }: OnboardingProps) {
    const [username, setUsername] = useState('');
    const [room, setRoom] = useState('');

    const handleJoin = (e: React.FormEvent) => {
        e.preventDefault();
        if (username.trim() && room.trim()) {
            onJoin(username.trim(), room.trim());
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 font-mono">
            <div className="w-full max-w-md p-8 border-2 border-terminal-green bg-terminal-black shadow-glow relative">
                <div className="absolute top-0 left-0 w-full h-1 bg-terminal-green/20"></div>

                <div className="text-center mb-8 space-y-2">
                    <h1 className="text-2xl font-bold text-terminal-green text-glow uppercase tracking-widest">
                        System Access
                    </h1>
                    <p className="text-xs text-terminal-green-dim">
                        SECURE TERMINAL V.2.0.4
                    </p>
                </div>

                <form onSubmit={handleJoin} className="space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="username" className="text-xs uppercase tracking-wider text-terminal-green-dim">
                            Identity_String
                        </label>
                        <div className="relative group">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal-green">{'>'}</span>
                            <input
                                id="username"
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-terminal-black text-terminal-green pl-8 pr-4 py-3 border border-terminal-green/30 focus:border-terminal-green outline-none transition-all shadow-none placeholder:text-terminal-green-dim/20"
                                placeholder="ENTER_NAME"
                                required
                                autoComplete="off"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="room" className="text-xs uppercase tracking-wider text-terminal-green-dim">
                            Target_Frequency
                        </label>
                        <div className="relative group">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-terminal-green">{'>'}</span>
                            <input
                                id="room"
                                type="text"
                                value={room}
                                onChange={(e) => setRoom(e.target.value)}
                                className="w-full bg-terminal-black text-terminal-green pl-8 pr-4 py-3 border border-terminal-green/30 focus:border-terminal-green outline-none transition-all shadow-none placeholder:text-terminal-green-dim/20"
                                placeholder="ENTER_ROOM_ID"
                                required
                                autoComplete="off"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className={cn(
                            "w-full bg-terminal-green text-terminal-black py-3 font-bold uppercase tracking-widest hover:bg-terminal-green-dim transition-colors mt-4",
                            (!username || !room) && "opacity-50 cursor-not-allowed hover:bg-terminal-green"
                        )}
                        disabled={!username || !room}
                    >
                        Initialize Connection
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-[10px] text-terminal-green-dim animate-pulse">
                        WARNING: UNAUTHORIZED ACCESS IS PROHIBITED
                    </p>
                </div>
            </div>
        </div>
    );
}
