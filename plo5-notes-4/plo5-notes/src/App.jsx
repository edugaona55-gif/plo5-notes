import { useState, useMemo } from "react";
import { ERRORS as BASE_ERRORS, TAG_COLORS } from "./errors.js";

// ─── Storage ───────────────────────────────────────────────────────────────
const LS_PLAYERS   = "plo5_players";
const LS_CUSTOM    = "plo5_custom_errors";

const loadPlayers     = () => { try { return JSON.parse(localStorage.getItem(LS_PLAYERS))  || []; } catch { return []; } };
const loadCustom      = () => { try { return JSON.parse(localStorage.getItem(LS_CUSTOM))   || []; } catch { return []; } };
const savePlayers     = (p) => localStorage.setItem(LS_PLAYERS, JSON.stringify(p));
const saveCustom      = (c) => localStorage.setItem(LS_CUSTOM,  JSON.stringify(c));

const STREETS  = ["Preflop","Flop","Turn","River","General"];
const POSITIONS= ["OOP","IP","Multiway","General"];
const CONTEXTS = ["HU","Multiway","General"];
const TAGS     = ["Sizing Tell","Frecuencia","Línea","Rango","Tendencia"];

// ─── Badge ─────────────────────────────────────────────────────────────────
function Badge({ children, color = "#444", bg = "#1a1a1a" }) {
  return (
    <span style={{
      fontSize: 10, padding: "2px 7px", borderRadius: 10,
      border: `1px solid ${color}44`, color, background: bg,
      fontFamily: "monospace", whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

// ─── ErrorCard ─────────────────────────────────────────────────────────────
function ErrorCard({ error, onToggle, selected, onDelete }) {
  const col = TAG_COLORS[error.tag]?.accent || "#888";
  const isCustom = !!error.custom;
  return (
    <div style={{
      background: selected ? col + "18" : "#111",
      border: `1px solid ${selected ? col : "#222"}`,
      borderLeft: `3px solid ${col}`,
      borderRadius: 8, padding: "10px 12px",
      display: "flex", gap: 10, alignItems: "flex-start",
    }}>
      {/* ID */}
      <button onClick={() => onToggle(error.id)} style={{
        minWidth: 34, height: 34, borderRadius: 6,
        background: col + "22", border: `1px solid ${col}44`,
        color: col, fontSize: 11, fontWeight: 900,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontFamily: "monospace", flexShrink: 0, cursor: "pointer",
      }}>
        {isCustom ? "C" : "#"}{error.id}
      </button>

      {/* Content */}
      <div style={{ flex: 1, cursor: "pointer" }} onClick={() => onToggle(error.id)}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4, marginBottom: 5 }}>
          <Badge>{error.street}</Badge>
          {error.pos !== "General" && <Badge>{error.pos}</Badge>}
          {error.ctx !== "General" && <Badge>{error.ctx}</Badge>}
          <Badge color={col}>{error.tag}</Badge>
          {isCustom && <Badge color="#fb8500">custom</Badge>}
          {selected && <Badge color={col} bg={col + "22"}>✓</Badge>}
        </div>
        <div style={{ fontSize: 12, lineHeight: 1.5, color: "#bbb" }}>{error.text}</div>
      </div>

      {/* Delete custom */}
      {isCustom && onDelete && (
        <button onClick={(e) => { e.stopPropagation(); onDelete(error.id); }} style={{
          background: "none", border: "none", color: "#333", cursor: "pointer",
          fontSize: 14, padding: "2px 4px", flexShrink: 0,
        }}>✕</button>
      )}
    </div>
  );
}

// ─── New Error Form ────────────────────────────────────────────────────────
function NewErrorForm({ onSave, onCancel }) {
  const [text,   setText]   = useState("");
  const [street, setStreet] = useState("Flop");
  const [pos,    setPos]    = useState("IP");
  const [ctx,    setCtx]    = useState("HU");
  const [tag,    setTag]    = useState("Sizing Tell");

  const Sel = ({ label, value, setter, opts }) => (
    <div style={{ marginBottom: 10 }}>
      <div style={{ fontSize: 10, color: "#555", marginBottom: 5, letterSpacing: 2 }}>{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
        {opts.map(o => (
          <button key={o} onClick={() => setter(o)} style={{
            padding: "4px 10px", borderRadius: 20, fontSize: 11, cursor: "pointer",
            border: value === o ? "1.5px solid #fb8500" : "1px solid #2a2a2a",
            background: value === o ? "#fb8500" : "#111",
            color: value === o ? "#fff" : "#666",
            fontFamily: "monospace",
          }}>{o}</button>
        ))}
      </div>
    </div>
  );

  const handleSave = () => {
    if (!text.trim()) return;
    onSave({ text: text.trim(), street, pos, ctx, tag });
  };

  return (
    <div style={{ background: "#111", border: "1px solid #fb850044", borderRadius: 10, padding: 16, marginBottom: 16 }}>
      <div style={{ fontSize: 11, color: "#fb8500", letterSpacing: 3, marginBottom: 12 }}>NUEVO ERROR</div>

      <textarea
        autoFocus
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Describe el error o sizing tell observado..."
        rows={3}
        style={{
          width: "100%", padding: "10px 12px", background: "#0a0a0a",
          border: "1px solid #2a2a2a", borderRadius: 8, color: "#eee",
          fontSize: 13, fontFamily: "monospace", outline: "none",
          resize: "none", marginBottom: 14,
        }}
      />

      <Sel label="CALLE"    value={street} setter={setStreet} opts={STREETS} />
      <Sel label="POSICIÓN" value={pos}    setter={setPos}    opts={POSITIONS} />
      <Sel label="CONTEXTO" value={ctx}    setter={setCtx}    opts={CONTEXTS} />
      <Sel label="TIPO"     value={tag}    setter={setTag}    opts={TAGS} />

      <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
        <button onClick={handleSave} style={{
          flex: 1, padding: "11px", background: "#fb8500", border: "none",
          borderRadius: 8, color: "#fff", fontFamily: "monospace",
          fontSize: 13, fontWeight: 700, cursor: "pointer",
        }}>Guardar error</button>
        <button onClick={onCancel} style={{
          padding: "11px 16px", background: "#1a1a1a", border: "1px solid #333",
          borderRadius: 8, color: "#666", fontFamily: "monospace", cursor: "pointer",
        }}>Cancelar</button>
      </div>
    </div>
  );
}

// ─── Error Library View ────────────────────────────────────────────────────
function ErrorLibrary({ onBack, customErrors, onAddCustom, onDeleteCustom }) {
  const [showForm, setShowForm] = useState(false);
  const [search,   setSearch]   = useState("");
  const [street,   setStreet]   = useState("Todas");
  const [pos,      setPos]      = useState("Todas");
  const [ctx,      setCtx]      = useState("Todos");
  const [tag,      setTag]      = useState("Todos");
  const [showOnly, setShowOnly] = useState("todos"); // "todos" | "base" | "custom"

  const allErrors = useMemo(() => [
    ...BASE_ERRORS,
    ...customErrors.map(e => ({ ...e, custom: true })),
  ], [customErrors]);

  const filtered = useMemo(() => {
    return allErrors.filter(e => {
      if (showOnly === "base"   &&  e.custom) return false;
      if (showOnly === "custom" && !e.custom) return false;
      if (street !== "Todas" && e.street !== street) return false;
      if (pos    !== "Todas" && e.pos    !== pos)    return false;
      if (ctx    !== "Todos" && e.ctx    !== ctx)    return false;
      if (tag    !== "Todos" && e.tag    !== tag)    return false;
      if (search) {
        const q = search.toLowerCase();
        return e.text.toLowerCase().includes(q) || String(e.id).includes(q);
      }
      return true;
    });
  }, [allErrors, showOnly, street, pos, ctx, tag, search]);

  const Pill = ({ value, current, setter }) => (
    <button onClick={() => setter(value)} style={{
      padding: "4px 10px", borderRadius: 20, fontSize: 11, cursor: "pointer",
      border: current === value ? "1.5px solid #e94560" : "1px solid #2a2a2a",
      background: current === value ? "#e94560" : "#111",
      color: current === value ? "#fff" : "#666",
      fontFamily: "monospace",
    }}>{value}</button>
  );

  const handleSave = (data) => {
    onAddCustom(data);
    setShowForm(false);
    setShowOnly("custom");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#ddd", fontFamily: "monospace" }}>
      <div style={{ background: "#111", borderBottom: "1px solid #1e1e1e", padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#e94560", fontSize: 18, cursor: "pointer", padding: 0 }}>←</button>
        <div>
          <div style={{ fontSize: 15, fontWeight: 900, color: "#fff" }}>Biblioteca de errores</div>
          <div style={{ fontSize: 10, color: "#555" }}>{BASE_ERRORS.length} base · {customErrors.length} custom</div>
        </div>
      </div>

      <div style={{ padding: 16 }}>
        {showForm
          ? <NewErrorForm onSave={handleSave} onCancel={() => setShowForm(false)} />
          : (
            <button onClick={() => setShowForm(true)} style={{
              width: "100%", padding: "12px", background: "#111",
              border: "1.5px dashed #fb850066", borderRadius: 8, color: "#fb8500",
              fontSize: 12, fontFamily: "monospace", cursor: "pointer", marginBottom: 14,
            }}>+ Nuevo error personalizado</button>
          )
        }

        {!showForm && (
          <>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por texto o #..."
              style={{
                width: "100%", padding: "9px 12px", background: "#111",
                border: "1px solid #2a2a2a", borderRadius: 8, color: "#eee",
                fontSize: 12, fontFamily: "monospace", outline: "none", marginBottom: 12,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["todos","base","custom"].map(v => (
                  <button key={v} onClick={() => setShowOnly(v)} style={{
                    padding: "4px 10px", borderRadius: 20, fontSize: 11, cursor: "pointer",
                    border: showOnly === v ? "1.5px solid #fb8500" : "1px solid #2a2a2a",
                    background: showOnly === v ? "#fb8500" : "#111",
                    color: showOnly === v ? "#fff" : "#666",
                    fontFamily: "monospace",
                  }}>{v}</button>
                ))}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["Todas","Preflop","Flop","Turn","River","General"].map(v => <Pill key={v} value={v} current={street} setter={setStreet} />)}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["Todas","OOP","IP","Multiway","General"].map(v => <Pill key={v} value={v} current={pos} setter={setPos} />)}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["Todos","HU","Multiway","General"].map(v => <Pill key={v} value={v} current={ctx} setter={setCtx} />)}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["Todos","Sizing Tell","Frecuencia","Línea","Rango","Tendencia"].map(v => <Pill key={v} value={v} current={tag} setter={setTag} />)}
              </div>
            </div>
            <div style={{ fontSize: 10, color: "#444", marginBottom: 10 }}>{filtered.length} errores</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {filtered.map(e => (
                <ErrorCard
                  key={e.id} error={e}
                  onToggle={() => {}}
                  selected={false}
                  onDelete={e.custom ? onDeleteCustom : null}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ─── Player Profile View ────────────────────────────────────────────────────
function PlayerView({ player, onBack, onUpdate, customErrors }) {
  const [tab,    setTab]    = useState("assigned");
  const [search, setSearch] = useState("");
  const [street, setStreet] = useState("Todas");
  const [pos,    setPos]    = useState("Todas");
  const [ctx,    setCtx]    = useState("Todos");
  const [tag,    setTag]    = useState("Todos");

  const allErrors = useMemo(() => [
    ...BASE_ERRORS,
    ...customErrors.map(e => ({ ...e, custom: true })),
  ], [customErrors]);

  const assignedErrors = allErrors.filter(e => player.errors.includes(e.id));

  const filtered = useMemo(() => {
    return allErrors.filter(e => {
      if (street !== "Todas" && e.street !== street) return false;
      if (pos    !== "Todas" && e.pos    !== pos)    return false;
      if (ctx    !== "Todos" && e.ctx    !== ctx)    return false;
      if (tag    !== "Todos" && e.tag    !== tag)    return false;
      if (search) {
        const q = search.toLowerCase();
        return e.text.toLowerCase().includes(q) || String(e.id).includes(q);
      }
      return true;
    });
  }, [allErrors, street, pos, ctx, tag, search]);

  const toggleError = (id) => {
    const updated = player.errors.includes(id)
      ? player.errors.filter(x => x !== id)
      : [...player.errors, id].sort((a, b) => a - b);
    onUpdate({ ...player, errors: updated });
  };

  const Pill = ({ value, current, setter }) => (
    <button onClick={() => setter(value)} style={{
      padding: "4px 10px", borderRadius: 20, fontSize: 11, cursor: "pointer",
      border: current === value ? "1.5px solid #e94560" : "1px solid #2a2a2a",
      background: current === value ? "#e94560" : "#111",
      color: current === value ? "#fff" : "#666",
      fontFamily: "monospace",
    }}>{value}</button>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#ddd", fontFamily: "monospace" }}>
      <div style={{ background: "#111", borderBottom: "1px solid #1e1e1e", padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, position: "sticky", top: 0, zIndex: 10 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", color: "#e94560", fontSize: 18, cursor: "pointer", padding: 0 }}>←</button>
        <div>
          <div style={{ fontSize: 15, fontWeight: 900, color: "#fff" }}>{player.name}</div>
          <div style={{ fontSize: 10, color: "#555" }}>{player.errors.length} leak{player.errors.length !== 1 ? "s" : ""} asignado{player.errors.length !== 1 ? "s" : ""}</div>
        </div>
      </div>

      <div style={{ display: "flex", borderBottom: "1px solid #1e1e1e" }}>
        {["assigned","add"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            flex: 1, padding: "11px 0", background: "none", border: "none",
            borderBottom: tab === t ? "2px solid #e94560" : "2px solid transparent",
            color: tab === t ? "#fff" : "#555", fontSize: 12, cursor: "pointer",
            fontFamily: "monospace", fontWeight: tab === t ? 700 : 400,
          }}>
            {t === "assigned" ? `Asignados (${player.errors.length})` : "Añadir errores"}
          </button>
        ))}
      </div>

      <div style={{ padding: 16 }}>
        {tab === "assigned" && (
          assignedErrors.length === 0
            ? <div style={{ textAlign: "center", color: "#333", padding: 48, fontSize: 13 }}>
                Sin errores asignados.<br/>
                <span style={{ color: "#555" }}>Ve a "Añadir errores".</span>
              </div>
            : <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {assignedErrors.map(e => (
                  <ErrorCard key={e.id} error={e} selected={true} onToggle={toggleError} />
                ))}
              </div>
        )}

        {tab === "add" && (
          <div>
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Buscar por texto o #..."
              style={{
                width: "100%", padding: "9px 12px", background: "#111",
                border: "1px solid #2a2a2a", borderRadius: 8, color: "#eee",
                fontSize: 12, fontFamily: "monospace", outline: "none", marginBottom: 12,
              }}
            />
            <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["Todas","Preflop","Flop","Turn","River","General"].map(v => <Pill key={v} value={v} current={street} setter={setStreet} />)}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["Todas","OOP","IP","Multiway","General"].map(v => <Pill key={v} value={v} current={pos} setter={setPos} />)}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["Todos","HU","Multiway","General"].map(v => <Pill key={v} value={v} current={ctx} setter={setCtx} />)}
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {["Todos","Sizing Tell","Frecuencia","Línea","Rango","Tendencia"].map(v => <Pill key={v} value={v} current={tag} setter={setTag} />)}
              </div>
            </div>
            <div style={{ fontSize: 10, color: "#444", marginBottom: 10 }}>
              {filtered.length} errores · toca para asignar/quitar
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {filtered.map(e => (
                <ErrorCard key={e.id} error={e} selected={player.errors.includes(e.id)} onToggle={toggleError} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Players List ───────────────────────────────────────────────────────────
function PlayersList({ players, customErrors, onSelect, onAdd, onDelete, onLibrary }) {
  const [newName, setNewName] = useState("");
  const [adding,  setAdding]  = useState(false);

  const handleAdd = () => {
    const name = newName.trim();
    if (!name) return;
    onAdd(name);
    setNewName("");
    setAdding(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#ddd", fontFamily: "monospace" }}>
      <div style={{ padding: "20px 16px 12px", borderBottom: "1px solid #1a1a1a", display: "flex", alignItems: "flex-end", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 10, letterSpacing: 5, color: "#e94560", marginBottom: 2 }}>PLO5</div>
          <h1 style={{ fontSize: 20, fontWeight: 900, color: "#fff", letterSpacing: 1 }}>PLAYER NOTES</h1>
          <div style={{ fontSize: 10, color: "#444", marginTop: 2 }}>
            {BASE_ERRORS.length} base · {customErrors.length} custom
          </div>
        </div>
        <button onClick={onLibrary} style={{
          padding: "8px 12px", background: "#111", border: "1px solid #2a2a2a",
          borderRadius: 8, color: "#888", fontSize: 11, fontFamily: "monospace",
          cursor: "pointer",
        }}>Errores ›</button>
      </div>

      <div style={{ padding: 16 }}>
        {adding ? (
          <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
            <input
              autoFocus value={newName}
              onChange={e => setNewName(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") handleAdd(); if (e.key === "Escape") setAdding(false); }}
              placeholder="Nombre o alias..."
              style={{
                flex: 1, padding: "10px 12px", background: "#111",
                border: "1.5px solid #e94560", borderRadius: 8, color: "#fff",
                fontSize: 13, fontFamily: "monospace", outline: "none",
              }}
            />
            <button onClick={handleAdd} style={{
              padding: "10px 16px", background: "#e94560", border: "none",
              borderRadius: 8, color: "#fff", fontFamily: "monospace", fontSize: 13, fontWeight: 700, cursor: "pointer",
            }}>OK</button>
            <button onClick={() => setAdding(false)} style={{
              padding: "10px 12px", background: "#1a1a1a", border: "1px solid #333",
              borderRadius: 8, color: "#888", fontFamily: "monospace", cursor: "pointer",
            }}>✕</button>
          </div>
        ) : (
          <button onClick={() => setAdding(true)} style={{
            width: "100%", padding: "12px", background: "#111",
            border: "1.5px dashed #2a2a2a", borderRadius: 8, color: "#555",
            fontSize: 13, fontFamily: "monospace", cursor: "pointer", marginBottom: 16,
          }}>+ Nuevo jugador</button>
        )}

        {players.length === 0
          ? <div style={{ textAlign: "center", color: "#2a2a2a", padding: 48, fontSize: 13 }}>
              Ningún jugador aún.
            </div>
          : <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {players.map(p => (
                <div key={p.id} style={{
                  display: "flex", background: "#111",
                  border: "1px solid #1e1e1e", borderRadius: 8, overflow: "hidden",
                }}>
                  <button onClick={() => onSelect(p)} style={{
                    flex: 1, padding: "14px 16px", background: "none", border: "none",
                    color: "#ddd", textAlign: "left", cursor: "pointer",
                    fontFamily: "monospace", display: "flex", alignItems: "center", justifyContent: "space-between",
                  }}>
                    <span style={{ fontSize: 14, fontWeight: 700 }}>{p.name}</span>
                    <span style={{ fontSize: 11, color: p.errors.length > 0 ? "#e94560" : "#444" }}>
                      {p.errors.length > 0 ? `${p.errors.length} leaks →` : "sin notas →"}
                    </span>
                  </button>
                  <button onClick={() => onDelete(p.id)} style={{
                    padding: "14px 14px", background: "none", border: "none",
                    borderLeft: "1px solid #1e1e1e", color: "#333", cursor: "pointer", fontSize: 14,
                  }}>✕</button>
                </div>
              ))}
            </div>
        }
      </div>
    </div>
  );
}

// ─── Root ───────────────────────────────────────────────────────────────────
export default function App() {
  const [players,      setPlayers]      = useState(loadPlayers);
  const [customErrors, setCustomErrors] = useState(loadCustom);
  const [selected,     setSelected]     = useState(null); // player
  const [view,         setView]         = useState("list"); // "list" | "player" | "library"

  const persistPlayers = (p) => { setPlayers(p); savePlayers(p); };
  const persistCustom  = (c) => { setCustomErrors(c); saveCustom(c); };

  const addPlayer    = (name) => persistPlayers([...players, { id: Date.now(), name, errors: [] }]);
  const deletePlayer = (id)   => {
    if (!confirm("¿Eliminar este jugador?")) return;
    persistPlayers(players.filter(p => p.id !== id));
    if (selected?.id === id) setView("list");
  };
  const updatePlayer = (updated) => {
    persistPlayers(players.map(p => p.id === updated.id ? updated : p));
    setSelected(updated);
  };

  const addCustomError = (data) => {
    // custom IDs start at C1000 to avoid collision with base errors
    const nextId = customErrors.length > 0
      ? Math.max(...customErrors.map(e => e.id)) + 1
      : 1000;
    persistCustom([...customErrors, { ...data, id: nextId, custom: true }]);
  };
  const deleteCustomError = (id) => {
    if (!confirm("¿Eliminar este error personalizado?")) return;
    persistCustom(customErrors.filter(e => e.id !== id));
    // also remove from any player that had it
    const updated = players.map(p => ({ ...p, errors: p.errors.filter(x => x !== id) }));
    persistPlayers(updated);
  };

  if (view === "library") {
    return (
      <ErrorLibrary
        onBack={() => setView("list")}
        customErrors={customErrors}
        onAddCustom={addCustomError}
        onDeleteCustom={deleteCustomError}
      />
    );
  }

  if (view === "player" && selected) {
    const fresh = players.find(p => p.id === selected.id) || selected;
    return (
      <PlayerView
        player={fresh}
        onBack={() => setView("list")}
        onUpdate={updatePlayer}
        customErrors={customErrors}
      />
    );
  }

  return (
    <PlayersList
      players={players}
      customErrors={customErrors}
      onSelect={(p) => { setSelected(p); setView("player"); }}
      onAdd={addPlayer}
      onDelete={deletePlayer}
      onLibrary={() => setView("library")}
    />
  );
}
