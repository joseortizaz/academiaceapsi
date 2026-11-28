import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { DeleteButton } from "@/components/admin/AdminUI";
import { AiQuizGenerator } from "@/components/ai/AiQuizGenerator";
import { Pencil, Plus, X } from "lucide-react";
import {
  emptyQuestionForm, fetchStaffQuestions, formToRow, questionToForm,
  type QuestionForm, type QuestionType, type StaffQuestion,
} from "@/lib/assessment-questions";

const tipoPregunta: Record<QuestionType, string> = {
  opcion_multiple: "Opción múltiple",
  verdadero_falso: "Verdadero / Falso",
  respuesta_corta: "Respuesta corta",
  desarrollo: "Desarrollo",
};

export function QuestionsDialog({
  assessment, onClose,
}: { assessment: { id?: string; titulo: string }; onClose: () => void }) {
  const qc = useQueryClient();
  const assessmentId = assessment.id!;
  const qkey = ["staff-questions", assessmentId];
  const [draft, setDraft] = useState<QuestionForm>(emptyQuestionForm);
  const [edit, setEdit] = useState<{ id: string; form: QuestionForm } | null>(null);
  const [saving, setSaving] = useState(false);

  const questionsQ = useQuery({
    queryKey: qkey,
    queryFn: () => fetchStaffQuestions(assessmentId),
  });
  const questions = questionsQ.data ?? [];
  const nextOrden = questions.reduce((max, q) => Math.max(max, q.orden), 0) + 1;

  const submissionsQ = useQuery({
    queryKey: ["staff-questions-submissions", assessmentId],
    queryFn: async () => {
      const { count, error } = await supabase
        .from("assessment_submissions")
        .select("id", { count: "exact", head: true })
        .eq("assessment_id", assessmentId);
      if (error) throw error;
      return count ?? 0;
    },
  });
  const entregas = submissionsQ.data ?? 0;

  const refresh = () => {
    qc.invalidateQueries({ queryKey: qkey });
    qc.invalidateQueries({ queryKey: ["calif-questions", assessmentId] });
    qc.invalidateQueries({ queryKey: ["assessment-questions", assessmentId] });
  };

  const addQuestion = async () => {
    const res = formToRow(draft);
    if ("error" in res) { toast.error(res.error); return; }
    setSaving(true);
    const { error } = await supabase
      .from("assessment_questions")
      .insert({ ...res.row, assessment_id: assessmentId, orden: nextOrden } as never);
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    toast.success("Pregunta agregada");
    setDraft(emptyQuestionForm());
    refresh();
  };

  const saveEdit = async () => {
    if (!edit) return;
    const res = formToRow(edit.form);
    if ("error" in res) { toast.error(res.error); return; }
    setSaving(true);
    const { data, error } = await supabase
      .from("assessment_questions")
      .update(res.row as never)
      .eq("id", edit.id)
      .select("id");
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    if (!data?.length) { toast.error("No se guardó: no tienes permiso sobre esta pregunta o ya no existe."); return; }
    toast.success("Pregunta actualizada");
    setEdit(null);
    refresh();
  };

  const removeQuestion = async (id: string) => {
    const { error } = await supabase.from("assessment_questions").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Pregunta eliminada");
    refresh();
  };

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Preguntas — {assessment.titulo}</DialogTitle>
        </DialogHeader>

        {entregas > 0 && (
          <div className="rounded-md border border-amber-500/50 bg-amber-500/10 p-3 text-sm">
            Esta evaluación ya tiene {entregas} entrega{entregas > 1 ? "s" : ""}. Los cambios se
            aplican a las próximas entregas; las notas ya registradas no se recalculan. Si hace
            falta, ajústalas en Calificaciones.
          </div>
        )}

        <div className="flex justify-end">
          <AiQuizGenerator
            assessmentId={assessmentId}
            startingOrder={nextOrden}
            onImported={refresh}
          />
        </div>

        <div className="space-y-3">
          {questions.map((q, i) =>
            edit?.id === q.id ? (
              <div key={q.id} className="space-y-3 rounded-md border border-primary p-4">
                <div className="text-sm font-semibold">Editando la pregunta {i + 1}</div>
                <QuestionFields
                  name={`edit-${q.id}`}
                  value={edit.form}
                  onChange={(form) => setEdit({ id: q.id, form })}
                />
                <div className="flex gap-2">
                  <Button type="button" onClick={saveEdit} disabled={saving}>
                    {saving ? "Guardando…" : "Guardar cambios"}
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setEdit(null)} disabled={saving}>
                    Cancelar
                  </Button>
                </div>
              </div>
            ) : (
              <QuestionCard
                key={q.id}
                question={q}
                number={i + 1}
                onEdit={() => setEdit({ id: q.id, form: questionToForm(q) })}
                onDelete={() => removeQuestion(q.id)}
              />
            ),
          )}
          {questionsQ.isLoading && <p className="text-sm text-muted-foreground">Cargando preguntas…</p>}
          {questionsQ.isError && (
            <div className="flex flex-wrap items-center gap-2 text-sm text-destructive">
              No se pudieron cargar las preguntas.
              <Button size="sm" variant="outline" onClick={() => questionsQ.refetch()}>Reintentar</Button>
            </div>
          )}
          {questionsQ.isSuccess && questions.length === 0 && (
            <p className="text-sm text-muted-foreground">Aún no hay preguntas. Agrega la primera abajo.</p>
          )}
        </div>

        <div className="mt-4 space-y-3 rounded-md border bg-muted/30 p-4">
          <div className="text-sm font-semibold">Agregar pregunta</div>
          <QuestionFields name="new" value={draft} onChange={setDraft} />
          <Button type="button" onClick={addQuestion} disabled={saving || !questionsQ.isSuccess}>
            <Plus className="mr-2 h-4 w-4" /> Agregar pregunta
          </Button>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function QuestionCard({
  question: q, number, onEdit, onDelete,
}: { question: StaffQuestion; number: number; onEdit: () => void; onDelete: () => void }) {
  const clave = (q.respuesta_correcta ?? "").trim().toLowerCase();
  return (
    <div className="rounded-md border p-3">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="text-xs text-muted-foreground">
            Pregunta {number} · {q.puntaje} pts · {tipoPregunta[q.tipo]}
          </div>
          <div className="whitespace-pre-wrap font-medium">{q.enunciado}</div>
          {q.tipo === "opcion_multiple" && q.opciones && (
            <ul className="mt-2 list-disc pl-5 text-sm">
              {q.opciones.map((o, idx) => (
                <li key={idx} className={o.trim().toLowerCase() === clave ? "font-semibold text-primary" : ""}>
                  {o}{o.trim().toLowerCase() === clave ? " (correcta)" : ""}
                </li>
              ))}
            </ul>
          )}
          {(q.tipo === "verdadero_falso" || q.tipo === "respuesta_corta") && q.respuesta_correcta && (
            <div className="mt-1 text-sm">
              Respuesta: <span className="font-semibold">{q.respuesta_correcta}</span>
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button type="button" size="sm" variant="outline" onClick={onEdit}>
            <Pencil className="mr-1 h-4 w-4" /> Editar
          </Button>
          <DeleteButton onConfirm={onDelete} label="esta pregunta" />
        </div>
      </div>
    </div>
  );
}

function QuestionFields({
  name, value, onChange,
}: { name: string; value: QuestionForm; onChange: (v: QuestionForm) => void }) {
  const set = (patch: Partial<QuestionForm>) => onChange({ ...value, ...patch });

  const removeOption = (i: number) => {
    const c = value.correcta;
    set({
      opciones: value.opciones.filter((_, idx) => idx !== i),
      correcta: c === null || c === i ? null : c > i ? c - 1 : c,
    });
  };

  return (
    <div className="space-y-3">
      <div>
        <Label>Enunciado</Label>
        <Textarea value={value.enunciado} onChange={(e) => set({ enunciado: e.target.value })} rows={2} />
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div>
          <Label>Tipo</Label>
          <Select value={value.tipo} onValueChange={(v) => set({ tipo: v as QuestionType, respuesta: "", correcta: null })}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              {Object.entries(tipoPregunta).map(([k, label]) => (
                <SelectItem key={k} value={k}>{label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label>Puntaje</Label>
          <Input type="number" min={1} step={1} value={value.puntaje}
            onChange={(e) => set({ puntaje: Number(e.target.value) })} />
        </div>
      </div>

      {value.tipo === "opcion_multiple" && (
        <div className="space-y-2">
          <Label>Opciones (marca la correcta)</Label>
          {value.opciones.map((opt, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                type="radio"
                name={`correct-${name}`}
                aria-label={`Opción ${i + 1} es la correcta`}
                checked={value.correcta === i}
                onChange={() => set({ correcta: i })}
              />
              <Input
                placeholder={`Opción ${i + 1}`}
                value={opt}
                onChange={(e) => set({ opciones: value.opciones.map((o, idx) => (idx === i ? e.target.value : o)) })}
              />
              <Button type="button" size="sm" variant="ghost" aria-label={`Quitar opción ${i + 1}`}
                disabled={value.opciones.length <= 2} onClick={() => removeOption(i)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          ))}
          <Button type="button" size="sm" variant="outline" onClick={() => set({ opciones: [...value.opciones, ""] })}>
            <Plus className="mr-1 h-4 w-4" /> Agregar opción
          </Button>
        </div>
      )}

      {value.tipo === "verdadero_falso" && (
        <div>
          <Label>Respuesta correcta</Label>
          <Select value={value.respuesta} onValueChange={(v) => set({ respuesta: v })}>
            <SelectTrigger><SelectValue placeholder="Selecciona" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="verdadero">Verdadero</SelectItem>
              <SelectItem value="falso">Falso</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}

      {value.tipo === "respuesta_corta" && (
        <div>
          <Label>Respuesta esperada (referencia)</Label>
          <Input value={value.respuesta} onChange={(e) => set({ respuesta: e.target.value })} />
        </div>
      )}
    </div>
  );
}
