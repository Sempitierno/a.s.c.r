"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth-context"
import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { MOCK_APORTADORES, MOCK_RESIDENTES, MOCK_INSUMOS, formatCurrency } from "@/lib/mock-data"
import { FileText, Download } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function InformesPage() {
  const { user, isAuthenticated } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!isAuthenticated || user?.role !== "Supervisor") {
      router.push("/auth/login")
    }
  }, [user, isAuthenticated, router])

  if (!user) return null

  const ingresosMensuales = MOCK_APORTADORES.reduce((sum, a) => sum + a.mandato.monto, 0)
  const totalHistorico = MOCK_APORTADORES.reduce(
    (sum, a) => sum + a.aportes.filter((ap) => ap.estado === "Procesado").reduce((s, ap) => s + ap.monto, 0),
    0,
  )
  const residentesActivos = MOCK_RESIDENTES.filter((r) => r.activo).length

  return (
    <DashboardLayout title="Informes y Reportes">
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Informe de Ingresos y Egresos</CardTitle>
            <CardDescription>Resumen financiero de la fundación</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Ingresos Mensuales</h4>
                <p className="text-2xl font-bold text-green-600">{formatCurrency(ingresosMensuales)}</p>
                <p className="text-xs text-muted-foreground mt-1">De {MOCK_APORTADORES.length} aportadores activos</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Total Histórico</h4>
                <p className="text-2xl font-bold">{formatCurrency(totalHistorico)}</p>
                <p className="text-xs text-muted-foreground mt-1">Todos los aportes procesados</p>
              </div>
            </div>
            <Button variant="outline" className="w-full bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Descargar Informe Financiero (PDF)
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informe de Residentes</CardTitle>
            <CardDescription>Estadísticas de ocupación y cuidados</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Residentes Activos</h4>
                <p className="text-3xl font-bold">{residentesActivos}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Capacidad Total</h4>
                <p className="text-3xl font-bold">20</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Ocupación</h4>
                <p className="text-3xl font-bold">{Math.round((residentesActivos / 20) * 100)}%</p>
              </div>
            </div>
            <Button variant="outline" className="w-full bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Descargar Informe de Residentes (PDF)
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Informe de Insumos</CardTitle>
            <CardDescription>Estado del inventario y alertas</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Total Insumos</h4>
                <p className="text-3xl font-bold">{MOCK_INSUMOS.length}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Stock Bajo</h4>
                <p className="text-3xl font-bold text-destructive">
                  {MOCK_INSUMOS.filter((i) => i.stock < i.stockMinimo).length}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Stock Adecuado</h4>
                <p className="text-3xl font-bold text-green-600">
                  {MOCK_INSUMOS.filter((i) => i.stock >= i.stockMinimo).length}
                </p>
              </div>
            </div>
            <Button variant="outline" className="w-full bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Descargar Informe de Insumos (PDF)
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Información para Aportadores</CardTitle>
            <CardDescription>Transparencia en el uso de recursos</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              Los recursos aportados por nuestros colaboradores se utilizan para:
            </p>
            <ul className="text-sm space-y-2 list-disc list-inside">
              <li>Alimentación diaria de {residentesActivos} residentes</li>
              <li>Suministro de medicamentos y atención médica continua</li>
              <li>Mantención de infraestructura y servicios básicos</li>
              <li>Pago de personal médico y de apoyo calificado</li>
            </ul>
            <Button variant="outline" className="w-full bg-transparent">
              <FileText className="h-4 w-4 mr-2" />
              Generar Informe Público para Aportadores
            </Button>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
