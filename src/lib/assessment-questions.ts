import { supabase } from "@/integrations/supabase/client";

export type QuestionType = "opcion_multiple" | "verdadero_falso" | "respuesta_corta" | "desarrollo";

export type StaffQuestion = {
  id: string;
  assessment_id: string;
  enunciado: string;
  tipo: QuestionType;
  opciones: string[] | null;
  respuesta_correcta: string | null;
  puntaje: number;
  orden: number;
};

export type QuestionForm = {
  enunciado: string;
  tipo: QuestionType;
  opciones: string[];
  /** Posición de la opción correcta (solo opción múltiple). */
  correcta: number | null;
  /** Respuesta de verdadero/falso o de referencia (respuesta corta). */
  respuesta: string;
  puntaje: number;
};

export const emptyQuestionForm = (): QuestionForm => ({
  enunciado: "",
  tipo: "opcion_multiple",
  opciones: ["", "", "", ""],
  correcta: null,
  respuesta: "",
  puntaje: 1,
});

const norm = (s: string) => s.trim().toLowerCase();

export function questionToForm(q: StaffQuestion): QuestionForm {
  const esMultiple = q.tipo === "opcion_multiple";
  const opciones = esMultiple && q.opciones?.length ? [...q.opciones] : ["", "", "", ""];
  const clave = q.respuesta_correcta ?? "";
  const idx = esMultiple && clave ? opciones.findIndex((o) => norm(o) === norm(clave)) : -1;
  return {
    enunciado: q.enunciado,
    tipo: q.tipo,
    opciones,
    correcta: idx >= 0 ? idx : null,
    respuesta: esMultiple ? "" : q.tipo === "verdadero_falso" ? norm(clave) : clave,
    puntaje: q.puntaje,
  };
}

/** Valida el formulario y devuelve las columnas a guardar, o un mensaje de error. */
export function formToRow(f: QuestionForm) {
  if (!f.enunciado.trim()) return { error: "Escribe el enunciado" } as const;
  // puntaje es INTEGER en la base de datos
  if (!Number.isInteger(f.puntaje) || f.puntaje < 1) {
    return { error: "El puntaje debe ser un número entero mayor que cero" } as const;
  }

  let opciones: string[] | null = null;
  let respuesta_correcta = "";

  if (f.tipo === "opcion_multiple") {
    const llenas = f.opciones.map((o) => o.trim()).filter(Boolean);
    if (llenas.length < 2) return { error: "Escribe al menos dos opciones" } as const;
    if (new Set(llenas.map(norm)).size !== llenas.length) {
      return { error: "Hay opciones repetidas" } as const;
    }
    const elegida = f.correcta === null ? "" : (f.opciones[f.correcta] ?? "").trim();
    if (!elegida) return { error: "Marca cuál es la opción correcta" } as const;
    opciones = llenas;
    respuesta_correcta = elegida;
  } else if (f.tipo === "verdadero_falso") {
    if (f.respuesta !== "verdadero" && f.respuesta !== "falso") {
      return { error: "Selecciona la respuesta correcta" } as const;
    }
    respuesta_correcta = f.respuesta;
  } else if (f.tipo === "respuesta_corta") {
    respuesta_correcta = f.respuesta.trim();
  }

  return {
    row: {
      enunciado: f.enunciado.trim(),
      tipo: f.tipo,
      opciones,
      respuesta_correcta,
      puntaje: f.puntaje,
    },
  } as const;
}

/** Preguntas con su clave: solo para docentes del programa y administradores. */
export async function fetchStaffQuestions(assessmentId: string): Promise<StaffQuestion[]> {
  const { data, error } = await supabase.rpc("get_assessment_questions_for_staff", {
    _assessment_id: assessmentId,
  });
  if (error) throw error;
  return (data ?? []).map((q) => ({
    ...q,
    tipo: q.tipo as QuestionType,
    opciones: Array.isArray(q.opciones) ? (q.opciones as string[]) : null,
  }));
}
