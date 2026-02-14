"use client";

import { Mic } from "lucide-react";
import AudioRecorder from "@/components/AudioRecorder";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-white/10 bg-gradient-to-b from-zinc-200/0 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto  lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          Built with&nbsp;
          <code className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-600">
            Amazon Nova 2 Sonic
          </code>
        </p>
        <div className="fixed bottom-0 left-0 flex h-48 w-full items-end justify-center bg-gradient-to-t from-white via-white dark:from-black dark:via-black lg:static lg:h-auto lg:w-auto lg:bg-none">
          <a
            className="pointer-events-none flex place-items-center gap-2 p-8 lg:pointer-events-auto lg:p-0"
            href="https://amazon-nova.devpost.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            By <span className="font-bold">Team Orion</span>
          </a>
        </div>
      </div>

      <div className="relative flex place-items-center before:absolute before:h-[300px] before:w-full sm:before:w-[480px] before:-translate-x-1/2 before:rounded-full before:bg-gradient-to-br before:from-blue-500 before:to-purple-500 before:opacity-10 before:blur-3xl before:content-[''] after:absolute after:-z-20 after:h-[180px] after:w-full sm:after:w-[240px] after:translate-x-1/3 after:bg-gradient-to-br after:from-sky-400 after:to-indigo-400 after:opacity-10 after:blur-3xl after:content-[''] before:dark:from-transparent before:dark:to-blue-700 before:dark:opacity-10 after:dark:from-sky-900 after:dark:via-[#0141ff] after:dark:opacity-40 before:lg:h-[360px] z-[-1]">
        <div className="text-center space-y-4">
          <h1 className="text-6xl font-extrabold tracking-tight lg:text-8xl mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
            EchoLog
          </h1>
          <p className="text-xl text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Your AI-powered voice journal. Speak freely, listen deeply.
          </p>
        </div>
      </div>

      <div className="mb-32 grid text-center lg:max-w-5xl lg:w-full lg:mb-0 lg:text-left justify-center">
        <AudioRecorder />
      </div>
    </main>
  );
}
