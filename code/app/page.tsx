"use client"

import { useState } from "react"
import { Menu, X, MapPin, Zap, Users, Target, ArrowRight } from "lucide-react"

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("inicio")

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId)
    setMenuOpen(false)
    const element = document.getElementById(sectionId)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background text-foreground scroll-smooth">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg hidden sm:inline">Conectividad Rural</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-8">
            {["inicio", "problema", "investigacion", "solucion", "resultados"].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item)}
                className={`text-sm font-medium transition-colors capitalize ${
                  activeSection === item ? "text-primary" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {item === "inicio"
                  ? "Inicio"
                  : item === "problema"
                    ? "Problema"
                    : item === "investigacion"
                      ? "Investigación"
                      : item === "solucion"
                        ? "Solución"
                        : "Resultados"}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-border">
            <div className="px-4 py-4 space-y-3">
              {["inicio", "problema", "investigacion", "solucion", "resultados"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left text-sm font-medium text-muted-foreground hover:text-foreground capitalize py-2"
                >
                  {item === "inicio"
                    ? "Inicio"
                    : item === "problema"
                      ? "Problema"
                      : item === "investigacion"
                        ? "Investigación"
                        : item === "solucion"
                          ? "Solución"
                          : "Resultados"}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="inicio" className="relative py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-secondary/10 rounded-full">
            <span className="text-secondary font-semibold text-sm">Proyecto de Investigación 2024</span>
          </div>

          <h1 className="section-title mb-6 text-4xl md:text-5xl">
            Conectividad en Zonas Rurales de <span className="text-primary">Norte de Santander</span>
          </h1>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Investigación integral sobre estrategias innovadoras para cerrar la brecha digital en comunidades rurales
            colombianas mediante soluciones híbridas satelitales e inalámbricas.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection("investigacion")}
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity inline-flex items-center justify-center gap-2"
            >
              Explorar Investigación
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => scrollToSection("resultados")}
              className="px-8 py-3 border border-border rounded-lg font-semibold hover:bg-muted transition-colors"
            >
              Ver Resultados
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { number: "22.7%", label: "Población sin acceso a internet" },
            { number: "70%+", label: "En zonas rurales" },
            { number: "6", label: "Municipios estudiados" },
            { number: "5", label: "Meses de investigación" },
          ].map((stat, idx) => (
            <div key={idx} className="stat-card text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Problema Section */}
      <section id="problema" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-8">Contexto del Problema</h2>

          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              En las zonas rurales de Norte de Santander existen limitaciones severas en infraestructura tecnológica,
              derivadas de la falta de inversión estatal, dificultades geográficas y restricciones de movilidad.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: MapPin,
                  title: "Brecha Geográfica",
                  desc: "Terreno montañoso que limita la instalación de infraestructura",
                },
                {
                  icon: Zap,
                  title: "Déficit de Infraestructura",
                  desc: "Falta de inversión en tecnología de telecomunicaciones",
                },
                {
                  icon: Users,
                  title: "Impacto Social",
                  desc: "Acceso limitado a educación, salud y oportunidades económicas",
                },
              ].map((item, idx) => {
                const Icon = item.icon
                return (
                  <div key={idx} className="stat-card">
                    <Icon className="w-8 h-8 text-primary mb-4" />
                    <h3 className="font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                )
              })}
            </div>

            <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-6 mt-8">
              <h3 className="font-semibold mb-3 flex items-center gap-2">
                <span className="w-2 h-2 bg-secondary rounded-full"></span>
                Municipios Afectados
              </h3>
              <p className="text-sm text-muted-foreground">
                El Tarra, Teorama, Convención, Hacarí, San Calixto y Sardinata presentan señales móviles inestables o
                ausencia total de cobertura 4G.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Investigación Section */}
      <section id="investigacion" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-8">Pruebas Piloto e Investigación</h2>

          <div className="space-y-8">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Durante la fase de planeación se llevaron a cabo pruebas preliminares combinando simulaciones controladas
              y observaciones reales en zonas rurales de Sardinata y Bochalema.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  metric: "18 Mbps",
                  label: "Velocidad de descarga promedio",
                },
                {
                  metric: "6 Mbps",
                  label: "Velocidad de subida",
                },
                {
                  metric: "120 ms",
                  label: "Latencia",
                },
                {
                  metric: "400-500 m",
                  label: "Rango de cobertura Wi-Fi",
                },
              ].map((item, idx) => (
                <div key={idx} className="stat-card border-l-4 border-l-primary">
                  <div className="text-2xl font-bold text-primary mb-2">{item.metric}</div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                </div>
              ))}
            </div>

            <div className="bg-accent/10 rounded-lg p-6 border border-accent/20">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                Validaciones Energéticas
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                Los equipos mantuvieron operatividad continua durante 3 a 5 horas con fuentes solares básicas,
                demostrando viabilidad sostenible en entornos rurales.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hallazgos Section */}
      <section id="hallazgos" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-8">Principales Hallazgos</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                title: "Redundancia Tecnológica",
                desc: "Uso combinado de señal satelital e inalámbrica garantiza conectividad mínima ante fallas",
              },
              {
                title: "Sostenibilidad Energética",
                desc: "Funcionamiento estable con energía solar doméstica sin infraestructura compleja",
              },
              {
                title: "Estabilidad de Conexión",
                desc: "Conexión continua sin cortes importantes durante pruebas de medición",
              },
              {
                title: "Aplicabilidad Rural",
                desc: "Modelo adaptable a comunidades con baja infraestructura tecnológica",
              },
              {
                title: "Viabilidad Social",
                desc: "Alta disposición comunitaria a participar en procesos de conectividad colaborativa",
              },
              {
                title: "Escalabilidad Técnica",
                desc: "Replicación gradual sin requerir infraestructura compleja ni inversión elevada",
              },
            ].map((hallazgo, idx) => (
              <div key={idx} className="stat-card hover:border-l-4 hover:border-l-primary transition-all">
                <h3 className="font-semibold mb-2 text-primary">{hallazgo.title}</h3>
                <p className="text-sm text-muted-foreground">{hallazgo.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solución Section */}
      <section id="solucion" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-8">Solución: Modelo Híbrido de Conectividad</h2>

          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Propuesta basada en la integración de tres tecnologías complementarias para garantizar conectividad
              resiliente y sostenible en zonas rurales.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Tecnología Satelital",
                  points: ["Cobertura ilimitada", "Independiente de infraestructura terrestre", "Conexión garantizada"],
                },
                {
                  title: "Red Inalámbrica",
                  points: ["Bajo costo operativo", "Fácil instalación local", "Alcance de 400-500m"],
                },
                {
                  title: "Energía Solar",
                  points: ["Sostenibilidad ambiental", "Operación 3-5 horas", "Bajo mantenimiento"],
                },
              ].map((tech, idx) => (
                <div key={idx} className="stat-card border-t-4 border-t-primary">
                  <h3 className="font-semibold mb-4">{tech.title}</h3>
                  <ul className="space-y-2">
                    {tech.points.map((point, pidx) => (
                      <li key={pidx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="text-primary mt-1">✓</span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MVP y Requerimientos */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-8">Producto Mínimo Viable (MVP)</h2>

          <div className="space-y-6">
            <p className="text-lg text-muted-foreground leading-relaxed">
              Implementación piloto en un municipio con enfoque en validación técnica, capacitación comunitaria y
              documentación de políticas públicas.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Red híbrida inalámbrica-satelital en municipio piloto",
                "Capacitación técnica a 5+ líderes comunitarios",
                "Plataforma de monitoreo comunitario",
                "Validación mediante pruebas en comunidades rurales",
                "Recopilación de retroalimentación de usuarios",
                "Propuesta de escalabilidad a más municipios",
              ].map((req, idx) => (
                <div key={idx} className="flex items-start gap-3 p-4 bg-primary/5 rounded-lg">
                  <Target className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{req}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cronograma */}
      <section className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 bg-muted/20">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-8">Plan de Sprints</h2>

          <div className="space-y-4">
            {[
              {
                sprint: "Sprint 1 (2 meses)",
                activities: "Análisis de contexto, entrevistas y observación en comunidades rurales",
              },
              {
                sprint: "Sprint 2 (3 meses)",
                activities: "Diseño y simulación de red híbrida, definición de historias de usuario",
              },
              {
                sprint: "Sprint 3 (2 meses)",
                activities: "Implementación piloto en municipio, pruebas iniciales de conectividad",
              },
              {
                sprint: "Sprint 4 (8 meses)",
                activities: "Capacitación comunitaria, talleres con SENA y validación del prototipo",
              },
              {
                sprint: "Sprint 5 (3 meses)",
                activities: "Ajustes del modelo, retroalimentación y propuesta de escalabilidad",
              },
            ].map((item, idx) => (
              <div key={idx} className="stat-card border-l-4 border-l-secondary">
                <div className="font-semibold text-primary mb-2">{item.sprint}</div>
                <p className="text-sm text-muted-foreground">{item.activities}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Conclusión */}
      <section id="resultados" className="py-20 md:py-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="section-title mb-8">Conclusiones y Perspectivas</h2>

          <div className="space-y-6">
            <div className="prose prose-invert max-w-none">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Este proyecto de investigación demuestra que la brecha digital sigue siendo uno de los principales retos
                para el desarrollo social, educativo y económico de Norte de Santander. Sin embargo, también evidencia
                que{" "}
                <span className="text-primary font-semibold">
                  es posible construir soluciones reales de conectividad rural
                </span>{" "}
                mediante innovación tecnológica, energía renovable y gestión comunitaria.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Las pruebas preliminares realizadas demostraron que el modelo híbrido propuesto es técnica, energética y
                socialmente viable. La identificación de una alta aceptación comunitaria refuerza la importancia de
                incluir a las comunidades en la planificación y mantenimiento del sistema, lo que reduce costos
                operativos y garantiza apropiación tecnológica a largo plazo.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Esta investigación constituye una base sólida para continuar hacia una fase piloto ampliada en campo,
                donde se validen los resultados en condiciones reales y se optimicen los parámetros técnicos del
                sistema. De esta manera, Norte de Santander puede convertirse en un referente regional de conectividad
                rural sostenible, impulsando la inclusión digital y el desarrollo equitativo.
              </p>
            </div>

            <div className="gradient-primary text-primary-foreground rounded-lg p-8 text-center">
              <p className="text-xl font-semibold mb-2">Visión a Futuro</p>
              <p className="text-sm opacity-90">
                Transformar las comunidades rurales más aisladas mediante conectividad digital accesible, sostenible e
                inclusiva.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 sm:px-6 lg:px-8 border-t border-border bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-semibold mb-4">Proyecto</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button onClick={() => scrollToSection("inicio")} className="hover:text-foreground transition">
                    Inicio
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("problema")} className="hover:text-foreground transition">
                    Problema
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("investigacion")} className="hover:text-foreground transition">
                    Investigación
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Soluciones</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <button onClick={() => scrollToSection("solucion")} className="hover:text-foreground transition">
                    Modelo Híbrido
                  </button>
                </li>
                <li>
                  <button onClick={() => scrollToSection("hallazgos")} className="hover:text-foreground transition">
                    Hallazgos
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Información</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Versión: 1.0</li>
                <li>Metodología: Scrum</li>
                <li>Ubicación: Colombia</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-4">Contacto</h3>
              <p className="text-sm text-muted-foreground">
                Para más información sobre este proyecto de investigación, contáctenos.
              </p>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>© 2025 Conectividad Rural - Norte de Santander</p>
            <p>Proyecto de Investigación con Metodología Scrum</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
