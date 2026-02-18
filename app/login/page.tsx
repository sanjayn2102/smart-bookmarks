import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";
import LoginButton from "./LoginButton";

export default async function LoginPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (user) redirect("/dashboard");

  return (
    <>
      <style>{`
        @keyframes fadein { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin-slow { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
        @keyframes spin-rev { from { transform:rotate(360deg); } to { transform:rotate(0deg); } }
        @keyframes blink { 0%,100% { opacity:1; } 50% { opacity:0.15; } }
        @keyframes floatUp { 0%,100% { transform:translateY(0px); } 50% { transform:translateY(-18px); } }
        @keyframes floatUp2 { 0%,100% { transform:translateY(0px); } 50% { transform:translateY(-12px); } }
        @keyframes floatUp3 { 0%,100% { transform:translateY(0px); } 50% { transform:translateY(-22px); } }
        @keyframes dataFlow { 0% { stroke-dashoffset:60; opacity:0; } 30% { opacity:1; } 100% { stroke-dashoffset:-60; opacity:0; } }
        @keyframes shieldPulse { 0%,100% { filter:drop-shadow(0 0 6px rgba(34,197,94,0.4)); } 50% { filter:drop-shadow(0 0 18px rgba(34,197,94,0.9)); } }
        @keyframes lockBounce { 0%,100% { transform:translateY(0px); } 50% { transform:translateY(-8px); } }
        @keyframes cloudDrift { 0%,100% { transform:translateX(0px) translateY(0px); } 50% { transform:translateX(12px) translateY(-8px); } }
        @keyframes slide-up { from { opacity:0; transform:translateY(8px); } to { opacity:1; transform:translateY(0); } }
        @keyframes tokenSpin { 0% { stroke-dashoffset:200; } 100% { stroke-dashoffset:0; } }
        .card { animation: fadein 0.9s cubic-bezier(0.22,1,0.36,1) forwards; }
        .tag { animation: slide-up 0.5s ease forwards; opacity:0; }
      `}</style>

      <div style={{
        minHeight:"100vh",
        display:"flex", alignItems:"center", justifyContent:"center",
        fontFamily:"'Segoe UI', system-ui, sans-serif",
        position:"relative", overflow:"hidden",
        background:"linear-gradient(135deg, #0d1b2a 0%, #0a192f 40%, #0d2137 70%, #071520 100%)"
      }}>

        <svg style={{ position:"absolute", inset:0, width:"100%", height:"100%", zIndex:0 }}
          xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="cg1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25"/>
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="cg2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.18"/>
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="cg3" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.18"/>
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0"/>
            </radialGradient>
          </defs>

          {/* Color zones — blue=cloud, green=privacy, purple=oauth */}
          <ellipse cx="220" cy="300" rx="380" ry="320" fill="url(#cg1)"/>
          <ellipse cx="1280" cy="550" rx="320" ry="300" fill="url(#cg2)"/>
          <ellipse cx="1050" cy="160" rx="280" ry="240" fill="url(#cg3)"/>

          {/* ======= CLOUD UPLOAD (left) ======= */}
          <g transform="translate(60,140)" style={{animation:"cloudDrift 7s ease-in-out infinite"}}>
            {/* Cloud shape */}
            <ellipse cx="110" cy="65" rx="90" ry="50" fill="#1d4ed8" opacity="0.18"/>
            <ellipse cx="70"  cy="75" rx="55" ry="38" fill="#1d4ed8" opacity="0.18"/>
            <ellipse cx="150" cy="75" rx="60" ry="36" fill="#1d4ed8" opacity="0.18"/>
            <ellipse cx="110" cy="88" rx="100" ry="28" fill="#1d4ed8" opacity="0.18"/>
            <ellipse cx="110" cy="65" rx="90" ry="50" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.5"/>
            <ellipse cx="70"  cy="75" rx="55" ry="38" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.5"/>
            <ellipse cx="150" cy="75" rx="60" ry="36" fill="none" stroke="#3b82f6" strokeWidth="1.5" opacity="0.5"/>
            {/* Upload arrow */}
            <line x1="110" y1="108" x2="110" y2="175" stroke="#60a5fa" strokeWidth="2" opacity="0.7"/>
            <polygon points="100,120 110,100 120,120" fill="#60a5fa" opacity="0.7"/>
            {/* Data packets going up */}
            <rect x="95" y="140" width="12" height="8" rx="2" fill="#93c5fd" opacity="0.6"
              style={{animation:"dataFlow 2s 0s linear infinite"}}/>
            <rect x="112" y="155" width="12" height="8" rx="2" fill="#93c5fd" opacity="0.6"
              style={{animation:"dataFlow 2s 0.6s linear infinite"}}/>
            <text x="110" y="210" textAnchor="middle" fill="#60a5fa" fontSize="11" opacity="0.6" fontWeight="600">CLOUD STORAGE</text>
          </g>

          {/* ======= SHIELD + LOCK (right side) ======= */}
          <g transform="translate(1260,320)" style={{animation:"shieldPulse 3s ease-in-out infinite"}}>
            <path d="M55,0 L110,20 L110,70 C110,105 55,125 55,125 C55,125 0,105 0,70 L0,20 Z"
              fill="#14532d" opacity="0.25"/>
            <path d="M55,0 L110,20 L110,70 C110,105 55,125 55,125 C55,125 0,105 0,70 L0,20 Z"
              fill="none" stroke="#22c55e" strokeWidth="2" opacity="0.7"/>
            <path d="M30,65 L48,83 L80,45" fill="none" stroke="#22c55e" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round" opacity="0.9"/>
            <text x="55" y="150" textAnchor="middle" fill="#22c55e" fontSize="11" opacity="0.6" fontWeight="600">END-TO-END</text>
            <text x="55" y="165" textAnchor="middle" fill="#22c55e" fontSize="11" opacity="0.6" fontWeight="600">ENCRYPTED</text>
          </g>

          {/* ======= OAUTH FLOW (top center) ======= */}
          {/* Step 1: User */}
          <g transform="translate(430, 30)" opacity="0.65">
            <circle cx="35" cy="28" r="18" fill="none" stroke="#a78bfa" strokeWidth="1.5"/>
            <circle cx="35" cy="22" r="8" fill="#a78bfa" opacity="0.4"/>
            <path d="M15,55 C15,38 55,38 55,55" fill="#a78bfa" opacity="0.4"/>
            <text x="35" y="72" textAnchor="middle" fill="#a78bfa" fontSize="10" fontWeight="600">USER</text>
            {/* Arrow */}
            <line x1="58" y1="30" x2="105" y2="30" stroke="#a78bfa" strokeWidth="1.5"
              strokeDasharray="5 3" style={{animation:"dataFlow 1.5s linear infinite"}}/>
            <polygon points="103,25 112,30 103,35" fill="#a78bfa"/>
          </g>

          {/* Step 2: Google OAuth box */}
          <g transform="translate(540, 15)" opacity="0.65">
            <rect width="90" height="50" rx="10" fill="#1e3a5f" stroke="#60a5fa" strokeWidth="1.5"/>
            <circle cx="22" cy="25" r="12" fill="none" stroke="#60a5fa" strokeWidth="1.5"/>
            <text x="22" y="30" textAnchor="middle" fill="#60a5fa" fontSize="14" fontWeight="bold">G</text>
            <text x="60" y="22" fill="#93c5fd" fontSize="9">OAuth</text>
            <text x="60" y="34" fill="#93c5fd" fontSize="9">2.0</text>
            {/* Arrow */}
            <line x1="93" y1="25" x2="140" y2="25" stroke="#60a5fa" strokeWidth="1.5"
              strokeDasharray="5 3" style={{animation:"dataFlow 1.5s 0.5s linear infinite"}}/>
            <polygon points="138,20 147,25 138,30" fill="#60a5fa"/>
          </g>

          {/* Step 3: Token */}
          <g transform="translate(688, 15)" opacity="0.65">
            <rect width="90" height="50" rx="10" fill="#1e1040" stroke="#f59e0b" strokeWidth="1.5"/>
            <text x="45" y="20" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="600">ACCESS</text>
            <text x="45" y="32" textAnchor="middle" fill="#fbbf24" fontSize="9" fontWeight="600">TOKEN</text>
            <rect x="10" y="36" width="70" height="6" rx="3" fill="#fbbf24" opacity="0.4"/>
            {/* Arrow */}
            <line x1="93" y1="25" x2="140" y2="25" stroke="#f59e0b" strokeWidth="1.5"
              strokeDasharray="5 3" style={{animation:"dataFlow 1.5s 1s linear infinite"}}/>
            <polygon points="138,20 147,25 138,30" fill="#f59e0b"/>
          </g>

          {/* Step 4: App */}
          <g transform="translate(836, 15)" opacity="0.65">
            <rect width="80" height="50" rx="10" fill="#0f2d1a" stroke="#22c55e" strokeWidth="1.5"/>
            <text x="40" y="22" textAnchor="middle" fill="#22c55e" fontSize="9" fontWeight="600">SMART</text>
            <text x="40" y="34" textAnchor="middle" fill="#22c55e" fontSize="9" fontWeight="600">BOOKMARKS</text>
            <text x="40" y="46" textAnchor="middle" fill="#22c55e" fontSize="14">🔖</text>
          </g>

          {/* OAuth label */}
          <text x="660" y="90" textAnchor="middle" fill="#7c3aed" fontSize="11" opacity="0.5" fontWeight="600" letterSpacing="2">— OAuth 2.0 AUTHENTICATION FLOW —</text>

          {/* ======= LOCK (bottom left) ======= */}
          <g transform="translate(100, 680)" style={{animation:"lockBounce 4s ease-in-out infinite"}}>
            <rect x="8" y="36" width="64" height="50" rx="10" fill="#0c2a0c" stroke="#22c55e" strokeWidth="1.5" opacity="0.8"/>
            <path d="M22,36 L22,22 C22,6 58,6 58,22 L58,36" fill="none" stroke="#22c55e" strokeWidth="2" opacity="0.8"/>
            <circle cx="40" cy="58" r="7" fill="#22c55e" opacity="0.7"/>
            <rect x="36" y="58" width="8" height="14" rx="3" fill="#22c55e" opacity="0.7"/>
            <text x="40" y="110" textAnchor="middle" fill="#22c55e" fontSize="10" opacity="0.6" fontWeight="600">PRIVATE</text>
          </g>

          {/* ======= CLOUD DOWNLOAD (right bottom) ======= */}
          <g transform="translate(1150,640)" style={{animation:"cloudDrift 9s 2s ease-in-out infinite"}}>
            <ellipse cx="90" cy="52" rx="72" ry="40" fill="#1d4ed8" opacity="0.15"/>
            <ellipse cx="58" cy="60" rx="45" ry="30" fill="#1d4ed8" opacity="0.15"/>
            <ellipse cx="122" cy="60" rx="48" ry="28" fill="#1d4ed8" opacity="0.15"/>
            <ellipse cx="90" cy="72" rx="80" ry="22" fill="#1d4ed8" opacity="0.15"/>
            <ellipse cx="90" cy="52" rx="72" ry="40" fill="none" stroke="#3b82f6" strokeWidth="1.2" opacity="0.4"/>
            <line x1="90" y1="88" x2="90" y2="150" stroke="#60a5fa" strokeWidth="1.5" opacity="0.6"/>
            <polygon points="80,138 90,158 100,138" fill="#60a5fa" opacity="0.6"/>
            <text x="90" y="175" textAnchor="middle" fill="#60a5fa" fontSize="10" opacity="0.5" fontWeight="600">SYNC ANYWHERE</text>
          </g>

          {/* Fine dotted connection lines */}
          <g opacity="0.08">
            <line x1="230" y1="330" x2="550" y2="420" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 5"/>
            <line x1="1260" y1="420" x2="950" y2="480" stroke="#22c55e" strokeWidth="1" strokeDasharray="3 5"/>
            <line x1="180" y1="710" x2="480" y2="530" stroke="#22c55e" strokeWidth="1" strokeDasharray="3 5"/>
            <line x1="1200" y1="680" x2="900" y2="520" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 5"/>
          </g>
        </svg>

        {/* Card */}
        <div className="card" style={{
          position:"relative", zIndex:2, textAlign:"center",
          padding:"52px 44px", maxWidth:"420px", width:"100%", margin:"20px",
          background:"rgba(8,15,26,0.88)",
          border:"1px solid rgba(59,130,246,0.2)",
          borderRadius:"24px",
          backdropFilter:"blur(40px)",
          boxShadow:"0 0 0 1px rgba(59,130,246,0.06), 0 40px 100px rgba(0,0,0,0.8), inset 0 1px 0 rgba(255,255,255,0.04)"
        }}>

          <div style={{ position:"relative", width:"76px", height:"76px", margin:"0 auto 28px" }}>
            <div style={{
              position:"absolute", inset:"-12px", borderRadius:"50%",
              border:"1px solid rgba(59,130,246,0.4)",
              animation:"spin-slow 6s linear infinite"
            }}>
              <div style={{ position:"absolute", top:"-3px", left:"50%", width:"6px", height:"6px", borderRadius:"50%", background:"#3b82f6", transform:"translateX(-50%)" }}/>
            </div>
            <div style={{
              position:"absolute", inset:"-22px", borderRadius:"50%",
              border:"1px dashed rgba(34,197,94,0.25)",
              animation:"spin-rev 10s linear infinite"
            }}>
              <div style={{ position:"absolute", bottom:"-3px", left:"50%", width:"4px", height:"4px", borderRadius:"50%", background:"#22c55e", transform:"translateX(-50%)" }}/>
            </div>
            <div style={{
              width:"76px", height:"76px",
              background:"linear-gradient(135deg, #0f2d4a, #1e3a5f)",
              borderRadius:"20px", display:"flex", alignItems:"center",
              justifyContent:"center", fontSize:"32px",
              border:"1px solid rgba(59,130,246,0.4)",
              boxShadow:"0 0 30px rgba(59,130,246,0.25)"
            }}>🔖</div>
          </div>

          <div style={{ display:"flex", alignItems:"center", justifyContent:"center", gap:"6px", marginBottom:"14px" }}>
            <div style={{ width:"6px", height:"6px", borderRadius:"50%", background:"#22c55e", animation:"blink 1.5s infinite" }}/>
            <span style={{ color:"#22c55e", fontSize:"10px", letterSpacing:"2px", fontWeight:"600" }}>LIVE SYNC ENABLED</span>
          </div>

          <h1 style={{
            fontSize:"30px", fontWeight:"800", color:"#f1f5f9",
            margin:"0 0 10px", letterSpacing:"-0.5px"
          }}>Smart Bookmarks</h1>

          <p style={{ color:"#475569", fontSize:"14px", margin:"0 0 36px", lineHeight:1.8 }}>
            A private, real-time bookmark manager.<br/>Built for people who value their time.
          </p>

          <div style={{
            height:"1px",
            background:"linear-gradient(90deg, transparent, rgba(59,130,246,0.5), rgba(34,197,94,0.3), transparent)",
            marginBottom:"28px"
          }}/>

          <LoginButton />

          <div style={{ display:"flex", justifyContent:"center", gap:"8px", marginTop:"22px", flexWrap:"wrap" }}>
            {["🔒 Private", "☁️ Cloud sync", "🛡️ OAuth 2.0"].map((tag,i) => (
              <span key={tag} className="tag" style={{
                animationDelay:`${0.3+i*0.1}s`,
                background:"rgba(255,255,255,0.03)",
                border:"1px solid rgba(255,255,255,0.08)",
                borderRadius:"20px", padding:"4px 12px",
                fontSize:"11px", color:"#64748b"
              }}>{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}