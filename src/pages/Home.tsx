import React from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, BookOpen, CalendarDays, FileText, Handshake, ShieldAlert, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const benefits = [
  { icon: CalendarDays, title: 'Acceso anticipado', text: 'Conocé primero las oportunidades seleccionadas para la comunidad.' },
  { icon: FileText, title: 'Información clara', text: 'Revisá modelo, riesgos, plazos y condiciones antes de evaluar cada proyecto.' },
  { icon: Users, title: 'Comunidad privada', text: 'Conectá con inversores interesados en la economía real y negocios en crecimiento.' },
  { icon: Handshake, title: 'Encuentros con proyectos', text: 'Participá de presentaciones y reuniones con los equipos cuando estén disponibles.' },
];

const steps = [
  ['01', 'Sumate gratis', 'Registrate como Miembro y recibí novedades del club.'],
  ['02', 'Conocé cada oportunidad', 'Accedé a dossiers con documentación, riesgos y condiciones.'],
  ['03', 'Decidí con información', 'Cada inversión se evalúa por separado y sujeta a sus propios términos.'],
];

export function Home() {
  return (
    <main className="overflow-hidden">
      <section id="inicio" className="relative px-5 pb-24 pt-36 md:pb-32 md:pt-48">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_22%,hsl(var(--primary)/.19),transparent_38%),radial-gradient(ellipse_at_12%_80%,hsl(var(--secondary)/.1),transparent_34%)]" />
        <div className="container mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.08fr_.92fr]">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <span className="inline-flex rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-xs font-semibold uppercase tracking-[.18em] text-primary">Inversión en la economía real</span>
            <h1 className="max-w-3xl text-5xl font-bold leading-[1.04] tracking-[-.05em] md:text-7xl">Club de <span className="text-primary">Crecimiento USTD</span></h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground md:text-xl">Accedé antes que nadie a oportunidades de inversión en activos reales, negocios en crecimiento y proyectos con potencial de tokenización.</p>
            <p className="max-w-xl text-sm leading-6 text-muted-foreground">Un club privado que selecciona y presenta proyectos con información clara para que puedas analizarlos a tu ritmo.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/invertir" className="inline-flex h-14 items-center justify-center gap-3 rounded-xl bg-primary px-7 font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:-translate-y-0.5 hover:shadow-xl">Quiero ser Miembro gratis <ArrowRight className="h-4 w-4" /></Link>
              <a href="#como-funciona" className="inline-flex h-14 items-center justify-center rounded-xl border border-border bg-card/60 px-7 font-medium transition hover:border-primary/50">Conocer el club</a>
            </div>
            <p className="text-xs text-muted-foreground">Sin token propio al inicio. USDC como moneda operativa.</p>
          </motion.div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-8 rounded-[3rem] bg-primary/10 blur-3xl" />
            <div className="relative rounded-[2rem] border border-border/70 bg-card/75 p-6 shadow-2xl backdrop-blur-xl md:p-8">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div><p className="text-xs uppercase tracking-[.2em] text-muted-foreground">Una oportunidad a la vez</p><h2 className="mt-2 text-2xl font-semibold">Información antes que promesas</h2></div>
                <BookOpen className="h-6 w-6 shrink-0 text-primary" />
              </div>
              {['El proyecto y su equipo', 'Uso de fondos y estructura', 'Plazos, condiciones y riesgos'].map((item, index) => <div key={item} className="mb-3 flex items-center gap-4 rounded-xl border border-border/60 bg-background/60 p-4"><span className="font-mono text-sm text-primary">0{index + 1}</span><span className="text-sm font-medium">{item}</span></div>)}
              <div className="mt-6 rounded-xl border border-secondary/20 bg-secondary/5 p-4 text-sm leading-6 text-muted-foreground">Cada oportunidad se presenta como un proyecto independiente, con documentación y proceso de inversión propios.</div>
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-xl border border-border bg-card px-4 py-3 text-xs font-medium shadow-xl md:-left-8">Comunidad de inversores · Economía real</div>
          </div>
        </div>
      </section>

      <section id="propuesta" className="border-y border-border/60 bg-card/20 px-5 py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl"><p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">La propuesta</p><h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Un espacio para explorar oportunidades con criterio.</h2></div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{benefits.map((benefit, i) => <motion.article key={benefit.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }} className="rounded-2xl border border-border/70 bg-background/70 p-6 transition hover:-translate-y-1 hover:border-primary/40"><benefit.icon className="mb-8 h-6 w-6 text-primary" /><h3 className="mb-2 text-lg font-semibold">{benefit.title}</h3><p className="text-sm leading-6 text-muted-foreground">{benefit.text}</p></motion.article>)}</div>
        </div>
      </section>

      <section id="como-funciona" className="px-5 py-24">
        <div className="container mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Cómo funciona</p>
              <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">Un recorrido claro, desde sumarte hasta evaluar una oportunidad.</h2>
              <p className="mt-5 leading-7 text-muted-foreground">El club conecta a personas interesadas en la economía real con empresas que buscan financiamiento. Seleccionamos y presentamos oportunidades, organizamos la información y facilitamos el diálogo; cada inversión se plantea por separado y requiere su propia estructura, documentación, contrato y proceso de pago.</p>
              <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-5">
                <h3 className="font-semibold">El club facilita el acceso; no garantiza resultados</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">La empresa emisora recibe los fondos conforme a la estructura legal y contractual de cada ronda. No se reciben fondos en nombre del club sin una estructura legal previamente definida. La membresía y cualquier beneficio de acceso no garantizan una inversión ni una rentabilidad.</p>
              </div>
            </div>
            <div className="space-y-4">
              {steps.map(([n, title, text]) => <article key={n} className="flex gap-5 rounded-2xl border border-border/60 bg-card/50 p-5 md:p-6"><span className="font-mono text-sm text-primary">{n}</span><div><h3 className="font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{text}</p></div></article>)}
              <article className="rounded-2xl border border-border/60 bg-card/50 p-5 md:p-6">
                <h3 className="font-semibold">¿Qué ocurre antes de presentar un proyecto?</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Se revisa quién es la empresa emisora, qué activo o negocio respalda la propuesta, para qué se usarían los fondos, cuál es el instrumento, el plazo y las condiciones económicas. El dossier también detalla riesgos, garantías cuando correspondan, documentación legal y el procedimiento de participación.</p>
              </article>
              <article className="rounded-2xl border border-border/60 bg-card/50 p-5 md:p-6">
                <h3 className="font-semibold">Dos formas de participar</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground"><strong>Miembro gratis:</strong> recibe contenido educativo, novedades y acceso a oportunidades abiertas o lista de espera. <strong>Socio:</strong> puede acceder anticipadamente a oportunidades, dossiers completos, reuniones, comunidad privada y actualizaciones, según los beneficios habilitados. Ser Socio no obliga a invertir ni asegura acceso a una ronda determinada.</p>
              </article>
              <article className="rounded-2xl border border-border/60 bg-card/50 p-5 md:p-6">
                <h3 className="font-semibold">Una decisión independiente por oportunidad</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">Si decidís avanzar, primero revisás la documentación y las advertencias, consultás tus dudas y seguís el proceso indicado para ese proyecto. La firma, el pago, la recepción de fondos y el registro de la participación se realizan bajo los términos del emisor y los contratos correspondientes. La moneda operativa prevista es USDC; las condiciones concretas se informarán en cada dossier.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pb-24">
        <div className="container mx-auto max-w-7xl rounded-[2rem] border border-primary/20 bg-primary/5 p-8 md:p-14">
          <div className="grid items-center gap-8 md:grid-cols-[1fr_auto]"><div><p className="text-xs font-semibold uppercase tracking-[.2em] text-primary">Sumate a la comunidad</p><h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">Recibí novedades y acceso a las próximas presentaciones.</h2><p className="mt-4 max-w-xl text-muted-foreground">Convertite en Miembro gratis y conocé el club sin compromiso de inversión.</p></div><Link to="/invertir" className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 font-semibold text-primary-foreground transition hover:-translate-y-0.5">Quiero ser Miembro <ArrowRight className="h-4 w-4" /></Link></div>
        </div>
      </section>

      <section className="border-t border-border/60 bg-card/20 px-5 py-8"><div className="container mx-auto flex max-w-7xl gap-3 text-sm leading-6 text-muted-foreground"><ShieldAlert className="mt-1 h-5 w-5 shrink-0 text-accent" /><p>Toda inversión implica riesgo, incluida la posible pérdida total del capital. La rentabilidad pasada no garantiza resultados futuros. Este contenido es informativo y no constituye asesoramiento financiero, legal ni impositivo. Antes de invertir, revisá la documentación del proyecto y buscá asesoramiento profesional.</p></div></section>
    </main>
  );
}
