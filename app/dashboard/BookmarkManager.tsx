"use client";

import { createClient } from "@/utils/supabase/client";
import { User } from "@supabase/supabase-js";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

type Bookmark = {
  id: string;
  user_id: string;
  title: string;
  url: string;
  created_at: string;
};

type Props = {
  user: User;
  initialBookmarks: Bookmark[];
};

export default function BookmarkManager({ user, initialBookmarks }: Props) {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>(initialBookmarks);
  const [url, setUrl] = useState("");
  const [title, setTitle] = useState("");
  const [isAdding, setIsAdding] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const channel = supabase
      .channel("bookmarks-realtime")
      .on("postgres_changes", { event: "INSERT", schema: "public", table: "bookmarks", filter: `user_id=eq.${user.id}` },
        (payload) => {
          const newBookmark = payload.new as Bookmark;
          setBookmarks((prev) => {
            if (prev.find((b) => b.id === newBookmark.id)) return prev;
            return [newBookmark, ...prev];
          });
        })
      .on("postgres_changes", { event: "DELETE", schema: "public", table: "bookmarks", filter: `user_id=eq.${user.id}` },
        (payload) => { setBookmarks((prev) => prev.filter((b) => b.id !== payload.old.id)); })
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, [user.id, supabase]);

  const validateUrl = (input: string): string => {
    let trimmed = input.trim();
    if (!trimmed.startsWith("http://") && !trimmed.startsWith("https://")) trimmed = "https://" + trimmed;
    return trimmed;
  };

  const handleAddBookmark = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!url.trim()) { setError("Please enter a URL."); return; }
    if (!title.trim()) { setError("Please enter a title."); return; }
    const validatedUrl = validateUrl(url);
    setIsAdding(true);
    const { data, error: insertError } = await supabase.from("bookmarks")
      .insert([{ user_id: user.id, url: validatedUrl, title: title.trim() }])
      .select().single();
    if (insertError) {
      setError("Failed to add bookmark. Please try again.");
    } else {
      setUrl(""); setTitle("");
      setBookmarks((prev) => { if (prev.find((b) => b.id === data.id)) return prev; return [data, ...prev]; });
      setSuccessMessage("Bookmark added!");
      setTimeout(() => setSuccessMessage(null), 2000);
    }
    setIsAdding(false);
  }, [url, title, user.id, supabase]);

  const handleDelete = useCallback(async (id: string) => {
    setDeletingId(id);
    const { error: deleteError } = await supabase.from("bookmarks").delete().eq("id", id).eq("user_id", user.id);
    if (deleteError) { setError("Failed to delete bookmark."); }
    else { setBookmarks((prev) => prev.filter((b) => b.id !== id)); }
    setDeletingId(null);
  }, [user.id, supabase]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/login");
    router.refresh();
  };

  const formatDate = (dateString: string) => new Date(dateString).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const getDomain = (urlString: string) => { try { return new URL(urlString).hostname.replace("www.", ""); } catch { return urlString; } };

  return (
    <>
      <style>{`
        @keyframes spin-slow { from{transform:rotate(0deg)}to{transform:rotate(360deg)} }
        @keyframes blink { 0%,100%{opacity:1}50%{opacity:0.2} }
        @keyframes floatA { 0%,100%{transform:translateY(0px)}50%{transform:translateY(-12px)} }
        @keyframes floatB { 0%,100%{transform:translateY(0px)}50%{transform:translateY(-18px)} }
        @keyframes dataFlow { 0%{stroke-dashoffset:80;opacity:0}30%{opacity:1}100%{stroke-dashoffset:-80;opacity:0} }
        @keyframes packetMove { 0%{transform:translateY(0);opacity:0}20%{opacity:1}80%{opacity:1}100%{transform:translateY(-70px);opacity:0} }
        @keyframes rise { 0%{transform:translateY(0);opacity:0}20%{opacity:0.6}80%{opacity:0.6}100%{transform:translateY(-100px);opacity:0} }
        @keyframes slideIn { from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)} }
        @keyframes shimmer { 0%,100%{opacity:0.5}50%{opacity:1} }
        .bookmark-row { animation: slideIn 0.4s ease forwards; }
        input::placeholder { color: #374151; }
        input:focus { outline: none; border-color: rgba(59,130,246,0.6) !important; box-shadow: 0 0 0 3px rgba(59,130,246,0.15); }
      `}</style>

      <div style={{
        minHeight:"100vh", fontFamily:"'Segoe UI', system-ui, sans-serif",
        background:"linear-gradient(145deg, #0d1b2a 0%, #0a192f 40%, #0c2040 70%, #071520 100%)",
        position:"relative", overflow:"hidden"
      }}>

        {/* Background SVG — same as login */}
        <svg style={{position:"fixed",inset:0,width:"100%",height:"100%",zIndex:0,pointerEvents:"none"}}
          xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="dg1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2563eb" stopOpacity="0.2"/>
              <stop offset="100%" stopColor="#2563eb" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="dg2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#22c55e" stopOpacity="0.15"/>
              <stop offset="100%" stopColor="#22c55e" stopOpacity="0"/>
            </radialGradient>
            <radialGradient id="dg3" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.15"/>
              <stop offset="100%" stopColor="#7c3aed" stopOpacity="0"/>
            </radialGradient>
          </defs>
          <ellipse cx="150" cy="200" rx="380" ry="300" fill="url(#dg1)"/>
          <ellipse cx="1300" cy="650" rx="320" ry="280" fill="url(#dg2)"/>
          <ellipse cx="1100" cy="150" rx="260" ry="220" fill="url(#dg3)"/>

          {/* Floating clouds */}
          <g style={{animation:"floatA 8s ease-in-out infinite"}}>
            <g transform="translate(40,80)" opacity="0.12">
              <ellipse cx="100" cy="55" rx="85" ry="45" fill="#1d4ed8"/>
              <ellipse cx="65" cy="63" rx="52" ry="34" fill="#1d4ed8"/>
              <ellipse cx="135" cy="63" rx="55" ry="32" fill="#1d4ed8"/>
              <ellipse cx="100" cy="55" rx="85" ry="45" fill="none" stroke="#3b82f6" strokeWidth="1.2" opacity="0.5"/>
              <line x1="100" y1="95" x2="100" y2="155" stroke="#60a5fa" strokeWidth="1.5" opacity="0.5"/>
              <polygon points="92,108 100,90 108,108" fill="#60a5fa" opacity="0.5"/>
              {[0,0.6,1.2].map((d,i)=>(
                <rect key={i} x={92} y={120+i*12} width="12" height="7" rx="2" fill="#93c5fd" opacity="0.6"
                  style={{animation:`packetMove 2.5s ${d}s ease-in-out infinite`}}/>
              ))}
            </g>
          </g>

          <g style={{animation:"floatB 10s 1.5s ease-in-out infinite"}}>
            <g transform="translate(1180,60)" opacity="0.12">
              <ellipse cx="75" cy="42" rx="60" ry="32" fill="#6d28d9"/>
              <ellipse cx="75" cy="42" rx="60" ry="32" fill="none" stroke="#a78bfa" strokeWidth="1.2" opacity="0.5"/>
              <line x1="75" y1="70" x2="75" y2="120" stroke="#a78bfa" strokeWidth="1.5" opacity="0.5"/>
              <polygon points="68,113 75,128 82,113" fill="#a78bfa" opacity="0.5"/>
            </g>
          </g>

          {/* Shield */}
          <g transform="translate(1290,350)" opacity="0.15" style={{animation:"floatA 6s 1s ease-in-out infinite"}}>
            <path d="M45,0 L90,16 L90,58 C90,86 45,102 45,102 C45,102 0,86 0,58 L0,16 Z"
              fill="#14532d" opacity="0.3"/>
            <path d="M45,0 L90,16 L90,58 C90,86 45,102 45,102 C45,102 0,86 0,58 L0,16 Z"
              fill="none" stroke="#22c55e" strokeWidth="1.8" opacity="0.7"/>
            <path d="M24,52 L38,66 L66,36" fill="none" stroke="#22c55e" strokeWidth="3"
              strokeLinecap="round" strokeLinejoin="round" opacity="0.8"/>
          </g>

          {/* Lock */}
          <g transform="translate(100,700)" opacity="0.15" style={{animation:"floatB 5s ease-in-out infinite"}}>
            <rect x="6" y="30" width="54" height="44" rx="9" fill="none" stroke="#22c55e" strokeWidth="1.8"/>
            <path d="M18,30 L18,18 C18,5 48,5 48,18 L48,30" fill="none" stroke="#22c55e" strokeWidth="1.8"/>
            <circle cx="33" cy="50" r="6" fill="#22c55e" opacity="0.6"/>
            <rect x="29" y="50" width="7" height="12" rx="3" fill="#22c55e" opacity="0.6"/>
          </g>

          {/* Rising bubbles */}
          {[{x:320,d:"0s",c:"#3b82f6"},{x:1100,d:"1s",c:"#22c55e"},{x:700,d:"2s",c:"#a78bfa"}].map((b,i)=>(
            <circle key={i} cx={b.x} cy="850" r="4" fill={b.c} opacity="0.4"
              style={{animation:`rise 5s ${b.d} ease-in-out infinite`}}/>
          ))}

          {/* Fine lines */}
          <g opacity="0.05">
            <line x1="200" y1="250" x2="550" y2="420" stroke="#3b82f6" strokeWidth="1" strokeDasharray="3 6"/>
            <line x1="1280" y1="400" x2="950" y2="500" stroke="#22c55e" strokeWidth="1" strokeDasharray="3 6"/>
          </g>
        </svg>

        {/* HEADER */}
        <header style={{
          position:"sticky", top:0, zIndex:10,
          background:"rgba(8,15,26,0.85)", backdropFilter:"blur(20px)",
          borderBottom:"1px solid rgba(59,130,246,0.15)",
          boxShadow:"0 4px 24px rgba(0,0,0,0.4)"
        }}>
          <div style={{maxWidth:"900px", margin:"0 auto", padding:"14px 20px", display:"flex", alignItems:"center", justifyContent:"space-between"}}>
            <div style={{display:"flex", alignItems:"center", gap:"10px"}}>
              <div style={{
                width:"36px", height:"36px", borderRadius:"10px",
                background:"linear-gradient(135deg, #0f2d4a, #1e3a5f)",
                border:"1px solid rgba(59,130,246,0.4)",
                display:"flex", alignItems:"center", justifyContent:"center", fontSize:"18px"
              }}>🔖</div>
              <span style={{fontSize:"18px", fontWeight:"800", color:"#f1f5f9", letterSpacing:"-0.3px"}}>Smart Bookmarks</span>
            </div>
            <div style={{display:"flex", alignItems:"center", gap:"12px"}}>
              <div style={{display:"flex", alignItems:"center", gap:"6px"}}>
                <div style={{width:"6px", height:"6px", borderRadius:"50%", background:"#22c55e", animation:"blink 2s infinite"}}/>
                <span style={{color:"#22c55e", fontSize:"10px", letterSpacing:"1.5px", fontWeight:"600"}}>LIVE</span>
              </div>
              {user.user_metadata?.avatar_url && (
                <img src={user.user_metadata.avatar_url} alt="avatar"
                  style={{width:"32px", height:"32px", borderRadius:"50%", border:"2px solid rgba(59,130,246,0.4)"}}/>
              )}
              <span style={{fontSize:"13px", color:"#64748b"}}>{user.user_metadata?.full_name || user.email}</span>
              <button onClick={handleSignOut} style={{
                fontSize:"12px", color:"#94a3b8", padding:"6px 14px", borderRadius:"8px",
                background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)",
                cursor:"pointer", transition:"all 0.2s"
              }}
                onMouseOver={e=>(e.currentTarget.style.background="rgba(255,255,255,0.1)")}
                onMouseOut={e=>(e.currentTarget.style.background="rgba(255,255,255,0.05)")}>
                Sign out
              </button>
            </div>
          </div>
        </header>

        {/* MAIN */}
        <main style={{maxWidth:"900px", margin:"0 auto", padding:"32px 20px", position:"relative", zIndex:1}}>

          {/* ADD FORM */}
          <div style={{
            background:"rgba(8,15,26,0.85)", border:"1px solid rgba(59,130,246,0.2)",
            borderRadius:"20px", padding:"28px 28px",
            backdropFilter:"blur(20px)", marginBottom:"28px",
            boxShadow:"0 8px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.04)"
          }}>
            <h2 style={{fontSize:"15px", fontWeight:"700", color:"#94a3b8", letterSpacing:"1px", marginBottom:"18px"}}>
              + ADD NEW BOOKMARK
            </h2>
            <form onSubmit={handleAddBookmark}>
              <div style={{display:"flex", flexDirection:"column", gap:"12px"}}>
                <input type="text" placeholder="Page title" value={title}
                  onChange={e=>setTitle(e.target.value)} disabled={isAdding}
                  style={{
                    width:"100%", padding:"12px 16px", borderRadius:"12px",
                    background:"rgba(255,255,255,0.04)", border:"1px solid rgba(59,130,246,0.2)",
                    color:"#f1f5f9", fontSize:"14px", transition:"all 0.2s",
                    boxSizing:"border-box"
                  }}/>
                <div style={{display:"flex", gap:"10px"}}>
                  <input type="text" placeholder="URL (e.g. https://example.com)" value={url}
                    onChange={e=>setUrl(e.target.value)} disabled={isAdding}
                    style={{
                      flex:1, padding:"12px 16px", borderRadius:"12px",
                      background:"rgba(255,255,255,0.04)", border:"1px solid rgba(59,130,246,0.2)",
                      color:"#f1f5f9", fontSize:"14px", transition:"all 0.2s"
                    }}/>
                  <button type="submit" disabled={isAdding} style={{
                    padding:"12px 24px", borderRadius:"12px", border:"none", cursor:"pointer",
                    background:"linear-gradient(135deg, #1d4ed8, #2563eb)",
                    color:"#fff", fontWeight:"700", fontSize:"14px",
                    boxShadow:"0 4px 16px rgba(37,99,235,0.4)", whiteSpace:"nowrap",
                    transition:"all 0.2s", opacity: isAdding ? 0.6 : 1
                  }}>
                    {isAdding ? "Adding..." : "+ Add"}
                  </button>
                </div>
                {error && (
                  <div style={{color:"#f87171", fontSize:"13px", background:"rgba(239,68,68,0.1)", border:"1px solid rgba(239,68,68,0.2)", borderRadius:"8px", padding:"10px 14px"}}>
                    ⚠️ {error}
                  </div>
                )}
                {successMessage && (
                  <div style={{color:"#4ade80", fontSize:"13px", background:"rgba(34,197,94,0.1)", border:"1px solid rgba(34,197,94,0.2)", borderRadius:"8px", padding:"10px 14px"}}>
                    ✅ {successMessage}
                  </div>
                )}
              </div>
            </form>
          </div>

          {/* BOOKMARKS LIST */}
          <div style={{display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"16px"}}>
            <h2 style={{fontSize:"15px", fontWeight:"700", color:"#94a3b8", letterSpacing:"1px"}}>
              YOUR BOOKMARKS <span style={{color:"#475569", fontWeight:"400"}}>({bookmarks.length})</span>
            </h2>
            <div style={{display:"flex", alignItems:"center", gap:"6px", background:"rgba(34,197,94,0.08)", border:"1px solid rgba(34,197,94,0.2)", borderRadius:"20px", padding:"4px 10px"}}>
              <div style={{width:"5px", height:"5px", borderRadius:"50%", background:"#22c55e", animation:"blink 1.5s infinite"}}/>
              <span style={{color:"#22c55e", fontSize:"10px", fontWeight:"600", letterSpacing:"1px"}}>REAL-TIME SYNC</span>
            </div>
          </div>

          {bookmarks.length === 0 ? (
            <div style={{
              background:"rgba(8,15,26,0.85)", border:"1px solid rgba(59,130,246,0.15)",
              borderRadius:"20px", padding:"60px 20px", textAlign:"center",
              backdropFilter:"blur(20px)"
            }}>
              <div style={{fontSize:"48px", marginBottom:"16px"}}>🔖</div>
              <h3 style={{color:"#475569", fontSize:"16px", fontWeight:"600", marginBottom:"8px"}}>No bookmarks yet</h3>
              <p style={{color:"#334155", fontSize:"13px"}}>Add your first bookmark above to get started!</p>
            </div>
          ) : (
            <div style={{display:"flex", flexDirection:"column", gap:"10px"}}>
              {bookmarks.map((bookmark, index) => (
                <div key={bookmark.id} className="bookmark-row" style={{
                  animationDelay:`${index*0.05}s`, opacity:0,
                  background:"rgba(8,15,26,0.85)", border:"1px solid rgba(59,130,246,0.12)",
                  borderRadius:"16px", padding:"16px 20px", backdropFilter:"blur(20px)",
                  display:"flex", alignItems:"center", gap:"14px",
                  transition:"all 0.2s", cursor:"default",
                  boxShadow:"0 4px 20px rgba(0,0,0,0.3)"
                }}
                  onMouseOver={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="rgba(59,130,246,0.35)";(e.currentTarget as HTMLDivElement).style.boxShadow="0 8px 30px rgba(0,0,0,0.5)";}}
                  onMouseOut={e=>{(e.currentTarget as HTMLDivElement).style.borderColor="rgba(59,130,246,0.12)";(e.currentTarget as HTMLDivElement).style.boxShadow="0 4px 20px rgba(0,0,0,0.3)";}}
                >
                  <img src={`https://www.google.com/s2/favicons?domain=${getDomain(bookmark.url)}&sz=32`}
                    alt="" style={{width:"24px", height:"24px", borderRadius:"6px", flexShrink:0}}
                    onError={e=>{(e.target as HTMLImageElement).style.display="none";}}/>
                  <div style={{flex:1, minWidth:0}}>
                    <a href={bookmark.url} target="_blank" rel="noopener noreferrer"
                      style={{fontWeight:"600", color:"#e2e8f0", fontSize:"14px", textDecoration:"none", display:"block",
                        overflow:"hidden", textOverflow:"ellipsis", whiteSpace:"nowrap"}}
                      onMouseOver={e=>(e.currentTarget.style.color="#60a5fa")}
                      onMouseOut={e=>(e.currentTarget.style.color="#e2e8f0")}>
                      {bookmark.title}
                    </a>
                    <div style={{display:"flex", alignItems:"center", gap:"8px", marginTop:"4px"}}>
                      <span style={{fontSize:"11px", color:"#3b82f6", background:"rgba(59,130,246,0.1)", padding:"2px 8px", borderRadius:"20px"}}>
                        {getDomain(bookmark.url)}
                      </span>
                      <span style={{fontSize:"11px", color:"#334155"}}>{formatDate(bookmark.created_at)}</span>
                    </div>
                  </div>
                  <div style={{display:"flex", gap:"6px", flexShrink:0}}>
                    <a href={bookmark.url} target="_blank" rel="noopener noreferrer"
                      style={{fontSize:"12px", color:"#475569", padding:"6px 12px", borderRadius:"8px",
                        background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.06)",
                        textDecoration:"none", transition:"all 0.2s"}}
                      onMouseOver={e=>{(e.currentTarget as HTMLAnchorElement).style.color="#60a5fa";(e.currentTarget as HTMLAnchorElement).style.borderColor="rgba(59,130,246,0.3)";}}
                      onMouseOut={e=>{(e.currentTarget as HTMLAnchorElement).style.color="#475569";(e.currentTarget as HTMLAnchorElement).style.borderColor="rgba(255,255,255,0.06)";}}>
                      Visit ↗
                    </a>
                    <button onClick={()=>handleDelete(bookmark.id)} disabled={deletingId===bookmark.id}
                      style={{fontSize:"12px", color:"#475569", padding:"6px 12px", borderRadius:"8px",
                        background:"rgba(255,255,255,0.04)", border:"1px solid rgba(255,255,255,0.06)",
                        cursor:"pointer", transition:"all 0.2s"}}
                      onMouseOver={e=>{(e.currentTarget as HTMLButtonElement).style.color="#f87171";(e.currentTarget as HTMLButtonElement).style.borderColor="rgba(239,68,68,0.3)";}}
                      onMouseOut={e=>{(e.currentTarget as HTMLButtonElement).style.color="#475569";(e.currentTarget as HTMLButtonElement).style.borderColor="rgba(255,255,255,0.06)";}}>
                      {deletingId===bookmark.id ? "..." : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </>
  );
}