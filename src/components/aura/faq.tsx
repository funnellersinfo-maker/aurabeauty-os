"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useI18nStore } from "@/lib/stores/i18n";
import { SectionHeading } from "./section-heading";
import { LifeBuoy } from "lucide-react";

const FAQS_ES = [
  {
    q: "¿Cómo hago una reserva?",
    a: "Es muy sencillo: presiona el botón «Reservar Ahora», elige el servicio, la sucursal, la especialista, la fecha y hora. Al finalizar recibirás un enlace de WhatsApp para confirmar tu cita con nosotras.",
  },
  {
    q: "¿Necesito confirmar mi cita?",
    a: "Sí. La plataforma genera una pre-reserva y te conecta por WhatsApp para que confirmemos disponibilidad y detalles. Así garantizamos una atención personalizada.",
  },
  {
    q: "¿Cuánto tiempo antes debo llegar?",
    a: "Te recomendamos llegar 5-10 minutos antes de tu cita para completar el formulario de tu cliente y relajarte antes del tratamiento.",
  },
  {
    q: "¿Cuál es la política de cancelación?",
    a: "Puedes cancelar o reprogramar hasta 4 horas antes de tu cita sin costo. Te pedimos avisarnos por WhatsApp lo antes posible.",
  },
  {
    q: "¿Aceptan diferentes métodos de pago?",
    a: "Sí. Aceptamos efectivo, tarjetas débito y crédito, transferencias y Nequi. Los paquetes y membresías se pueden pagar en cuotas.",
  },
  {
    q: "¿Los productos que usan son seguros?",
    a: "Absolutamente. Trabajamos únicamente con marcas premium certificadas y seguimos protocolos estrictos de bioseguridad en cada tratamiento.",
  },
  {
    q: "¿Tienen paquetes o membresías?",
    a: "Sí. Ofrecemos paquetes de 5 y 10 sesiones con ahorros hasta del 23%, y una membresía mensual con tratamientos ilimitados. Consulta la sección de paquetes.",
  },
  {
    q: "¿Atienden los fines de semana?",
    a: "Sí. Atendemos de lunes a sábado y algunos domingos con horario reducido. Revisa los horarios de cada sucursal en el footer.",
  },
];

const FAQS_EN = [
  {
    q: "How do I make a booking?",
    a: "It's very simple: press the \"Book Now\" button, choose the service, branch, specialist, date and time. At the end you'll receive a WhatsApp link to confirm your appointment with us.",
  },
  {
    q: "Do I need to confirm my appointment?",
    a: "Yes. The platform generates a pre-booking and connects you via WhatsApp so we can confirm availability and details. This ensures personalized attention.",
  },
  {
    q: "How early should I arrive?",
    a: "We recommend arriving 5-10 minutes before your appointment to complete your client form and relax before the treatment.",
  },
  {
    q: "What is the cancellation policy?",
    a: "You can cancel or reschedule up to 4 hours before your appointment at no cost. Please let us know via WhatsApp as early as possible.",
  },
  {
    q: "Do you accept different payment methods?",
    a: "Yes. We accept cash, debit and credit cards, transfers and Nequi. Packages and memberships can be paid in installments.",
  },
  {
    q: "Are the products you use safe?",
    a: "Absolutely. We only work with certified premium brands and follow strict biosafety protocols in every treatment.",
  },
  {
    q: "Do you have packages or memberships?",
    a: "Yes. We offer 5 and 10-session packages with savings up to 23%, and a monthly membership with unlimited treatments. Check the packages section.",
  },
  {
    q: "Are you open on weekends?",
    a: "Yes. We're open Monday to Saturday and some Sundays with reduced hours. Check each branch's hours in the footer.",
  },
];

export function FAQ() {
  const t = useI18nStore((s) => s.t);
  const lang = useI18nStore((s) => s.lang);
  const faqs = lang === "es" ? FAQS_ES : FAQS_EN;

  return (
    <section id="faq" className="relative py-20 sm:py-28 scroll-mt-20">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={"nav.faq" as any}
          title={t("faq.title")}
          subtitle="faq.subtitle"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((f, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-border/50 rounded-2xl px-5 bg-card/50 backdrop-blur data-[state=open]:border-primary/30 data-[state=open]:aura-card-glow transition-all"
              >
                <AccordionTrigger className="text-left text-base font-semibold hover:no-underline py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <div className="mt-10 text-center">
          <p className="text-sm text-muted-foreground inline-flex items-center gap-2">
            <LifeBuoy className="h-4 w-4 text-primary" />
            {lang === "es"
              ? "¿Tienes más preguntas? Escríbenos por WhatsApp"
              : "More questions? Message us on WhatsApp"}
          </p>
        </div>
      </div>
    </section>
  );
}
