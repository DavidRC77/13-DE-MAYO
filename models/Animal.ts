import { IAnimal } from "./IAnimal";

export abstract class Animal implements IAnimal {
  constructor(
    public nombre: string,
    public raza: string,
    public color: string,
    public edad?: number | null,
    public tipo?: string,
    public tipo_id?: string | null,
    public periodo_enfermedad?: string | null,
    public descripcion_problema?: string | null,
    public id?: string,
    public created_at?: string | null
  ) {}

  get display(): string {
    return `${this.nombre}${this.tipo ? ` (${this.tipo})` : ""}`;
  }

  abstract hablar(): string;
}

export class Perro extends Animal {
  hablar() {
    return "Guau";
  }
}

export class Gato extends Animal {
  hablar() {
    return "Miau";
  }
}

export class Loro extends Animal {
  hablar() {
    return "Hola";
  }
}

// Generic class for dynamic types
export class Mascota extends Animal {
  hablar() {
    return "...";
  }
}

export function AnimalFactory(tipoNombre: string | undefined, data: Partial<IAnimal>): Animal {
  const nombre = data.nombre || "";
  const raza = data.raza || "";
  const color = data.color || "";
  const edad = data.edad ?? null;
  const tipo_id = data.tipo_id ?? null;
  const periodo_enfermedad = data.periodo_enfermedad ?? null;
  const descripcion_problema = data.descripcion_problema ?? null;
  const id = data.id;
  const created_at = data.created_at || null;

  const tipo = (tipoNombre || (data.tipo || "")).toLowerCase();

  switch (tipo) {
    case "perro":
      return new Perro(nombre, raza, color, edad, "Perro", tipo_id, periodo_enfermedad, descripcion_problema, id, created_at);
    case "gato":
      return new Gato(nombre, raza, color, edad, "Gato", tipo_id, periodo_enfermedad, descripcion_problema, id, created_at);
    case "loro":
      return new Loro(nombre, raza, color, edad, "Loro", tipo_id, periodo_enfermedad, descripcion_problema, id, created_at);
    default:
      return new Mascota(nombre, raza, color, edad, tipoNombre || data.tipo, tipo_id, periodo_enfermedad, descripcion_problema, id, created_at);
  }
}
