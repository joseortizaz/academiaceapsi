export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      announcements: {
        Row: {
          activo: boolean | null
          autor_id: string
          contenido: string
          created_at: string
          fecha_expiracion: string | null
          fecha_publicacion: string
          id: string
          programa_id: string | null
          tipo: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean | null
          autor_id: string
          contenido: string
          created_at?: string
          fecha_expiracion?: string | null
          fecha_publicacion?: string
          id?: string
          programa_id?: string | null
          tipo?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          activo?: boolean | null
          autor_id?: string
          contenido?: string
          created_at?: string
          fecha_expiracion?: string | null
          fecha_publicacion?: string
          id?: string
          programa_id?: string | null
          tipo?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "announcements_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_questions: {
        Row: {
          assessment_id: string
          created_at: string
          enunciado: string
          id: string
          opciones: Json | null
          orden: number
          puntaje: number
          respuesta_correcta: string | null
          tipo: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          created_at?: string
          enunciado: string
          id?: string
          opciones?: Json | null
          orden?: number
          puntaje?: number
          respuesta_correcta?: string | null
          tipo?: string
        }
        Update: {
          assessment_id?: string
          created_at?: string
          enunciado?: string
          id?: string
          opciones?: Json | null
          orden?: number
          puntaje?: number
          respuesta_correcta?: string | null
          tipo?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_questions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_submissions: {
        Row: {
          assessment_id: string
          auto_calificado: boolean
          calificado_por: string | null
          created_at: string
          estado: string
          fecha_calificacion: string | null
          fecha_entrega: string
          feedback: string | null
          id: string
          porcentaje: number | null
          puntaje_maximo: number | null
          puntaje_obtenido: number | null
          respuestas: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          auto_calificado?: boolean
          calificado_por?: string | null
          created_at?: string
          estado?: string
          fecha_calificacion?: string | null
          fecha_entrega?: string
          feedback?: string | null
          id?: string
          porcentaje?: number | null
          puntaje_maximo?: number | null
          puntaje_obtenido?: number | null
          respuestas?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          assessment_id?: string
          auto_calificado?: boolean
          calificado_por?: string | null
          created_at?: string
          estado?: string
          fecha_calificacion?: string | null
          fecha_entrega?: string
          feedback?: string | null
          id?: string
          porcentaje?: number | null
          puntaje_maximo?: number | null
          puntaje_obtenido?: number | null
          respuestas?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_submissions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      assessments: {
        Row: {
          created_at: string
          created_by: string
          descripcion: string | null
          duracion_minutos: number | null
          fecha_limite: string | null
          id: string
          instrucciones: string | null
          modulo_id: string | null
          peso_porcentaje: number
          programa_id: string
          publicado: boolean
          puntaje_maximo: number
          tipo: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by: string
          descripcion?: string | null
          duracion_minutos?: number | null
          fecha_limite?: string | null
          id?: string
          instrucciones?: string | null
          modulo_id?: string | null
          peso_porcentaje?: number
          programa_id: string
          publicado?: boolean
          puntaje_maximo?: number
          tipo?: string
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string
          descripcion?: string | null
          duracion_minutos?: number | null
          fecha_limite?: string | null
          id?: string
          instrucciones?: string | null
          modulo_id?: string | null
          peso_porcentaje?: number
          programa_id?: string
          publicado?: boolean
          puntaje_maximo?: number
          tipo?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessments_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "program_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "program_modules_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_log: {
        Row: {
          accion: string
          actor_email: string | null
          actor_id: string | null
          actor_nombre: string | null
          actor_rol: string
          cambios: Json | null
          categoria: string
          detalle: Json | null
          entidad: string | null
          entidad_etiqueta: string | null
          entidad_id: string | null
          id: number
          ip: string | null
          occurred_at: string
          programa_id: string | null
          sensible: boolean
          sujeto_id: string | null
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          accion: string
          actor_email?: string | null
          actor_id?: string | null
          actor_nombre?: string | null
          actor_rol?: string
          cambios?: Json | null
          categoria: string
          detalle?: Json | null
          entidad?: string | null
          entidad_etiqueta?: string | null
          entidad_id?: string | null
          id?: never
          ip?: string | null
          occurred_at?: string
          programa_id?: string | null
          sensible?: boolean
          sujeto_id?: string | null
          user_agent?: string | null
        }
        Update: {
          accion?: string
          actor_email?: string | null
          actor_id?: string | null
          actor_nombre?: string | null
          actor_rol?: string
          cambios?: Json | null
          categoria?: string
          detalle?: Json | null
          entidad?: string | null
          entidad_etiqueta?: string | null
          entidad_id?: string | null
          id?: never
          ip?: string | null
          occurred_at?: string
          programa_id?: string | null
          sensible?: boolean
          sujeto_id?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      balance_activo_webhook_logs: {
        Row: {
          created_at: string
          delivery_id: string | null
          error: string | null
          event: string
          id: string
          payload: NonNullable<Json>
          processed: boolean
          signature_valid: boolean
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          delivery_id?: string | null
          error?: string | null
          event: string
          id?: string
          payload?: NonNullable<Json>
          processed?: boolean
          signature_valid?: boolean
        }
        Update: {
          created_at?: string
          delivery_id?: string | null
          error?: string | null
          event?: string
          id?: string
          payload?: NonNullable<Json>
          processed?: boolean
          signature_valid?: boolean
        }
        Relationships: []
      }
      blog_posts: {
        Row: {
          autor_id: string
          categoria_id: string | null
          contenido: string
          created_at: string
          destacado: boolean | null
          estado: string
          fecha_publicacion: string | null
          id: string
          imagen_url: string | null
          resumen: string | null
          slug: string
          tags: string[] | null
          titulo: string
          updated_at: string
          vistas: number | null
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          categoria_id?: string | null
          contenido: string
          created_at?: string
          destacado?: boolean | null
          estado?: string
          fecha_publicacion?: string | null
          id?: string
          imagen_url?: string | null
          resumen?: string | null
          slug: string
          tags?: string[] | null
          titulo: string
          updated_at?: string
          vistas?: number | null
        }
        Update: {
          autor_id?: string
          categoria_id?: string | null
          contenido?: string
          created_at?: string
          destacado?: boolean | null
          estado?: string
          fecha_publicacion?: string | null
          id?: string
          imagen_url?: string | null
          resumen?: string | null
          slug?: string
          tags?: string[] | null
          titulo?: string
          updated_at?: string
          vistas?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "blog_posts_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
        ]
      }
      categories: {
        Row: {
          created_at: string
          descripcion: string | null
          icono: string | null
          id: string
          nombre: string
          orden: number | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descripcion?: string | null
          icono?: string | null
          id?: string
          nombre: string
          orden?: number | null
          slug: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          icono?: string | null
          id?: string
          nombre?: string
          orden?: number | null
          slug?: string
        }
        Relationships: []
      }
      certificates: {
        Row: {
          created_at: string
          enrollment_id: string | null
          estado: string
          fecha_emision: string
          fecha_expiracion: string | null
          id: string
          notas: string | null
          numero_certificado: string
          programa_id: string
          url_pdf: string | null
          user_id: string
          verification_code: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enrollment_id?: string | null
          estado?: string
          fecha_emision?: string
          fecha_expiracion?: string | null
          id?: string
          notas?: string | null
          numero_certificado: string
          programa_id: string
          url_pdf?: string | null
          user_id: string
          verification_code?: string | null
        }
        Update: {
          created_at?: string
          enrollment_id?: string | null
          estado?: string
          fecha_emision?: string
          fecha_expiracion?: string | null
          id?: string
          notas?: string | null
          numero_certificado?: string
          programa_id?: string
          url_pdf?: string | null
          user_id?: string
          verification_code?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "certificates_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "certificates_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      cohort_enrollments: {
        Row: {
          cohort_id: string
          created_at: string
          enrollment_id: string
          estado: string
          fecha_asignacion: string
          id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cohort_id: string
          created_at?: string
          enrollment_id: string
          estado?: string
          fecha_asignacion?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cohort_id?: string
          created_at?: string
          enrollment_id?: string
          estado?: string
          fecha_asignacion?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cohort_enrollments_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "program_cohorts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "cohort_enrollments_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
        ]
      }
      community_posts: {
        Row: {
          autor_id: string
          contenido: string
          created_at: string
          id: string
          imagen_url: string | null
          notificado_at: string | null
          programa_id: string
          titulo: string
          updated_at: string
          visible_desde: string
          visible_hasta: string | null
        }
        ComputedFields: never
        Insert: {
          autor_id: string
          contenido: string
          created_at?: string
          id?: string
          imagen_url?: string | null
          notificado_at?: string | null
          programa_id: string
          titulo: string
          updated_at?: string
          visible_desde?: string
          visible_hasta?: string | null
        }
        Update: {
          autor_id?: string
          contenido?: string
          created_at?: string
          id?: string
          imagen_url?: string | null
          notificado_at?: string | null
          programa_id?: string
          titulo?: string
          updated_at?: string
          visible_desde?: string
          visible_hasta?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "community_posts_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      contact_messages: {
        Row: {
          asunto: string
          created_at: string
          email: string
          id: string
          leido: boolean | null
          mensaje: string
          nombre: string
          respondido: boolean | null
          telefono: string | null
        }
        ComputedFields: never
        Insert: {
          asunto: string
          created_at?: string
          email: string
          id?: string
          leido?: boolean | null
          mensaje: string
          nombre: string
          respondido?: boolean | null
          telefono?: string | null
        }
        Update: {
          asunto?: string
          created_at?: string
          email?: string
          id?: string
          leido?: boolean | null
          mensaje?: string
          nombre?: string
          respondido?: boolean | null
          telefono?: string | null
        }
        Relationships: []
      }
      coupons: {
        Row: {
          activo: boolean
          codigo: string
          created_at: string
          created_by: string | null
          descripcion: string | null
          fecha_expiracion: string | null
          id: string
          porcentaje_descuento: number
          updated_at: string
          usos_actuales: number
          usos_maximos: number | null
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          codigo: string
          created_at?: string
          created_by?: string | null
          descripcion?: string | null
          fecha_expiracion?: string | null
          id?: string
          porcentaje_descuento: number
          updated_at?: string
          usos_actuales?: number
          usos_maximos?: number | null
        }
        Update: {
          activo?: boolean
          codigo?: string
          created_at?: string
          created_by?: string | null
          descripcion?: string | null
          fecha_expiracion?: string | null
          id?: string
          porcentaje_descuento?: number
          updated_at?: string
          usos_actuales?: number
          usos_maximos?: number | null
        }
        Relationships: []
      }
      course_modules: {
        Row: {
          created_at: string
          descripcion: string | null
          id: string
          orden: number
          plan_version: number | null
          programa_id: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          descripcion?: string | null
          id?: string
          orden?: number
          plan_version?: number | null
          programa_id: string
          titulo: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          descripcion?: string | null
          id?: string
          orden?: number
          plan_version?: number | null
          programa_id?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "course_modules_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      course_request_options: {
        Row: {
          activo: boolean
          created_at: string
          id: string
          nombre: string
          orden: number
          tipo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre: string
          orden?: number
          tipo: string
          updated_at?: string
        }
        Update: {
          activo?: boolean
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
          tipo?: string
          updated_at?: string
        }
        Relationships: []
      }
      course_requests: {
        Row: {
          codigo_pais: string
          created_at: string
          email: string
          estado: string
          id: string
          modalidad: string | null
          nivel_estudios: string
          nombre_completo: string
          notas: string | null
          numero_documento: string
          programa: string
          provincia: string
          telefono: string
          tipo_documento: string
          tipo_formacion: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          codigo_pais?: string
          created_at?: string
          email: string
          estado?: string
          id?: string
          modalidad?: string | null
          nivel_estudios: string
          nombre_completo: string
          notas?: string | null
          numero_documento: string
          programa: string
          provincia: string
          telefono: string
          tipo_documento: string
          tipo_formacion: string
          updated_at?: string
        }
        Update: {
          codigo_pais?: string
          created_at?: string
          email?: string
          estado?: string
          id?: string
          modalidad?: string | null
          nivel_estudios?: string
          nombre_completo?: string
          notas?: string | null
          numero_documento?: string
          programa?: string
          provincia?: string
          telefono?: string
          tipo_documento?: string
          tipo_formacion?: string
          updated_at?: string
        }
        Relationships: []
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      enrollments: {
        Row: {
          area_profesional: string | null
          documento_identidad: string | null
          email_contacto: string | null
          estado: string
          fecha_completado: string | null
          fecha_inscripcion: string
          fecha_vencimiento: string | null
          id: string
          nombre_completo: string | null
          notas: string | null
          pago_id: string | null
          programa_id: string
          progreso_porcentaje: number
          telefono_contacto: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          area_profesional?: string | null
          documento_identidad?: string | null
          email_contacto?: string | null
          estado?: string
          fecha_completado?: string | null
          fecha_inscripcion?: string
          fecha_vencimiento?: string | null
          id?: string
          nombre_completo?: string | null
          notas?: string | null
          pago_id?: string | null
          programa_id: string
          progreso_porcentaje?: number
          telefono_contacto?: string | null
          user_id: string
        }
        Update: {
          area_profesional?: string | null
          documento_identidad?: string | null
          email_contacto?: string | null
          estado?: string
          fecha_completado?: string | null
          fecha_inscripcion?: string
          fecha_vencimiento?: string | null
          id?: string
          nombre_completo?: string | null
          notas?: string | null
          pago_id?: string | null
          programa_id?: string
          progreso_porcentaje?: number
          telefono_contacto?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "enrollments_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      event_media: {
        Row: {
          created_at: string
          event_id: string
          id: string
          orden: number
          tipo: string
          titulo: string | null
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_id: string
          id?: string
          orden?: number
          tipo: string
          titulo?: string | null
          url: string
        }
        Update: {
          created_at?: string
          event_id?: string
          id?: string
          orden?: number
          tipo?: string
          titulo?: string | null
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "event_media_event_id_fkey"
            columns: ["event_id"]
            isOneToOne: false
            referencedRelation: "events"
            referencedColumns: ["id"]
          },
        ]
      }
      events: {
        Row: {
          cover_url: string | null
          created_at: string
          descripcion: string | null
          fecha: string | null
          id: string
          orden: number
          publicado: boolean
          slug: string
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cover_url?: string | null
          created_at?: string
          descripcion?: string | null
          fecha?: string | null
          id?: string
          orden?: number
          publicado?: boolean
          slug: string
          titulo: string
          updated_at?: string
        }
        Update: {
          cover_url?: string | null
          created_at?: string
          descripcion?: string | null
          fecha?: string | null
          id?: string
          orden?: number
          publicado?: boolean
          slug?: string
          titulo?: string
          updated_at?: string
        }
        Relationships: []
      }
      external_invoices: {
        Row: {
          ba_customer_id: string
          concepto: string | null
          created_at: string
          estado: string
          external_id: string
          fecha: string | null
          id: string
          itbis: number | null
          moneda: string | null
          ncf: string | null
          numero: string | null
          pdf_url: string | null
          raw: NonNullable<Json>
          saldo: number | null
          subtotal: number | null
          synced_at: string
          total: number
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ba_customer_id: string
          concepto?: string | null
          created_at?: string
          estado?: string
          external_id: string
          fecha?: string | null
          id?: string
          itbis?: number | null
          moneda?: string | null
          ncf?: string | null
          numero?: string | null
          pdf_url?: string | null
          raw?: NonNullable<Json>
          saldo?: number | null
          subtotal?: number | null
          synced_at?: string
          total?: number
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          ba_customer_id?: string
          concepto?: string | null
          created_at?: string
          estado?: string
          external_id?: string
          fecha?: string | null
          id?: string
          itbis?: number | null
          moneda?: string | null
          ncf?: string | null
          numero?: string | null
          pdf_url?: string | null
          raw?: NonNullable<Json>
          saldo?: number | null
          subtotal?: number | null
          synced_at?: string
          total?: number
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      external_payments: {
        Row: {
          ba_customer_id: string
          created_at: string
          external_id: string
          fecha: string | null
          id: string
          invoice_external_id: string
          metodo: string | null
          moneda: string | null
          monto: number
          nota: string | null
          raw: NonNullable<Json>
          synced_at: string
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          ba_customer_id: string
          created_at?: string
          external_id: string
          fecha?: string | null
          id?: string
          invoice_external_id: string
          metodo?: string | null
          moneda?: string | null
          monto?: number
          nota?: string | null
          raw?: NonNullable<Json>
          synced_at?: string
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          ba_customer_id?: string
          created_at?: string
          external_id?: string
          fecha?: string | null
          id?: string
          invoice_external_id?: string
          metodo?: string | null
          moneda?: string | null
          monto?: number
          nota?: string | null
          raw?: NonNullable<Json>
          synced_at?: string
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      hero_slides: {
        Row: {
          activo: boolean
          alt: string | null
          created_at: string
          enlace_url: string | null
          id: string
          imagen_url: string
          orden: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean
          alt?: string | null
          created_at?: string
          enlace_url?: string | null
          id?: string
          imagen_url: string
          orden?: number
          updated_at?: string
        }
        Update: {
          activo?: boolean
          alt?: string | null
          created_at?: string
          enlace_url?: string | null
          id?: string
          imagen_url?: string
          orden?: number
          updated_at?: string
        }
        Relationships: []
      }
      lesson_comments: {
        Row: {
          contenido: string
          created_at: string
          es_respuesta_docente: boolean
          id: string
          modulo_id: string
          parent_id: string | null
          programa_id: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          contenido: string
          created_at?: string
          es_respuesta_docente?: boolean
          id?: string
          modulo_id: string
          parent_id?: string | null
          programa_id: string
          updated_at?: string
          user_id: string
        }
        Update: {
          contenido?: string
          created_at?: string
          es_respuesta_docente?: boolean
          id?: string
          modulo_id?: string
          parent_id?: string | null
          programa_id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "lesson_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_materials: {
        Row: {
          created_at: string
          id: string
          modulo_id: string
          nombre: string
          orden: number
          programa_id: string
          tamano_bytes: number | null
          tipo: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          modulo_id: string
          nombre: string
          orden?: number
          programa_id: string
          tamano_bytes?: number | null
          tipo?: string
          url: string
        }
        Update: {
          created_at?: string
          id?: string
          modulo_id?: string
          nombre?: string
          orden?: number
          programa_id?: string
          tamano_bytes?: number | null
          tipo?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "lesson_materials_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "program_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_materials_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "program_modules_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "lesson_materials_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      library_annotations: {
        Row: {
          color: string
          created_at: string
          document_id: string
          id: string
          nota: string | null
          pagina: number
          rects: NonNullable<Json>
          texto: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          document_id: string
          id?: string
          nota?: string | null
          pagina: number
          rects?: NonNullable<Json>
          texto?: string | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          color?: string
          created_at?: string
          document_id?: string
          id?: string
          nota?: string | null
          pagina?: number
          rects?: NonNullable<Json>
          texto?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "library_annotations_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "library_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "library_annotations_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "library_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      library_categories: {
        Row: {
          created_at: string
          id: string
          nombre: string
          orden: number
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nombre: string
          orden?: number
          slug: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          nombre?: string
          orden?: number
          slug?: string
          updated_at?: string
        }
        Relationships: []
      }
      library_documents: {
        Row: {
          anio: number | null
          autores: string | null
          categoria_id: string | null
          created_at: string
          created_by: string | null
          descargas: number
          descripcion: string | null
          destacado: boolean
          estado: string
          etiquetas: string[]
          file_path: string | null
          id: string
          idioma: string
          licencia: string | null
          paginas: number | null
          portada_url: string | null
          published_at: string | null
          slug: string
          tamano_bytes: number | null
          titulo: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          anio?: number | null
          autores?: string | null
          categoria_id?: string | null
          created_at?: string
          created_by?: string | null
          descargas?: number
          descripcion?: string | null
          destacado?: boolean
          estado?: string
          etiquetas?: string[]
          file_path?: string | null
          id?: string
          idioma?: string
          licencia?: string | null
          paginas?: number | null
          portada_url?: string | null
          published_at?: string | null
          slug: string
          tamano_bytes?: number | null
          titulo: string
          updated_at?: string
        }
        Update: {
          anio?: number | null
          autores?: string | null
          categoria_id?: string | null
          created_at?: string
          created_by?: string | null
          descargas?: number
          descripcion?: string | null
          destacado?: boolean
          estado?: string
          etiquetas?: string[]
          file_path?: string | null
          id?: string
          idioma?: string
          licencia?: string | null
          paginas?: number | null
          portada_url?: string | null
          published_at?: string | null
          slug?: string
          tamano_bytes?: number | null
          titulo?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "library_documents_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "library_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      library_reading_progress: {
        Row: {
          created_at: string
          document_id: string
          escala: string | null
          pagina: number
          total_paginas: number | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          document_id: string
          escala?: string | null
          pagina?: number
          total_paginas?: number | null
          updated_at?: string
          user_id?: string
        }
        Update: {
          created_at?: string
          document_id?: string
          escala?: string | null
          pagina?: number
          total_paginas?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "library_reading_progress_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "library_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "library_reading_progress_document_id_fkey"
            columns: ["document_id"]
            isOneToOne: false
            referencedRelation: "library_documents"
            referencedColumns: ["id"]
          },
        ]
      }
      module_progress: {
        Row: {
          completado: boolean | null
          enrollment_id: string
          fecha_completado: string | null
          id: string
          modulo_id: string
          notas_estudiante: string | null
          tiempo_visto_segundos: number | null
        }
        ComputedFields: never
        Insert: {
          completado?: boolean | null
          enrollment_id: string
          fecha_completado?: string | null
          id?: string
          modulo_id: string
          notas_estudiante?: string | null
          tiempo_visto_segundos?: number | null
        }
        Update: {
          completado?: boolean | null
          enrollment_id?: string
          fecha_completado?: string | null
          id?: string
          modulo_id?: string
          notas_estudiante?: string | null
          tiempo_visto_segundos?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "module_progress_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "module_progress_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "program_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "module_progress_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "program_modules_catalog"
            referencedColumns: ["id"]
          },
        ]
      }
      mora_acuerdos: {
        Row: {
          cerrado_at: string | null
          cerrado_por: string | null
          creado_por: string | null
          created_at: string
          desde: string
          hasta: string
          id: string
          nota: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cerrado_at?: string | null
          cerrado_por?: string | null
          creado_por?: string | null
          created_at?: string
          desde?: string
          hasta: string
          id?: string
          nota?: string | null
          user_id: string
        }
        Update: {
          cerrado_at?: string | null
          cerrado_por?: string | null
          creado_por?: string | null
          created_at?: string
          desde?: string
          hasta?: string
          id?: string
          nota?: string | null
          user_id?: string
        }
        Relationships: []
      }
      mora_avisos: {
        Row: {
          canales: string[]
          created_at: string
          fecha: string
          id: string
          ref: string
          tipo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          canales?: string[]
          created_at?: string
          fecha?: string
          id?: string
          ref: string
          tipo: string
          user_id: string
        }
        Update: {
          canales?: string[]
          created_at?: string
          fecha?: string
          id?: string
          ref?: string
          tipo?: string
          user_id?: string
        }
        Relationships: []
      }
      mora_config: {
        Row: {
          avisos_activos: boolean
          contacto_direccion: string
          id: boolean
          medios_pago: string | null
          restriccion_activa: boolean
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          avisos_activos?: boolean
          contacto_direccion?: string
          id?: boolean
          medios_pago?: string | null
          restriccion_activa?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          avisos_activos?: boolean
          contacto_direccion?: string
          id?: boolean
          medios_pago?: string | null
          restriccion_activa?: boolean
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      mora_estado: {
        Row: {
          acuerdo_id: string | null
          aviso_hoy: string | null
          aviso_ref: string | null
          cuota_antigua_ref: string | null
          cuota_antigua_saldo: number | null
          cuota_antigua_venc: string | null
          cuotas_vencidas: number
          datos_frescos: boolean
          datos_sync_at: string | null
          deberia_restringir: boolean
          dias_mora: number
          etapa: string
          evaluado_at: string
          monto_vencido: number
          previo_ref: string | null
          proxima_ref: string | null
          proxima_saldo: number | null
          proxima_venc: string | null
          restringido: boolean
          restringido_desde: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          acuerdo_id?: string | null
          aviso_hoy?: string | null
          aviso_ref?: string | null
          cuota_antigua_ref?: string | null
          cuota_antigua_saldo?: number | null
          cuota_antigua_venc?: string | null
          cuotas_vencidas?: number
          datos_frescos?: boolean
          datos_sync_at?: string | null
          deberia_restringir?: boolean
          dias_mora?: number
          etapa?: string
          evaluado_at?: string
          monto_vencido?: number
          previo_ref?: string | null
          proxima_ref?: string | null
          proxima_saldo?: number | null
          proxima_venc?: string | null
          restringido?: boolean
          restringido_desde?: string | null
          user_id: string
        }
        Update: {
          acuerdo_id?: string | null
          aviso_hoy?: string | null
          aviso_ref?: string | null
          cuota_antigua_ref?: string | null
          cuota_antigua_saldo?: number | null
          cuota_antigua_venc?: string | null
          cuotas_vencidas?: number
          datos_frescos?: boolean
          datos_sync_at?: string | null
          deberia_restringir?: boolean
          dias_mora?: number
          etapa?: string
          evaluado_at?: string
          monto_vencido?: number
          previo_ref?: string | null
          proxima_ref?: string | null
          proxima_saldo?: number | null
          proxima_venc?: string | null
          restringido?: boolean
          restringido_desde?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "mora_estado_acuerdo_id_fkey"
            columns: ["acuerdo_id"]
            isOneToOne: false
            referencedRelation: "mora_acuerdos"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          enlace: string | null
          id: string
          leida: boolean
          mensaje: string | null
          post_id: string | null
          programa_id: string | null
          tipo: string
          titulo: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          enlace?: string | null
          id?: string
          leida?: boolean
          mensaje?: string | null
          post_id?: string | null
          programa_id?: string | null
          tipo?: string
          titulo: string
          user_id: string
        }
        Update: {
          created_at?: string
          enlace?: string | null
          id?: string
          leida?: boolean
          mensaje?: string | null
          post_id?: string | null
          programa_id?: string | null
          tipo?: string
          titulo?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "community_posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      payments: {
        Row: {
          comprobante_url: string | null
          created_at: string
          estado: string
          fecha_pago: string | null
          id: string
          metodo: string
          moneda: string
          monto: number
          notas: string | null
          procesado_por: string | null
          programa_id: string
          referencia: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comprobante_url?: string | null
          created_at?: string
          estado?: string
          fecha_pago?: string | null
          id?: string
          metodo: string
          moneda?: string
          monto: number
          notas?: string | null
          procesado_por?: string | null
          programa_id: string
          referencia?: string | null
          user_id: string
        }
        Update: {
          comprobante_url?: string | null
          created_at?: string
          estado?: string
          fecha_pago?: string | null
          id?: string
          metodo?: string
          moneda?: string
          monto?: number
          notas?: string | null
          procesado_por?: string | null
          programa_id?: string
          referencia?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          apellido: string
          avatar_url: string | null
          balance_activo_customer_id: string | null
          bio: string | null
          ciudad: string | null
          created_at: string
          especialidad: string | null
          id: string
          is_active: boolean | null
          linkedin_url: string | null
          nombre: string
          pais: string | null
          telefono: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apellido: string
          avatar_url?: string | null
          balance_activo_customer_id?: string | null
          bio?: string | null
          ciudad?: string | null
          created_at?: string
          especialidad?: string | null
          id: string
          is_active?: boolean | null
          linkedin_url?: string | null
          nombre: string
          pais?: string | null
          telefono?: string | null
          updated_at?: string
        }
        Update: {
          apellido?: string
          avatar_url?: string | null
          balance_activo_customer_id?: string | null
          bio?: string | null
          ciudad?: string | null
          created_at?: string
          especialidad?: string | null
          id?: string
          is_active?: boolean | null
          linkedin_url?: string | null
          nombre?: string
          pais?: string | null
          telefono?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      program_access_links: {
        Row: {
          activo: boolean | null
          created_at: string
          id: string
          meeting_id: string | null
          modulo_id: string | null
          password: string | null
          programa_id: string
          tipo: string
          url: string
        }
        ComputedFields: never
        Insert: {
          activo?: boolean | null
          created_at?: string
          id?: string
          meeting_id?: string | null
          modulo_id?: string | null
          password?: string | null
          programa_id: string
          tipo: string
          url: string
        }
        Update: {
          activo?: boolean | null
          created_at?: string
          id?: string
          meeting_id?: string | null
          modulo_id?: string | null
          password?: string | null
          programa_id?: string
          tipo?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_access_links_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "program_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_access_links_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "program_modules_catalog"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_access_links_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      program_cohorts: {
        Row: {
          created_at: string
          cupo_maximo: number | null
          dias_clase: NonNullable<Json>
          docente_id: string | null
          estado: string
          fecha_fin: string | null
          fecha_inicio: string | null
          horario: string | null
          id: string
          modalidad: string
          nivel_actual: string | null
          nombre: string
          notas: string | null
          plan_version: number | null
          programa_id: string
          ubicacion: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          cupo_maximo?: number | null
          dias_clase?: NonNullable<Json>
          docente_id?: string | null
          estado?: string
          fecha_fin?: string | null
          fecha_inicio?: string | null
          horario?: string | null
          id?: string
          modalidad: string
          nivel_actual?: string | null
          nombre: string
          notas?: string | null
          plan_version?: number | null
          programa_id: string
          ubicacion?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          cupo_maximo?: number | null
          dias_clase?: NonNullable<Json>
          docente_id?: string | null
          estado?: string
          fecha_fin?: string | null
          fecha_inicio?: string | null
          horario?: string | null
          id?: string
          modalidad?: string
          nivel_actual?: string | null
          nombre?: string
          notas?: string | null
          plan_version?: number | null
          programa_id?: string
          ubicacion?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_cohorts_docente_id_fkey"
            columns: ["docente_id"]
            isOneToOne: false
            referencedRelation: "teachers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_cohorts_docente_id_fkey"
            columns: ["docente_id"]
            isOneToOne: false
            referencedRelation: "teachers_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_cohorts_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      program_modules: {
        Row: {
          audio_url: string | null
          created_at: string
          descripcion: string | null
          disponible_desde: string | null
          disponible_offset_dias: number | null
          docente_id: string | null
          duracion_minutos: number | null
          es_en_vivo: boolean | null
          fecha_sesion: string | null
          id: string
          material_url: string | null
          modulo_id: string | null
          orden: number
          programa_id: string
          titulo: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          created_at?: string
          descripcion?: string | null
          disponible_desde?: string | null
          disponible_offset_dias?: number | null
          docente_id?: string | null
          duracion_minutos?: number | null
          es_en_vivo?: boolean | null
          fecha_sesion?: string | null
          id?: string
          material_url?: string | null
          modulo_id?: string | null
          orden?: number
          programa_id: string
          titulo: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          audio_url?: string | null
          created_at?: string
          descripcion?: string | null
          disponible_desde?: string | null
          disponible_offset_dias?: number | null
          docente_id?: string | null
          duracion_minutos?: number | null
          es_en_vivo?: boolean | null
          fecha_sesion?: string | null
          id?: string
          material_url?: string | null
          modulo_id?: string | null
          orden?: number
          programa_id?: string
          titulo?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "program_modules_docente_id_fkey"
            columns: ["docente_id"]
            isOneToOne: false
            referencedRelation: "teachers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_modules_docente_id_fkey"
            columns: ["docente_id"]
            isOneToOne: false
            referencedRelation: "teachers_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_modules_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_modules_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      program_reviews: {
        Row: {
          comentario: string | null
          created_at: string
          estado: string
          id: string
          moderado_at: string | null
          moderado_por: string | null
          motivo_rechazo: string | null
          programa_id: string
          rating: number
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          comentario?: string | null
          created_at?: string
          estado?: string
          id?: string
          moderado_at?: string | null
          moderado_por?: string | null
          motivo_rechazo?: string | null
          programa_id: string
          rating: number
          updated_at?: string
          user_id: string
        }
        Update: {
          comentario?: string | null
          created_at?: string
          estado?: string
          id?: string
          moderado_at?: string | null
          moderado_por?: string | null
          motivo_rechazo?: string | null
          programa_id?: string
          rating?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "program_reviews_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      programs: {
        Row: {
          categoria_id: string | null
          certificado_incluido: boolean | null
          created_at: string
          descripcion: string
          destacado: boolean | null
          docente_id: string | null
          duracion_horas: number | null
          duracion_semanas: number | null
          estado: string
          fecha_fin: string | null
          fecha_inicio: string | null
          horario: string | null
          id: string
          imagen_url: string | null
          max_estudiantes: number | null
          min_estudiantes: number | null
          modalidad: string
          objetivos: string | null
          plan_estudios: string | null
          precio: number
          precio_descuento: number | null
          publico_meta: string | null
          resultados_esperados: string | null
          resumen: string | null
          slug: string
          syllabus_url: string | null
          tipo: string
          titulo: string
          updated_at: string
          video_intro_url: string | null
        }
        ComputedFields: never
        Insert: {
          categoria_id?: string | null
          certificado_incluido?: boolean | null
          created_at?: string
          descripcion: string
          destacado?: boolean | null
          docente_id?: string | null
          duracion_horas?: number | null
          duracion_semanas?: number | null
          estado?: string
          fecha_fin?: string | null
          fecha_inicio?: string | null
          horario?: string | null
          id?: string
          imagen_url?: string | null
          max_estudiantes?: number | null
          min_estudiantes?: number | null
          modalidad: string
          objetivos?: string | null
          plan_estudios?: string | null
          precio?: number
          precio_descuento?: number | null
          publico_meta?: string | null
          resultados_esperados?: string | null
          resumen?: string | null
          slug: string
          syllabus_url?: string | null
          tipo: string
          titulo: string
          updated_at?: string
          video_intro_url?: string | null
        }
        Update: {
          categoria_id?: string | null
          certificado_incluido?: boolean | null
          created_at?: string
          descripcion?: string
          destacado?: boolean | null
          docente_id?: string | null
          duracion_horas?: number | null
          duracion_semanas?: number | null
          estado?: string
          fecha_fin?: string | null
          fecha_inicio?: string | null
          horario?: string | null
          id?: string
          imagen_url?: string | null
          max_estudiantes?: number | null
          min_estudiantes?: number | null
          modalidad?: string
          objetivos?: string | null
          plan_estudios?: string | null
          precio?: number
          precio_descuento?: number | null
          publico_meta?: string | null
          resultados_esperados?: string | null
          resumen?: string | null
          slug?: string
          syllabus_url?: string | null
          tipo?: string
          titulo?: string
          updated_at?: string
          video_intro_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "programs_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "categories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programs_docente_id_fkey"
            columns: ["docente_id"]
            isOneToOne: false
            referencedRelation: "teachers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "programs_docente_id_fkey"
            columns: ["docente_id"]
            isOneToOne: false
            referencedRelation: "teachers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      teachers: {
        Row: {
          apellido: string
          avatar_url: string | null
          biografia: string | null
          created_at: string
          email: string
          especialidad: string | null
          id: string
          linkedin_url: string | null
          nombre: string
          orden: number | null
          telefono: string | null
          titulo: string | null
          updated_at: string
          user_id: string | null
          visible: boolean | null
        }
        ComputedFields: never
        Insert: {
          apellido: string
          avatar_url?: string | null
          biografia?: string | null
          created_at?: string
          email: string
          especialidad?: string | null
          id?: string
          linkedin_url?: string | null
          nombre: string
          orden?: number | null
          telefono?: string | null
          titulo?: string | null
          updated_at?: string
          user_id?: string | null
          visible?: boolean | null
        }
        Update: {
          apellido?: string
          avatar_url?: string | null
          biografia?: string | null
          created_at?: string
          email?: string
          especialidad?: string | null
          id?: string
          linkedin_url?: string | null
          nombre?: string
          orden?: number | null
          telefono?: string | null
          titulo?: string | null
          updated_at?: string
          user_id?: string | null
          visible?: boolean | null
        }
        Relationships: []
      }
      testimonials: {
        Row: {
          aprobado: boolean | null
          calificacion: number | null
          contenido: string
          created_at: string
          id: string
          imagen_url: string | null
          nombre: string
          ocupacion: string | null
          orden: number | null
          programa_id: string | null
        }
        ComputedFields: never
        Insert: {
          aprobado?: boolean | null
          calificacion?: number | null
          contenido: string
          created_at?: string
          id?: string
          imagen_url?: string | null
          nombre: string
          ocupacion?: string | null
          orden?: number | null
          programa_id?: string | null
        }
        Update: {
          aprobado?: boolean | null
          calificacion?: number | null
          contenido?: string
          created_at?: string
          id?: string
          imagen_url?: string | null
          nombre?: string
          ocupacion?: string | null
          orden?: number | null
          programa_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "testimonials_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          assigned_at: string
          assigned_by: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          assigned_at?: string
          assigned_by?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      zoom_licenses: {
        Row: {
          active: boolean
          assigned_at: string | null
          created_at: string
          email: string
          id: string
          teacher_id: string | null
          zoom_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          assigned_at?: string | null
          created_at?: string
          email: string
          id?: string
          teacher_id?: string | null
          zoom_user_id?: string | null
        }
        Update: {
          active?: boolean
          assigned_at?: string | null
          created_at?: string
          email?: string
          id?: string
          teacher_id?: string | null
          zoom_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "zoom_licenses_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: true
            referencedRelation: "teachers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "zoom_licenses_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: true
            referencedRelation: "teachers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      zoom_meetings: {
        Row: {
          auto_record: boolean
          cohort_id: string | null
          created_at: string
          created_by: string
          docente_nombre: string | null
          duration_min: number
          id: string
          modulo_id: string | null
          programa_id: string
          recording_duration_min: number | null
          recording_password: string | null
          recording_share_url: string | null
          recording_url: string | null
          recording_uuid: string | null
          start_at: string
          status: string
          titulo: string
          updated_at: string
          zoom_host_email: string | null
          zoom_join_url: string
          zoom_meeting_id: string
          zoom_password: string | null
          zoom_start_url: string | null
        }
        ComputedFields: never
        Insert: {
          auto_record?: boolean
          cohort_id?: string | null
          created_at?: string
          created_by: string
          docente_nombre?: string | null
          duration_min?: number
          id?: string
          modulo_id?: string | null
          programa_id: string
          recording_duration_min?: number | null
          recording_password?: string | null
          recording_share_url?: string | null
          recording_url?: string | null
          recording_uuid?: string | null
          start_at: string
          status?: string
          titulo: string
          updated_at?: string
          zoom_host_email?: string | null
          zoom_join_url: string
          zoom_meeting_id: string
          zoom_password?: string | null
          zoom_start_url?: string | null
        }
        Update: {
          auto_record?: boolean
          cohort_id?: string | null
          created_at?: string
          created_by?: string
          docente_nombre?: string | null
          duration_min?: number
          id?: string
          modulo_id?: string | null
          programa_id?: string
          recording_duration_min?: number | null
          recording_password?: string | null
          recording_share_url?: string | null
          recording_url?: string | null
          recording_uuid?: string | null
          start_at?: string
          status?: string
          titulo?: string
          updated_at?: string
          zoom_host_email?: string | null
          zoom_join_url?: string
          zoom_meeting_id?: string
          zoom_password?: string | null
          zoom_start_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "zoom_meetings_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "program_cohorts"
            referencedColumns: ["id"]
          },
        ]
      }
      zoom_oauth_tokens: {
        Row: {
          access_token: string
          expires_at: string
          id: string
          refresh_token: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          expires_at: string
          id: string
          refresh_token: string
          updated_at?: string
        }
        Update: {
          access_token?: string
          expires_at?: string
          id?: string
          refresh_token?: string
          updated_at?: string
        }
        Relationships: []
      }
      zoom_webhook_logs: {
        Row: {
          created_at: string
          error: string | null
          event: string
          event_ts: number | null
          id: string
          payload: NonNullable<Json>
          processed: boolean
          signature_valid: boolean
          zoom_meeting_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error?: string | null
          event: string
          event_ts?: number | null
          id?: string
          payload: NonNullable<Json>
          processed?: boolean
          signature_valid?: boolean
          zoom_meeting_id?: string | null
        }
        Update: {
          created_at?: string
          error?: string | null
          event?: string
          event_ts?: number | null
          id?: string
          payload?: NonNullable<Json>
          processed?: boolean
          signature_valid?: boolean
          zoom_meeting_id?: string | null
        }
        Relationships: []
      }
    }
    Views: {
      assessment_questions_student: {
        Row: {
          assessment_id: string | null
          created_at: string | null
          enunciado: string | null
          id: string | null
          opciones: Json | null
          orden: number | null
          puntaje: number | null
          tipo: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "assessment_questions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      library_catalog: {
        Row: {
          anio: number | null
          autores: string | null
          categoria_id: string | null
          categoria_nombre: string | null
          categoria_slug: string | null
          descargas: number | null
          descripcion: string | null
          destacado: boolean | null
          etiquetas: string[] | null
          id: string | null
          idioma: string | null
          licencia: string | null
          paginas: number | null
          portada_url: string | null
          published_at: string | null
          slug: string | null
          tamano_bytes: number | null
          titulo: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "library_documents_categoria_id_fkey"
            columns: ["categoria_id"]
            isOneToOne: false
            referencedRelation: "library_categories"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles_public: {
        Row: {
          apellido: string | null
          avatar_url: string | null
          bio: string | null
          ciudad: string | null
          especialidad: string | null
          id: string | null
          is_active: boolean | null
          linkedin_url: string | null
          nombre: string | null
          pais: string | null
        }
        ComputedFields: never
        Insert: {
          apellido?: string | null
          avatar_url?: string | null
          bio?: string | null
          ciudad?: string | null
          especialidad?: string | null
          id?: string | null
          is_active?: boolean | null
          linkedin_url?: string | null
          nombre?: string | null
          pais?: string | null
        }
        Update: {
          apellido?: string | null
          avatar_url?: string | null
          bio?: string | null
          ciudad?: string | null
          especialidad?: string | null
          id?: string | null
          is_active?: boolean | null
          linkedin_url?: string | null
          nombre?: string | null
          pais?: string | null
        }
        Relationships: []
      }
      program_modules_catalog: {
        Row: {
          created_at: string | null
          descripcion: string | null
          docente_id: string | null
          duracion_minutos: number | null
          es_en_vivo: boolean | null
          fecha_sesion: string | null
          id: string | null
          modulo_id: string | null
          orden: number | null
          programa_id: string | null
          titulo: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          descripcion?: never
          docente_id?: string | null
          duracion_minutos?: number | null
          es_en_vivo?: boolean | null
          fecha_sesion?: string | null
          id?: string | null
          modulo_id?: string | null
          orden?: number | null
          programa_id?: string | null
          titulo?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          descripcion?: never
          docente_id?: string | null
          duracion_minutos?: number | null
          es_en_vivo?: boolean | null
          fecha_sesion?: string | null
          id?: string | null
          modulo_id?: string | null
          orden?: number | null
          programa_id?: string | null
          titulo?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "program_modules_docente_id_fkey"
            columns: ["docente_id"]
            isOneToOne: false
            referencedRelation: "teachers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_modules_docente_id_fkey"
            columns: ["docente_id"]
            isOneToOne: false
            referencedRelation: "teachers_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_modules_modulo_id_fkey"
            columns: ["modulo_id"]
            isOneToOne: false
            referencedRelation: "course_modules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "program_modules_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      program_rating_stats: {
        Row: {
          c1: number | null
          c2: number | null
          c3: number | null
          c4: number | null
          c5: number | null
          programa_id: string | null
          promedio: number | null
          total: number | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "program_reviews_programa_id_fkey"
            columns: ["programa_id"]
            isOneToOne: false
            referencedRelation: "programs"
            referencedColumns: ["id"]
          },
        ]
      }
      teachers_public: {
        Row: {
          apellido: string | null
          avatar_url: string | null
          biografia: string | null
          especialidad: string | null
          id: string | null
          linkedin_url: string | null
          nombre: string | null
          orden: number | null
          titulo: string | null
          visible: boolean | null
        }
        ComputedFields: never
        Relationships: []
      }
      zoom_meetings_student: {
        Row: {
          cohort_id: string | null
          cohort_nombre: string | null
          created_at: string | null
          docente_nombre: string | null
          duration_min: number | null
          id: string | null
          modulo_id: string | null
          programa_id: string | null
          recording_duration_min: number | null
          recording_share_url: string | null
          start_at: string | null
          status: string | null
          titulo: string | null
          updated_at: string | null
          zoom_meeting_id: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "zoom_meetings_cohort_id_fkey"
            columns: ["cohort_id"]
            isOneToOne: false
            referencedRelation: "program_cohorts"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      account_is_active: { Args: { _user_id?: string }; Returns: boolean }
      audit_attach_context: {
        Args: { _ip: string; _ua: string; _user_id: string }
        Returns: undefined
      }
      audit_entidad_es: { Args: { _e: string }; Returns: string }
      audit_resolve_actor: {
        Args: { _uid?: string }
        Returns: {
          actor_email: string
          actor_id: string
          actor_nombre: string
          actor_rol: string
        }[]
      }
      audit_trunc: { Args: { v: Json }; Returns: Json }
      can_review_program: {
        Args: { _programa_id: string; _user_id: string }
        Returns: boolean
      }
      can_upload_community_image: {
        Args: { _object_name: string }
        Returns: boolean
      }
      cohort_access_open: {
        Args: { _programa_id: string; _user_id?: string }
        Returns: boolean
      }
      cohorte_dias_gracia: { Args: Record<PropertyKey, never>; Returns: number }
      cohorte_ultimo_dia_acceso: {
        Args: { _fecha_fin: string }
        Returns: string
      }
      content_access_allowed: { Args: { _user_id?: string }; Returns: boolean }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      email_registrado: { Args: { p_email: string }; Returns: boolean }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      enrollment_only_contact_change: {
        Args: {
          _estado: string
          _fecha_completado: string
          _fecha_inscripcion: string
          _fecha_vencimiento: string
          _id: string
          _pago_id: string
          _programa_id: string
          _progreso: number
          _user_id: string
        }
        Returns: boolean
      }
      enrollment_plan_version: {
        Args: { _enrollment_id: string }
        Returns: number
      }
      gen_verification_code: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      get_assessment_questions_for_staff: {
        Args: { _assessment_id: string }
        Returns: {
          assessment_id: string
          enunciado: string
          id: string
          opciones: Json
          orden: number
          puntaje: number
          respuesta_correcta: string
          tipo: string
        }[]
      }
      get_assessment_questions_for_student: {
        Args: { _assessment_id: string }
        Returns: {
          assessment_id: string
          enunciado: string
          id: string
          opciones: Json
          orden: number
          puntaje: number
          tipo: string
        }[]
      }
      get_latest_public_reviews: {
        Args: { _limit?: number }
        Returns: {
          autor: string
          comentario: string
          created_at: string
          id: string
          pais: string
          programa_titulo: string
          rating: number
        }[]
      }
      get_program_reviews: {
        Args: { _limit?: number; _offset?: number; _programa_id: string }
        Returns: {
          autor: string
          comentario: string
          created_at: string
          id: string
          rating: number
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      hoy_rd: { Args: Record<PropertyKey, never>; Returns: string }
      is_module_available_for_user: {
        Args: { _modulo_id: string; _user_id: string }
        Returns: boolean
      }
      is_teacher_of_cohort: { Args: { _cohort_id: string }; Returns: boolean }
      is_teacher_of_program: {
        Args: { _programa_id: string }
        Returns: boolean
      }
      leccion_visible_para_plan: {
        Args: { _modulo_id: string; _plan: number }
        Returns: boolean
      }
      library_increment_downloads: { Args: { _id: string }; Returns: undefined }
      log_activity: {
        Args: {
          _accion: string
          _detalle?: Json
          _entidad?: string
          _entidad_id?: string
          _etiqueta?: string
          _programa_id?: string
        }
        Returns: undefined
      }
      mi_acceso_cohortes: {
        Args: Record<PropertyKey, never>
        Returns: {
          abierto: boolean
          cohorte: string
          fecha_fin: string
          programa_id: string
          ultimo_dia_acceso: string
        }[]
      }
      mora_evaluar: {
        Args: { _hoy?: string; _user?: string }
        Returns: {
          acuerdo_id: string | null
          aviso_hoy: string | null
          aviso_ref: string | null
          cuota_antigua_ref: string | null
          cuota_antigua_saldo: number | null
          cuota_antigua_venc: string | null
          cuotas_vencidas: number
          datos_frescos: boolean
          datos_sync_at: string | null
          deberia_restringir: boolean
          dias_mora: number
          etapa: string
          evaluado_at: string
          monto_vencido: number
          previo_ref: string | null
          proxima_ref: string | null
          proxima_saldo: number | null
          proxima_venc: string | null
          restringido: boolean
          restringido_desde: string | null
          user_id: string
        }[]
        SetofOptions: {
          from: "*"
          to: "mora_estado"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      mora_hoy: { Args: Record<PropertyKey, never>; Returns: string }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      my_teacher_programs: {
        Args: Record<PropertyKey, never>
        Returns: {
          is_owner: boolean
          programa_id: string
        }[]
      }
      proximas_cohortes: {
        Args: Record<PropertyKey, never>
        Returns: {
          cupo_maximo: number
          fecha_inicio: string
          horario: string
          modalidad: string
          programa_id: string
        }[]
      }
      publicar_community_posts_pendientes: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      submit_assessment: {
        Args: { _assessment_id: string; _respuestas: Json }
        Returns: {
          auto_calificado: boolean
          porcentaje: number
          puntaje_maximo: number
          puntaje_obtenido: number
          submission_id: string
        }[]
      }
      validate_coupon: {
        Args: { _codigo: string }
        Returns: {
          porcentaje_descuento: number
          valid: boolean
        }[]
      }
      verify_certificate: {
        Args: { _code: string }
        Returns: {
          estado: string
          fecha_emision: string
          numero_certificado: string
          programa_duracion_horas: number
          programa_tipo: string
          programa_titulo: string
          student_name: string
          verification_code: string
        }[]
      }
    }
    Enums: {
      app_role: "admin" | "docente" | "estudiante"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "docente", "estudiante"],
    },
  },
} as const
