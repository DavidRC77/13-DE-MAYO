"use client";

import React, { useEffect, useState } from "react";

type PetType = { id: string; nombre: string };

// ─── Calendar ────────────────────────────────────────────────────────────────
function Calendar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [view, setView] = useState(() =>
    value ? new Date(value + "T00:00:00") : new Date()
  );

  const year = view.getFullYear();
  const month = view.getMonth();
  const MONTHS = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
  const DAYS = ["D","L","M","M","J","V","S"];

  const firstDay = new Date(year, month, 1).getDay();
  const total = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(firstDay).fill(null);
  for (let d = 1; d <= total; d++) cells.push(d);

  const sel = value ? new Date(value + "T00:00:00") : null;
  const isSelected = (d: number) =>
    sel && sel.getFullYear() === year && sel.getMonth() === month && sel.getDate() === d;

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <button
          type="button"
          onClick={() => setView(new Date(year, month - 1, 1))}
          className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-200 text-gray-500 text-sm"
        >
          ‹
        </button>
        <span className="text-xs font-semibold text-gray-700">
          {MONTHS[month]} {year}
        </span>
        <button
          type="button"
          onClick={() => setView(new Date(year, month + 1, 1))}
          className="w-6 h-6 flex items-center justify-center rounded-full hover:bg-gray-200 text-gray-500 text-sm"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 text-center mb-1">
        {DAYS.map((d, i) => (
          <span key={i} className="text-[10px] text-gray-400 font-medium">
            {d}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-y-0.5">
        {cells.map((day, i) => (
          <div key={i} className="flex items-center justify-center">
            {day ? (
              <button
                type="button"
                onClick={() => {
                  const d = new Date(year, month, day);
                  onChange(d.toISOString().split("T")[0]);
                }}
                className={`w-7 h-7 rounded-full text-xs flex items-center justify-center transition-colors
                  ${isSelected(day)
                    ? "bg-[#1B2B5E] text-white font-semibold"
                    : "text-gray-700 hover:bg-blue-50"
                  }`}
              >
                {day}
              </button>
            ) : (
              <span />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Pet Summary Card ─────────────────────────────────────────────────────────
function PetCard({ pet, schedule }: { pet: any; schedule?: any }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-3 flex flex-col gap-2.5">
      <div className="flex items-center gap-2">
        <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-xl shrink-0">
          🐾
        </div>
        <div className="min-w-0">
          <p className="text-xs font-semibold text-gray-800 truncate">
            {pet.nombre || "Tu Mascota"}
          </p>
          <div className="flex flex-wrap gap-1 mt-0.5">
            {pet.raza && (
              <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full">
                {pet.raza}
              </span>
            )}
            {pet.edad ? (
              <span className="text-[10px] bg-green-100 text-green-700 px-1.5 py-0.5 rounded-full">
                {pet.edad}y o
              </span>
            ) : null}
          </div>
        </div>
      </div>

      {pet.descripcion_problema && (
        <p className="text-[10px] text-gray-500 leading-relaxed">
          {pet.descripcion_problema}
        </p>
      )}

      {schedule?.fecha && (
        <div className="text-[10px] text-gray-500 space-y-1 border-t border-gray-100 pt-2">
          <div className="flex items-start gap-1.5">
            <span className="mt-px">📅</span>
            <span>
              {new Date(schedule.fecha + "T00:00:00").toLocaleDateString("es-ES", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
              {schedule.hora ? `, ${schedule.hora}` : ""}
            </span>
          </div>
          {schedule.clinic && (
            <div className="flex items-start gap-1.5">
              <span className="mt-px">📍</span>
              <span>{schedule.clinic}</span>
            </div>
          )}
          {schedule.vet && (
            <div className="flex items-start gap-1.5">
              <span className="mt-px">👤</span>
              <span>{schedule.vet}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── Input / Select helpers ───────────────────────────────────────────────────
const inputCls =
  "w-full px-3 py-2 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400 placeholder:text-gray-400";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs text-gray-500 mb-1">{label}</label>
      {children}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Page() {
  const [step, setStep] = useState(1);
  const [types, setTypes] = useState<PetType[]>([]);
  const [newTypeName, setNewTypeName] = useState("");

  const [pet, setPet] = useState<any>({
    nombre: "", raza: "", color: "", edad: "", tipo_id: "",
    descripcion_problema: "", periodo_enfermedad: "",
  });
  const [owner, setOwner] = useState<any>({
    nombre_dueño: "", apellido_dueño: "", telefono: "", email: "", direccion: "",
  });
  const [schedule, setSchedule] = useState({
    fecha: "", hora: "", clinic: "", vet: "",
  });
  const [payment, setPayment] = useState({
    card_name: "", card_number: "", exp: "", cvc: "",
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => { fetchTypes(); }, []);

  async function fetchTypes() {
    try {
      const res = await fetch("/api/pet_types");
      const data = await res.json();
      setTypes(data || []);
    } catch (err) { console.error(err); }
  }

  async function handleCreateType() {
    if (!newTypeName.trim()) return;
    try {
      const res = await fetch("/api/pet_types", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre: newTypeName }),
      });
      if (res.ok) { setNewTypeName(""); await fetchTypes(); }
    } catch (err) { console.error(err); }
  }

  async function handleSubmitBooking(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);
    try {
      const payload = {
        pet: { ...pet, tipo_id: pet.tipo_id || null },
        owner,
        schedule: { fecha: schedule.fecha, hora: schedule.hora },
        payment: { card_number: payment.card_number, exp: payment.exp, cvc: payment.cvc },
      };
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
        setSubmitted(true);
      } else {
        setMessage(data.error || "Unknown error");
      }
    } catch (err: any) {
      setMessage(err.message || String(err));
    } finally {
      setLoading(false);
    }
  }

  function resetForm() {
    setStep(1);
    setSubmitted(false);
    setMessage(null);
    setPet({ nombre: "", raza: "", color: "", edad: "", tipo_id: "", descripcion_problema: "", periodo_enfermedad: "" });
    setOwner({ nombre_dueño: "", apellido_dueño: "", telefono: "", email: "", direccion: "" });
    setSchedule({ fecha: "", hora: "", clinic: "", vet: "" });
    setPayment({ card_name: "", card_number: "", exp: "", cvc: "" });
  }

  const STEPS = [
    { num: 1, label: "Datos Personales" },
    { num: 2, label: "Selecciona Fecha y Hora" },
    { num: 3, label: "Método de Pago" },
  ];

  // ── Success screen ──────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-8 text-center relative">
          <button
            onClick={resetForm}
            className="absolute top-4 right-4 text-gray-300 hover:text-gray-500 text-lg leading-none"
          >
            ✕
          </button>

          {/* Illustration */}
          <div className="flex items-center justify-center gap-2 mb-5">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center text-3xl shadow-sm">
              🏆
            </div>
            <div className="flex flex-col gap-1">
              <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center text-xl shadow-sm">
                🐾
              </div>
              <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-xl shadow-sm">
                ✅
              </div>
            </div>
          </div>

          <h2 className="text-lg font-bold text-gray-800 mb-2">Reserva Confirmada</h2>
          <p className="text-xs text-gray-500 leading-relaxed">
            ¡Gracias por cuidar a tu mascota y confiar en nuestros servicios! Aquí está la información de tu reserva.
            Puedes mostrar tu ID de reserva en la recepción.
          </p>

          {message && (
            <p className="text-xs text-gray-400 mt-3 bg-gray-50 rounded-lg p-2">{message}</p>
          )}

          <button
            onClick={resetForm}
            className="mt-6 w-full bg-[#1B2B5E] hover:bg-[#162449] text-white font-semibold py-2.5 rounded-xl text-sm transition-colors"
          >
            Agendar Otra Visita
          </button>
        </div>
      </div>
    );
  }

  // ── Booking form ────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">

        {/* ── Header ── */}
        <div className="bg-[#1B2B5E] px-6 py-4">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-white font-semibold text-sm tracking-wide">
              Formulario de Reserva de Visita
            </h1>
            <button
              type="button"
              onClick={resetForm}
              className="text-white/40 hover:text-white text-base leading-none transition-colors"
            >
              ✕
            </button>
          </div>

          {/* Step indicator */}
          <div className="flex items-center">
            {STEPS.map((s, i) => (
              <React.Fragment key={s.num}>
                <div className="flex items-center gap-2 shrink-0">
                  <div
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 transition-colors
                      ${step > s.num
                        ? "bg-blue-400 text-white"
                        : step === s.num
                          ? "bg-white text-[#1B2B5E]"
                          : "bg-white/20 text-white/50"
                      }`}
                  >
                    {step > s.num ? "✓" : s.num}
                  </div>
                  <span
                    className={`text-[11px] whitespace-nowrap transition-colors
                      ${step === s.num ? "text-white font-medium" : "text-white/40"}`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-px mx-3 transition-colors
                      ${step > s.num ? "bg-blue-400" : "bg-white/20"}`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* ── Form body ── */}
        <form onSubmit={handleSubmitBooking} className="p-6">

          {/* ─── Step 1: Details ─── */}
          {step === 1 && (
            <div className="space-y-5">
              <section>
                <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                  Información Personal
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Nombre">
                    <input
                      value={owner.nombre_dueño}
                      onChange={e => setOwner({ ...owner, nombre_dueño: e.target.value })}
                      placeholder="Nombre"
                      className={inputCls}
                      required
                    />
                  </Field>
                  <Field label="Apellido">
                    <input
                      value={owner.apellido_dueño}
                      onChange={e => setOwner({ ...owner, apellido_dueño: e.target.value })}
                      placeholder="Apellido"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Teléfono">
                    <input
                      value={owner.telefono}
                      onChange={e => setOwner({ ...owner, telefono: e.target.value })}
                      placeholder="Número de teléfono"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Correo Electrónico">
                    <input
                      type="email"
                      value={owner.email}
                      onChange={e => setOwner({ ...owner, email: e.target.value })}
                      placeholder="Correo electrónico"
                      className={inputCls}
                    />
                  </Field>
                  <div className="col-span-2">
                    <Field label="Dirección">
                      <input
                        value={owner.direccion}
                        onChange={e => setOwner({ ...owner, direccion: e.target.value })}
                        placeholder="Dirección completa"
                        className={inputCls}
                      />
                    </Field>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-3">
                  Información de la Mascota
                </h2>
                <div className="grid grid-cols-2 gap-3">
                  <Field label="Nombre de la Mascota">
                    <input
                      value={pet.nombre}
                      onChange={e => setPet({ ...pet, nombre: e.target.value })}
                      placeholder="Nombre de la mascota"
                      className={inputCls}
                      required
                    />
                  </Field>
                  <Field label="Tipo">
                    <select
                      value={pet.tipo_id}
                      onChange={e => setPet({ ...pet, tipo_id: e.target.value })}
                      className={inputCls}
                      required
                    >
                      <option value="">Selecciona tipo</option>
                      {types.map(t => (
                        <option key={t.id} value={t.id}>{t.nombre}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Raza">
                    <input
                      value={pet.raza}
                      onChange={e => setPet({ ...pet, raza: e.target.value })}
                      placeholder="Raza"
                      className={inputCls}
                    />
                  </Field>
                  <Field label="Edad">
                    <input
                      type="number"
                      value={pet.edad}
                      onChange={e => setPet({ ...pet, edad: Number(e.target.value) })}
                      placeholder="Edad (años)"
                      className={inputCls}
                      min={0}
                    />
                  </Field>
                  <Field label="Período de Enfermedad">
                    <select
                      value={pet.periodo_enfermedad}
                      onChange={e => setPet({ ...pet, periodo_enfermedad: e.target.value })}
                      className={inputCls}
                    >
                      <option value="">Selecciona período</option>
                      <option>1 día</option>
                      <option>2 días</option>
                      <option>3 días</option>
                      <option>1 semana</option>
                      <option>2 semanas</option>
                      <option>1 mes</option>
                    </select>
                  </Field>
                  <Field label="Problema">
                    <input
                      value={pet.descripcion_problema || ""}
                      onChange={e => setPet({ ...pet, descripcion_problema: e.target.value })}
                      placeholder="Describe el problema"
                      className={inputCls}
                    />
                  </Field>
                </div>

                {/* Add new type */}
                <div className="flex gap-2 mt-3">
                  <input
                    value={newTypeName}
                    onChange={e => setNewTypeName(e.target.value)}
                    placeholder="Añadir nuevo tipo de mascota…"
                    className="flex-1 px-3 py-1.5 text-xs border border-dashed border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-100 bg-gray-50 placeholder:text-gray-400"
                    onKeyDown={e => e.key === "Enter" && (e.preventDefault(), handleCreateType())}
                  />
                  <button
                    type="button"
                    onClick={handleCreateType}
                    className="px-3 py-1.5 text-xs bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg transition-colors"
                  >
                    + Añadir
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* ─── Step 2: Schedule ─── */}
          {step === 2 && (
            <div>
              <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-4">
                Agendar Fecha y Hora
              </h2>

              <div className="flex gap-4">
                <div className="flex-1 bg-gray-50 rounded-xl p-4 border border-gray-100">
                  <Calendar
                    value={schedule.fecha}
                    onChange={v => setSchedule({ ...schedule, fecha: v })}
                  />
                </div>
                <div className="w-44 shrink-0">
                  <PetCard pet={pet} />
                </div>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3">
                <Field label="Hora">
                  <input
                    type="time"
                    value={schedule.hora}
                    onChange={e => setSchedule({ ...schedule, hora: e.target.value })}
                    className={inputCls}
                    required
                  />
                </Field>
                <Field label="Clínica">
                  <select
                    value={schedule.clinic}
                    onChange={e => setSchedule({ ...schedule, clinic: e.target.value })}
                    className={inputCls}
                  >
                    <option value="">Selecciona clínica</option>
                    <option>Pawcare Bintaro</option>
                    <option>Pawcare Downtown</option>
                    <option>Pawcare Uptown</option>
                  </select>
                </Field>
                <Field label="Consulta con">
                  <select
                    value={schedule.vet}
                    onChange={e => setSchedule({ ...schedule, vet: e.target.value })}
                    className={inputCls}
                  >
                    <option value="">Selecciona veterinario</option>
                    <option>Jasmine Miller</option>
                    <option>Anna Nurhalmah</option>
                    <option>Dr. James Wilson</option>
                  </select>
                </Field>
              </div>
            </div>
          )}

          {/* ─── Step 3: Payment ─── */}
          {step === 3 && (
            <div>
              <h2 className="text-xs font-semibold text-gray-600 uppercase tracking-wide mb-4">
                Método de Pago
              </h2>

              <div className="flex gap-4">
                <div className="flex-1 space-y-3">
                  <Field label="Selecciona Método de Pago">
                    <select className={inputCls}>
                      <option>Tarjeta de Crédito</option>
                      <option>Tarjeta de Débito</option>
                    </select>
                  </Field>
                  <Field label="Nombre en la Tarjeta">
                    <input
                      value={payment.card_name}
                      onChange={e => setPayment({ ...payment, card_name: e.target.value })}
                      placeholder="Nombre en la tarjeta"
                      className={inputCls}
                      required
                    />
                  </Field>
                  <Field label="Número de Tarjeta">
                    <input
                      value={payment.card_number}
                      onChange={e => setPayment({ ...payment, card_number: e.target.value })}
                      placeholder="0000 0000 0000 0000"
                      className={inputCls}
                      required
                    />
                  </Field>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Vencimiento">
                      <input
                        value={payment.exp}
                        onChange={e => setPayment({ ...payment, exp: e.target.value })}
                        placeholder="MM/AÑO"
                        className={inputCls}
                        required
                      />
                    </Field>
                    <Field label="CVV">
                      <input
                        value={payment.cvc}
                        onChange={e => setPayment({ ...payment, cvc: e.target.value })}
                        placeholder="000"
                        className={inputCls}
                        required
                      />
                    </Field>
                  </div>
                </div>

                <div className="w-44 shrink-0">
                  <PetCard pet={pet} schedule={schedule} />
                </div>
              </div>
            </div>
          )}

          {/* ── Navigation ── */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(s => s - 1)}
                className="text-sm text-gray-400 hover:text-gray-600 flex items-center gap-1 transition-colors"
              >
                ← Atrás
              </button>
            ) : (
              <div />
            )}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(s => s + 1)}
                className="px-7 py-2.5 bg-[#1B2B5E] hover:bg-[#162449] text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
              >
                Siguiente
              </button>
            ) : (
              <button
                type="submit"
                disabled={loading}
                className="px-7 py-2.5 bg-[#1B2B5E] hover:bg-[#162449] text-white text-sm font-medium rounded-lg transition-colors shadow-sm disabled:opacity-50"
              >
                {loading ? "Procesando…" : "Finalizar y Pagar"}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
