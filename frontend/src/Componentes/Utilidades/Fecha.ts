const formatoRelativo = new Intl.RelativeTimeFormat("es", {
  numeric: "always",
});

function fechaRelativa(fechaActividad: string): string {
  const fecha = new Date(fechaActividad);

  if (Number.isNaN(fecha.getTime())) {
    return "";
  }

  const ahora = Date.now();
  const diferencia = Math.floor((ahora - fecha.getTime()) / 1000);

  if (diferencia < 0) {
    return "ahora mismo";
  }

  if (diferencia < 60) {
    return "hace unos segundos";
  }

  if (diferencia < 3600) {
    return formatoRelativo.format(-Math.floor(diferencia / 60), "minute");
  }

  if (diferencia < 86400) {
    return formatoRelativo.format(-Math.floor(diferencia / 3600), "hour");
  }

  if (diferencia < 604800) {
    return formatoRelativo.format(-Math.floor(diferencia / 86400), "day");
  }

  if (diferencia < 2592000) {
    return formatoRelativo.format(-Math.floor(diferencia / 604800), "week");
  }

  return formatoRelativo.format(-Math.floor(diferencia / 2592000), "month");
}

export default fechaRelativa;
