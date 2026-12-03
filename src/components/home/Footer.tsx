import React from 'react';
import { Button, Input, Separator } from '@blinkdotnew/ui';
import { Cpu, ShieldAlert } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border/50 pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 group">
              <div className="bg-primary/20 p-2 rounded-lg">
                <Cpu className="h-6 w-6 text-primary" />
              </div>
              <span className="text-xl font-bold tracking-tighter text-foreground">
                Club de <span className="text-secondary">Crecimiento</span> USTD
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Una comunidad privada para explorar oportunidades de inversión en la economía real con información clara y foco en los riesgos.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6">Plataforma</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><a href="/#propuesta" className="hover:text-primary transition-colors">La propuesta</a></li>
              <li><a href="/#como-funciona" className="hover:text-primary transition-colors">Cómo funciona</a></li>
              <li><a href="/invertir" className="hover:text-primary transition-colors">Membresía</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Legal & Soporte</h4>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li><span>Información del club</span></li>
              <li><a href="/#riesgos" className="hover:text-primary transition-colors">Aviso de riesgo</a></li>
            </ul>
          </div>

          <div className="flex flex-col gap-6">
            <h4 className="font-bold">Conocé el club</h4>
            <p className="text-muted-foreground text-sm">
              Sumate gratis para recibir novedades y presentaciones de oportunidades seleccionadas.
            </p>
            <Button variant="default" asChild><a href="/invertir">Quiero ser Miembro gratis</a></Button>
          </div>
        </div>

        <Separator className="bg-border/50 mb-10" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Club de Crecimiento USTD. Toda inversión implica riesgo, incluida la posible pérdida total del capital. Este material es informativo y no constituye asesoramiento financiero, legal ni impositivo.
          </p>
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1"><ShieldAlert className="h-3 w-3" /> No hay rentabilidad garantizada</span>
            <span>USDC como moneda operativa</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
