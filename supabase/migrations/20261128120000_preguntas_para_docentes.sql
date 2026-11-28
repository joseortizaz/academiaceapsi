-- Docentes y administradores no podían ver las preguntas ya creadas: el rol
-- authenticated no tiene SELECT sobre assessment_questions.respuesta_correcta
-- (para que los alumnos no vean la clave), así que la lectura completa fallaba.
-- Esta función entrega las preguntas con su clave SOLO a quien puede
-- gestionarlas (misma regla que las políticas RLS de la tabla). El permiso de
-- columna sigue revocado.
-- Idempotente.

create or replace function public.get_assessment_questions_for_staff(_assessment_id uuid)
returns table(
  id uuid, assessment_id uuid, enunciado text, tipo text, opciones jsonb,
  respuesta_correcta text, puntaje integer, orden integer
)
language sql
stable
security definer
set search_path to 'public'
as $function$
  select q.id, q.assessment_id, q.enunciado, q.tipo, q.opciones,
         q.respuesta_correcta, q.puntaje, q.orden
  from public.assessment_questions q
  join public.assessments a on a.id = q.assessment_id
  where q.assessment_id = _assessment_id
    and (
      public.has_role(auth.uid(), 'admin'::app_role)
      or a.created_by = auth.uid()
      or public.is_teacher_of_program(a.programa_id)
    )
  order by q.orden, q.created_at;
$function$;

revoke all on function public.get_assessment_questions_for_staff(uuid) from public, anon;
grant execute on function public.get_assessment_questions_for_staff(uuid) to authenticated;
