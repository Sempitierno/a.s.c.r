// Mock data para el prototipo - simula una base de datos

export type UserRole =
  | "Personal De Alimentación Colectiva"
  | "Personal Medico y Salud"
  | "Supervisor"
  | "Aportador"
  | "Personal de Apoyo"

export interface User {
  id: string
  email: string
  password: string
  name: string
  role: UserRole
}

export interface Residente {
  id: string
  nombre: string
  apellido: string
  rut: string
  fechaNacimiento: string
  fechaIngreso: string
  estadoSalud: string
  alergias: string
  medicamentos: string[]
  cuidadosEspeciales: string
  familiar: {
    nombre: string
    telefono: string
    relacion: string
  }
  activo: boolean
}

export interface Anotacion {
  id: string
  residenteId: string
  fecha: string
  hora: string
  personal: string
  tipo: "Médica" | "Alimentación" | "General" | "Medicamento"
  descripcion: string
}

export interface Aportador {
  id: string
  rut: string
  nombre: string
  email: string
  telefono: string
  mandato: {
    monto: number
    tarjeta: string
    fechaInicio: string
    activo: boolean
  }
  aportes: Array<{
    fecha: string
    monto: number
    estado: "Procesado" | "Pendiente" | "Rechazado"
  }>
}

export interface Insumo {
  id: string
  nombre: string
  categoria: "Medicamento" | "Alimento" | "Higiene" | "Otro"
  stock: number
  stockMinimo: number
  unidad: string
  ultimaCompra: string
}

// Usuarios del sistema
export const MOCK_USERS: User[] = [
  {
    id: "1",
    email: "supervisor@fundacion.cl",
    password: "12345",
    name: "María González",
    role: "Supervisor",
  },
  {
    id: "2",
    email: "medico@fundacion.cl",
    password: "12345",
    name: "Dr. Carlos Pérez",
    role: "Personal Medico y Salud",
  },
  {
    id: "3",
    email: "alimentacion@fundacion.cl",
    password: "12345",
    name: "Ana Martínez",
    role: "Personal De Alimentación Colectiva",
  },
  {
    id: "4",
    email: "aportador@ejemplo.cl",
    password: "12345",
    name: "Juan Silva",
    role: "Aportador",
  },
  {
    id: "5",
    email: "apoyo@fundacion.cl",
    password: "12345",
    name: "Pedro Torres",
    role: "Personal de Apoyo",
  },
]

// Residentes
export const MOCK_RESIDENTES: Residente[] = [
  {
    id: "1",
    nombre: "Roberto",
    apellido: "Sánchez",
    rut: "5.234.567-8",
    fechaNacimiento: "1938-05-15",
    fechaIngreso: "2020-03-10",
    estadoSalud: "Estable - Hipertensión controlada",
    alergias: "Penicilina",
    medicamentos: ["Enalapril 10mg", "Aspirina 100mg"],
    cuidadosEspeciales: "Requiere ayuda para movilizarse",
    familiar: {
      nombre: "Carmen Sánchez",
      telefono: "+56 9 8765 4321",
      relacion: "Hija",
    },
    activo: true,
  },
  {
    id: "2",
    nombre: "Elena",
    apellido: "Rojas",
    rut: "4.987.654-3",
    fechaNacimiento: "1935-11-22",
    fechaIngreso: "2019-08-15",
    estadoSalud: "Delicada - Diabetes tipo 2",
    alergias: "Ninguna",
    medicamentos: ["Metformina 850mg", "Insulina glargina"],
    cuidadosEspeciales: "Dieta sin azúcar, control glucosa 3 veces al día",
    familiar: {
      nombre: "Luis Rojas",
      telefono: "+56 9 7654 3210",
      relacion: "Hijo",
    },
    activo: true,
  },
  {
    id: "3",
    nombre: "Andrés",
    apellido: "Muñoz",
    rut: "6.123.456-7",
    fechaNacimiento: "1942-08-30",
    fechaIngreso: "2021-01-20",
    estadoSalud: "Estable",
    alergias: "Lactosa",
    medicamentos: ["Omeprazol 20mg"],
    cuidadosEspeciales: "Dieta sin lactosa",
    familiar: {
      nombre: "Patricia Muñoz",
      telefono: "+56 9 6543 2109",
      relacion: "Sobrina",
    },
    activo: true,
  },
]

// Anotaciones
export const MOCK_ANOTACIONES: Anotacion[] = [
  {
    id: "1",
    residenteId: "1",
    fecha: "2025-01-20",
    hora: "08:30",
    personal: "Dr. Carlos Pérez",
    tipo: "Medicamento",
    descripcion: "Administración de Enalapril 10mg y Aspirina 100mg",
  },
  {
    id: "2",
    residenteId: "1",
    fecha: "2025-01-20",
    hora: "12:00",
    personal: "Ana Martínez",
    tipo: "Alimentación",
    descripcion: "Almuerzo completo, buena aceptación",
  },
  {
    id: "3",
    residenteId: "2",
    fecha: "2025-01-20",
    hora: "07:00",
    personal: "Dr. Carlos Pérez",
    tipo: "Médica",
    descripcion: "Control glucosa: 120 mg/dL - En rango normal",
  },
]

// Aportadores
export const MOCK_APORTADORES: Aportador[] = [
  {
    id: "1",
    rut: "12.345.678-9",
    nombre: "Juan Silva",
    email: "aportador@ejemplo.cl",
    telefono: "+56 9 8888 8888",
    mandato: {
      monto: 50000,
      tarjeta: "XXXX-XXXX-XXXX-1234",
      fechaInicio: "2024-01-01",
      activo: true,
    },
    aportes: [
      { fecha: "2025-01-01", monto: 50000, estado: "Procesado" },
      { fecha: "2024-12-01", monto: 50000, estado: "Procesado" },
      { fecha: "2024-11-01", monto: 50000, estado: "Procesado" },
    ],
  },
  {
    id: "2",
    rut: "11.222.333-4",
    nombre: "María Torres",
    email: "maria.torres@ejemplo.cl",
    telefono: "+56 9 7777 7777",
    mandato: {
      monto: 30000,
      tarjeta: "XXXX-XXXX-XXXX-5678",
      fechaInicio: "2024-06-01",
      activo: true,
    },
    aportes: [
      { fecha: "2025-01-01", monto: 30000, estado: "Procesado" },
      { fecha: "2024-12-01", monto: 30000, estado: "Procesado" },
    ],
  },
  {
    id: "3",
    rut: "13.444.555-6",
    nombre: "Pedro Gómez",
    email: "pedro.gomez@ejemplo.cl",
    telefono: "+56 9 6666 6666",
    mandato: {
      monto: 100000,
      tarjeta: "XXXX-XXXX-XXXX-9012",
      fechaInicio: "2023-03-01",
      activo: true,
    },
    aportes: [
      { fecha: "2025-01-01", monto: 100000, estado: "Procesado" },
      { fecha: "2024-12-01", monto: 100000, estado: "Procesado" },
      { fecha: "2024-11-01", monto: 100000, estado: "Procesado" },
    ],
  },
]

// Insumos
export const MOCK_INSUMOS: Insumo[] = [
  {
    id: "1",
    nombre: "Enalapril 10mg",
    categoria: "Medicamento",
    stock: 450,
    stockMinimo: 200,
    unidad: "comprimidos",
    ultimaCompra: "2025-01-10",
  },
  {
    id: "2",
    nombre: "Insulina glargina",
    categoria: "Medicamento",
    stock: 15,
    stockMinimo: 10,
    unidad: "frascos",
    ultimaCompra: "2025-01-15",
  },
  {
    id: "3",
    nombre: "Arroz",
    categoria: "Alimento",
    stock: 25,
    stockMinimo: 15,
    unidad: "kg",
    ultimaCompra: "2025-01-18",
  },
  {
    id: "4",
    nombre: "Pañales adulto talla M",
    categoria: "Higiene",
    stock: 120,
    stockMinimo: 50,
    unidad: "unidades",
    ultimaCompra: "2025-01-12",
  },
  {
    id: "5",
    nombre: "Metformina 850mg",
    categoria: "Medicamento",
    stock: 180,
    stockMinimo: 100,
    unidad: "comprimidos",
    ultimaCompra: "2025-01-08",
  },
  {
    id: "6",
    nombre: "Leche sin lactosa",
    categoria: "Alimento",
    stock: 8,
    stockMinimo: 12,
    unidad: "litros",
    ultimaCompra: "2025-01-05",
  },
]

// Funciones de utilidad
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
  }).format(amount)
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("es-CL", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

export function calcularEdad(fechaNacimiento: string): number {
  const hoy = new Date()
  const nacimiento = new Date(fechaNacimiento)
  let edad = hoy.getFullYear() - nacimiento.getFullYear()
  const mes = hoy.getMonth() - nacimiento.getMonth()
  if (mes < 0 || (mes === 0 && hoy.getDate() < nacimiento.getDate())) {
    edad--
  }
  return edad
}
