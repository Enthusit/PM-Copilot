import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useSessionStore } from "../store/sessionStore";
import { useChatStore } from "../store/chatStore";

import SessionList from "../components/Sidebar/SessionList";
import NewSessionButton from "../components/Sidebar/NewSessionButton";

import ChatWindow from "../components/Chat/ChatWindow";
import MessageComposer from "../components/Chat/MessageComposer";

import ScoreCard from "../components/SystemState/ScoreCard";
import ModeBadge from "../components/SystemState/ModeBadge";
import GapsList from "../components/SystemState/GapsList";

import PRDSidePanel from "../components/PRD/PRDSidePanel";

export default function SessionPage() {
  const { session_id } = useParams();

  const loadSessions = useSessionStore((s) => s.loadSessions);
  const selectSession = useSessionStore((s) => s.selectSession);

  const messages = useChatStore((s) => s.messages);
  const systemState = useChatStore((s) => s.systemState);
  const completed = useChatStore((s) => s.completed);

  useEffect(() => {
    loadSessions();
    selectSession(session_id);
  }, [session_id]);

  const lastAssistant =
    messages.filter((m) => m.sender === "assistant").slice(-1)[0];

  return (
    <div className="flex h-screen">

      {/* LEFT SIDEBAR */}
      <div className="w-20p border-r p-4 bg-white shadow-sm">
        <NewSessionButton />
        <SessionList />
      </div>

      {/* CHAT AREA */}
      <div className="flex flex-col flex-1 bg-light">
        <div className="flex-1 overflow-auto">
          <ChatWindow />
        </div>
        {!completed && <MessageComposer session_id={session_id} />}
      </div>

      {/* RIGHT PANEL */}
      {completed ? (
        <PRDSidePanel prd={lastAssistant?.text || ""} />
      ) : (
        <div className="w-25p border-l p-4 bg-light">
          <ScoreCard maturity={systemState.maturity} />
          <div className="mt-4">
            <p className="text-sm">Current Mode</p>
            <ModeBadge mode={systemState.mode} />
          </div>
          <GapsList gaps={systemState.gaps} />
        </div>
      )}

    </div>
  );
}
