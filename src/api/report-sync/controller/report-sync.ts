import { Context } from 'koa';

export default {
  async createFromSupabase(ctx: Context) {
    try {
      const {
        lat,
        lng,
        categoria,
        detalle,
        nombre,
        celular,
        fotos_url,
        estado = 'pendiente',
      } = ctx.request.body;

      // 1. Buscar el departamento correspondiente
      const departamentoNombre = categoriaToDepartamento(categoria);

      const depto = await strapi.db
        .query('api::departamento.departamento')
        .findOne({
          where: { nombre: departamentoNombre },
        });

      // 2. Calcular barrio
      const barrio = await calcularBarrio(lat, lng);

      // 3. Crear reporte en Strapi
      const reporte = await strapi.db
        .query('api::reporte.reporte')
        .create({
          data: {
            lat,
            lng,
            categoria,
            detalle,
            nombre,
            celular,
            barrio,
            estado,
            fuente: 'supabase',
            fotos: fotos_url,
            departamento: depto?.id ?? null,
          },
        });

      ctx.send({ ok: true, reporte });

    } catch (error) {
      ctx.status = 500;
      ctx.send({ error: error.message });
    }
  },
};

// ------------------------
// helpers
// ------------------------

function categoriaToDepartamento(categoria: string): string | null {
  const map: Record<string, string> = {
    basura: 'Aseo urbano',
    bache: 'Obras',
    arbol: 'Parques y Jardines',
    drogas: 'Seguridad Ciudadana',
  };

  return map[categoria] || null;
}

async function calcularBarrio(lat: number, lng: number): Promise<string> {
  try {
    const url = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`;

    const res = await fetch(url);
    const json = await res.json();

    return (
      json.address?.suburb ||
      json.address?.neighbourhood ||
      'Desconocido'
    );
  } catch {
    return 'Desconocido';
  }
}
