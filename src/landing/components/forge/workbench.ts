import type { CSSProperties } from "react";
import { Activity, Flag, Settings, Wrench } from "lucide-react";

export const workbench = {
  src: "/assets/images/forge/rjb-meja-rakit.webp",
  width: 739,
  height: 475,
  alt: "Meja rakit dengan blok silinder, kepala silinder, piston, dan alat kerja",
};

type Point = [number, number];

function part(name: string, description: string, outline: Point[]) {
  // The paths are traced on a 566 × 364 preview of the board.
  const boardWidth = 566;
  const boardHeight = 364;
  const left = Math.min(...outline.map(([x]) => x));
  const top = Math.min(...outline.map(([, y]) => y));
  const width = Math.max(...outline.map(([x]) => x)) - left;
  const height = Math.max(...outline.map(([, y]) => y)) - top;

  const style = {
    left: `${100 * left / boardWidth}%`,
    top: `${100 * top / boardHeight}%`,
    width: `${100 * width / boardWidth}%`,
    height: `${100 * height / boardHeight}%`,
    "--part-width": `${100 * boardWidth / width}%`,
    "--part-height": `${100 * boardHeight / height}%`,
    "--part-x": `${100 * left / (boardWidth - width)}%`,
    "--part-y": `${100 * top / (boardHeight - height)}%`,
    "--part-shape": `polygon(${outline.map(([x, y]) => `${100 * (x - left) / width}% ${100 * (y - top) / height}%`).join(", ")})`,
  } as CSSProperties;

  return { name, description, style };
}

export const parts = {
  cylinder: part("Blok silinder", "Kondisi dinding silinder dan ukuran piston jadi pertimbangan saat menentukan pengerjaan mesin.", [
    [34, 70], [39, 43], [56, 34], [60, 21], [75, 18], [92, 7], [146, 8], [203, 10],
    [212, 24], [219, 35], [216, 97], [211, 125], [204, 149], [192, 166], [166, 174],
    [91, 174], [67, 168], [53, 155], [42, 130], [35, 102],
  ]),
  head: part("Kepala silinder", "Ruang bakar, dudukan klep, dan saluran masuk serta buang diperiksa sesuai kondisi mesin.", [
    [253, 55], [265, 47], [276, 19], [294, 12], [352, 10], [385, 14], [404, 31],
    [415, 57], [415, 119], [408, 142], [386, 154], [301, 159], [277, 149], [258, 130],
  ]),
  piston: part("Piston", "Ukuran piston disesuaikan dengan silinder, kapasitas, dan kebutuhan pemakaian motor.", [
    [444, 46], [459, 35], [506, 32], [522, 38], [526, 84], [510, 98], [499, 96],
    [502, 140], [524, 171], [529, 194], [517, 211], [497, 218], [470, 213], [456, 200],
    [455, 176], [472, 143], [479, 96], [450, 94],
  ]),
  cam: part("Noken as", "Profil noken as memengaruhi bukaan klep dan karakter tenaga pada mesin 4 tak.", [
    [46, 208], [71, 206], [75, 192], [91, 191], [96, 202], [113, 201], [117, 193], [134, 194],
    [141, 200], [159, 195], [167, 188], [191, 190], [196, 200], [215, 201], [216, 226],
    [194, 229], [190, 244], [171, 245], [160, 237], [140, 234], [128, 241], [113, 236],
    [109, 230], [91, 232], [87, 240], [73, 238], [69, 229], [47, 229],
  ]),
  valves: part("Klep", "Pada mesin 4 tak, celah klep diperiksa dan disetel sesuai spesifikasi motornya.", [
    [252, 242], [261, 235], [263, 177], [269, 177], [271, 236], [282, 243],
    [288, 236], [290, 177], [296, 176], [299, 236], [309, 243],
    [317, 236], [318, 177], [324, 176], [326, 236], [337, 243],
    [346, 235], [347, 176], [353, 176], [356, 235], [366, 241], [368, 251],
    [347, 254], [326, 252], [306, 255], [286, 252], [268, 256], [252, 251],
  ]),
  caliper: part("Jangka sorong", "Alat ukur untuk memeriksa dimensi komponen sebelum menentukan penggantian atau penyetelan.", [
    [46, 270], [56, 265], [56, 252], [65, 250], [70, 264], [125, 265],
    [125, 270], [254, 270], [265, 277], [264, 284], [123, 288], [119, 294], [88, 294],
    [77, 322], [63, 323], [68, 289], [58, 286], [59, 322], [50, 322], [44, 297],
  ]),
  ratchet: part("Kunci ratchet", "Dipakai untuk membuka dan memasang baut saat komponen dibongkar atau diperiksa.", [
    [304, 293], [309, 283], [319, 276], [335, 275], [351, 282], [365, 293],
    [433, 291], [438, 287], [514, 288], [528, 296], [530, 307], [523, 318],
    [457, 324], [434, 318], [430, 310], [363, 310], [352, 316], [340, 325],
    [321, 325], [307, 315], [303, 306],
  ]),
};

export type PartId = keyof typeof parts;
export const partIds = Object.keys(parts) as PartId[];

type Service = {
  id: string;
  label: string;
  icon: typeof Wrench;
  title: string;
  headline: readonly [string, string, string];
  description: string;
  parts: PartId[];
};

export const services = {
  service: {
    id: "service", label: "Servis", icon: Wrench, title: "Servis motor",
    headline: ["Servis rutin.", "Motor siap", "dipakai."],
    description: "Perawatan berkala dan pemeriksaan kondisi komponen mesin.",
    parts: ["ratchet", "valves", "caliper"],
  },
  engine: {
    id: "engine", label: "Modifikasi", icon: Settings, title: "Modifikasi mesin",
    headline: ["Rawat mesin.", "Bangun", "performa."],
    description: "Sesuaikan pengerjaan mesin dengan kebutuhan motormu.",
    parts: ["cylinder", "head", "piston"],
  },
  tune: {
    id: "tune", label: "Tune-up", icon: Activity, title: "Tune-up motor",
    headline: ["Setel mesin.", "Tarikan lebih", "responsif."],
    description: "Pemeriksaan dan penyetelan mesin sesuai tipe serta kondisinya.",
    parts: ["head", "valves", "caliper"],
  },
  race: {
    id: "race", label: "Balap", icon: Flag, title: "Setup balap",
    headline: ["Setup balap.", "Siap turun", "ke lintasan."],
    description: "Bahas karakter mesin dan penyesuaiannya untuk kebutuhan lintasan.",
    parts: ["piston", "cam", "head"],
  },
} satisfies Record<string, Service>;
