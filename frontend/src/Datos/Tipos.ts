export type Autor = {
  nombre: string;
  foto: string;
};

export type genero = {
  nombre: string;
  subjectKey: string | null;
};

export type LibroResumenDTO = {
  idObra: string;
  idEdicion: string;
  titulo: string;
  autor: string;
  cover: string;
};

export type LibroResumenDTOPaginado = {
  libros: LibroResumenDTO[];
  totalResultados: number;
};

export type ListaResumenDTO = {
  id: number;
  nombre: string;
  contieneLibro: boolean;
};

export type LibroListaDTO = {
  idLista: ListaResumenDTO["id"];
  detalleLibro: DetalleLibroDTO;
};

export type ListaCompletaDTO = {
  id: number;
  nombre: string;
  descripcion: string;
  fechaCreacion: string;
  libros: DetalleLibroDTO[];
};

export type DetallesExtra = {
  fechaPublicacion: string | null;
  numeroPaginas: number | null;
  descripcion: string | null;
  estado: EstadoLibro | null;
  fechaIncorporacion: string | null;
  puntuacion: number | null;
};

export type EstadoLibro = "Quiero leer" | "Leyendo" | "Terminado";

export type FiltroEstado = EstadoLibro | "Todos";

export type DetalleLibroDTO = LibroResumenDTO & DetallesExtra;

export type LibroColeccionDTO = {
  idObra: string;
  idEdicion: string;
  titulo: string;
  autor: string;
  cover: string;
  cantidad: number;
  puntuacion: number;
};

export const estadosLibro: FiltroEstado[] = [
  "Todos",
  "Quiero leer",
  "Leyendo",
  "Terminado",
];

export type tipoOrdenacion =
  | "FechaIncorporacion"
  | "FechaPublicacion"
  | "Autor"
  | "Puntuacion"
  | "Titulo";

export type DetalleLibroDTOPaginado = {
  contenido: DetalleLibroDTO[];
  numeroPagina: number;
  ultima: boolean;
};

export type ListaCompletaDTOPaginado = {
  contenido: ListaCompletaDTO[];
  numeroPagina: number;
  ultimaPagina: boolean;
};

export type ListaLibrosDTOPaginado = {
  contenido: ListaCompletaDTO;
  numeroPagina: number;
  ultimaPagina: boolean;
};

export type FiltrosReviews =
  | "Más recientes"
  | "Más antiguos"
  | "Más valorados"
  | "Mejor puntuación";

export type ReviewDTO = {
  id: number;
  nombreUsuario: string;
  nombre: string;
  imagenPerfil: string | null;
  texto: string | null;
  puntuacion: number | null;
  fechaCreacion: string;
  fechaActualizacion: string | null;
  numeroLikes: number;
  usuarioLike: boolean;
};

export type ReviewDTOPaginado = {
  miReview: ReviewDTO | null;
  contenido: ReviewDTO[];
  numeroPagina: number;
  ultimaPagina: boolean;
};

export type ReviewUsuarioDTO = {
  id: number;
  puntuacion: number | null;
  texto: string | null;
  fechaCreacion: string;
  numeroLikes: number;
  libro: LibroResumenDTO;
};
export type ReviewUsuarioDTOPaginado = {
  contenido: ReviewUsuarioDTO[];
  numeroPagina: number;
  ultimaPagina: boolean;
};

export type ColeccionesInicioDTO = {
  masPopulares: LibroColeccionDTO[];
  mejorValorados: LibroColeccionDTO[];
  masLeidos: LibroColeccionDTO[];
};

export type FiltroPeriodos =
  | "Ultimo mes"
  | "3 meses"
  | "1 año"
  | "Desde siempre";

export type ColeccionDTO = {
  idLibro: number;
  idObra: string;
  idEdicion: string;
  titulo: string;
  autor: string;
  cover: string;
  descripcion: string | null;
  fechaPublicacion: string | null;
  numeroPaginas: number | null;

  fechaIncorporacion: string | null;
  estadoUsuario: EstadoLibro | null;

  cantidadBiblioteca: number | null;
  cantidadTerminado: number | null;
  puntuacion: number | null;
};

export type ColeccionDTOPaginado = {
  contenido: ColeccionDTO[];
  numeroPagina: number;
  ultimaPagina: boolean;
};

export type UsuarioInfoDTO = {
  nombre: string;
  descripcion: string;
  imagenPerfil: string | null;
};

export type DatosActualizarPerfil = {
  nombre: string;
  descripcion: string;
  imagenPerfil: File | null;
};

export type PerfilCompletoDTO = UsuarioInfoDTO & {
  nombreUsuario: string;
  fechaRegistro: string;
  quieroLeer: number;
  leyendo: number;
  terminados: number;
  numeroSeguidores: number;
  numeroSiguiendo: number;
  userFollow: boolean;
};

export type UsuarioSeguimientoDTO = {
  nombre: string;
  nombreUsuario: string;
  imagenPerfil: string | null;
  userFollow: boolean;
};

export type UsuarioSeguimientoDTOPaginado = {
  contenido: UsuarioSeguimientoDTO[];
  numeroPagina: number;
  ultimaPagina: boolean;
};

export type ActividadDTO = {
  id: number;
  nombre: string;
  nombreUsuario: string;
  imagenPerfil: string;
  idEdicion: string;
  cover: string;
  titulo: string;
  autor: string;
  tipoActividad: "nuevoEstado" | "nuevaReview";
  estado: string;
  puntuacion: number;
  textoReview: string;
  fechaActividad: string;
};
export type ActividadDTOPaginado = {
  contenido: ActividadDTO[];
  numeroPagina: number;
  ultimaPagina: boolean;
};

export type ErrorCampoDTO = {
  campo: string;
  mensaje: string;
};

export type ErrorRespuestaDTO = {
  mensaje: string;
  errores: ErrorCampoDTO[];
};

export type ListaDTO = {
  nombre: string;
  descripcion: string;
};

export type ReviewPopular = {
  idReview: number;
  idObra: string;
  idEdicion: string | null;
  tituloLibro: string;
  fechaPublicacion: string | null;
  coverLibro: string | null;
  nombreUsuario: string;
  imagenPerfil: string | null;
  puntuacion: number;
  texto: string;
  totalLikes: number;
};

export type ReviewPopularDTOPaginado = {
  contenido: ReviewPopular[];
  numeroPagina: number;
  ultimaPagina: boolean;
};

export type UsuarioPopularDTO = {
  nombreUsuario: string;
  nombre: string;
  imagenPerfil: string;
  totalLibros: number;
  totalReviews: number;
  totalSeguidores?: number;
};

export type UsuarioPopularDTOPaginado = {
  contenido: UsuarioPopularDTO[];
  paginaActual: number;
  ultimaPagina: boolean;
};
