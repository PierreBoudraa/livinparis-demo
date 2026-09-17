"use client";

import { useState, useMemo } from "react";

// ============================================================
// DONNÉES : stations de métro, copiées telles quelles depuis
// MetroService.cs (méthode CreerDonneesTest)
// ============================================================
type Station = { id: number; name: string; lat: number; lon: number; ligne: string };

const STATIONS: Station[] = [
  // Ligne 1
  { id: 1, name: "Château de Vincennes", lat: 48.8448, lon: 2.4372, ligne: "1" },
  { id: 2, name: "Bérault", lat: 48.8456, lon: 2.4287, ligne: "1" },
  { id: 3, name: "Saint-Mandé", lat: 48.8469, lon: 2.4187, ligne: "1" },
  { id: 4, name: "Porte de Vincennes", lat: 48.8478, lon: 2.4086, ligne: "1" },
  { id: 5, name: "Nation", lat: 48.8483, lon: 2.3962, ligne: "1" },
  { id: 6, name: "Reuilly-Diderot", lat: 48.8472, lon: 2.3854, ligne: "1" },
  { id: 7, name: "Gare de Lyon", lat: 48.8448, lon: 2.3735, ligne: "1" },
  { id: 8, name: "Bastille", lat: 48.8531, lon: 2.3692, ligne: "1" },
  { id: 9, name: "Saint-Paul", lat: 48.8554, lon: 2.3607, ligne: "1" },
  { id: 10, name: "Hôtel de Ville", lat: 48.857, lon: 2.3508, ligne: "1" },
  { id: 11, name: "Châtelet", lat: 48.8586, lon: 2.3491, ligne: "1" },
  { id: 12, name: "Louvre-Rivoli", lat: 48.8606, lon: 2.3376, ligne: "1" },
  { id: 13, name: "Palais Royal", lat: 48.8637, lon: 2.336, ligne: "1" },
  { id: 14, name: "Tuileries", lat: 48.8645, lon: 2.3299, ligne: "1" },
  { id: 15, name: "Concorde", lat: 48.8654, lon: 2.3232, ligne: "1" },
  { id: 16, name: "Champs-Élysées", lat: 48.8697, lon: 2.3139, ligne: "1" },
  { id: 17, name: "Franklin D. Roosevelt", lat: 48.8697, lon: 2.3094, ligne: "1" },
  { id: 18, name: "George V", lat: 48.8726, lon: 2.3003, ligne: "1" },
  { id: 19, name: "Charles de Gaulle - Étoile", lat: 48.8742, lon: 2.295, ligne: "1" },
  { id: 20, name: "Argentine", lat: 48.8756, lon: 2.2898, ligne: "1" },
  { id: 21, name: "Porte Maillot", lat: 48.8775, lon: 2.2833, ligne: "1" },
  { id: 22, name: "Les Sablons", lat: 48.8811, lon: 2.2722, ligne: "1" },
  { id: 23, name: "Pont de Neuilly", lat: 48.8844, lon: 2.2606, ligne: "1" },
  { id: 24, name: "Esplanade de La Défense", lat: 48.8878, lon: 2.2506, ligne: "1" },
  { id: 25, name: "La Défense", lat: 48.8918, lon: 2.2387, ligne: "1" },
  // Ligne 2
  { id: 26, name: "Nation", lat: 48.8483, lon: 2.3962, ligne: "2" },
  { id: 27, name: "Avron", lat: 48.8508, lon: 2.3983, ligne: "2" },
  { id: 28, name: "Alexandre Dumas", lat: 48.8561, lon: 2.3939, ligne: "2" },
  { id: 29, name: "Philippe Auguste", lat: 48.8583, lon: 2.3892, ligne: "2" },
  { id: 30, name: "Père Lachaise", lat: 48.8614, lon: 2.3874, ligne: "2" },
  { id: 31, name: "Ménilmontant", lat: 48.8658, lon: 2.3842, ligne: "2" },
  { id: 32, name: "Couronnes", lat: 48.8694, lon: 2.3803, ligne: "2" },
  { id: 33, name: "Belleville", lat: 48.8717, lon: 2.3772, ligne: "2" },
  { id: 34, name: "Colonel Fabien", lat: 48.8772, lon: 2.3706, ligne: "2" },
  { id: 35, name: "Jaurès", lat: 48.8819, lon: 2.3703, ligne: "2" },
  { id: 36, name: "Stalingrad", lat: 48.8847, lon: 2.3658, ligne: "2" },
  { id: 37, name: "La Chapelle", lat: 48.8844, lon: 2.36, ligne: "2" },
  { id: 38, name: "Barbès-Rochechouart", lat: 48.8833, lon: 2.3494, ligne: "2" },
  { id: 39, name: "Anvers", lat: 48.8828, lon: 2.3444, ligne: "2" },
  { id: 40, name: "Pigalle", lat: 48.8822, lon: 2.3378, ligne: "2" },
  { id: 41, name: "Blanche", lat: 48.8833, lon: 2.3331, ligne: "2" },
  { id: 42, name: "Place de Clichy", lat: 48.8839, lon: 2.3267, ligne: "2" },
  { id: 43, name: "Rome", lat: 48.8825, lon: 2.3222, ligne: "2" },
  { id: 44, name: "Villiers", lat: 48.8806, lon: 2.3147, ligne: "2" },
  { id: 45, name: "Monceau", lat: 48.88, lon: 2.3083, ligne: "2" },
  { id: 46, name: "Courcelles", lat: 48.8789, lon: 2.3031, ligne: "2" },
  { id: 47, name: "Ternes", lat: 48.8778, lon: 2.2981, ligne: "2" },
  { id: 48, name: "Charles de Gaulle - Étoile", lat: 48.8742, lon: 2.295, ligne: "2" },
  { id: 49, name: "Victor Hugo", lat: 48.87, lon: 2.285, ligne: "2" },
  { id: 50, name: "Porte Dauphine", lat: 48.8714, lon: 2.2775, ligne: "2" },
    // Ligne 3
  { id: 51, name: "Villiers", lat: 48.8806, lon: 2.3147, ligne: "3" },
  { id: 52, name: "Europe", lat: 48.8797, lon: 2.3247, ligne: "3" },
  { id: 53, name: "Saint-Lazare", lat: 48.8757, lon: 2.3244, ligne: "3" },
  { id: 54, name: "Opéra", lat: 48.871, lon: 2.3316, ligne: "3" },
  { id: 55, name: "Quatre-Septembre", lat: 48.8697, lon: 2.3376, ligne: "3" },
  { id: 56, name: "Bourse", lat: 48.8688, lon: 2.3416, ligne: "3" },
  { id: 57, name: "Sentier", lat: 48.8678, lon: 2.3466, ligne: "3" },
  { id: 58, name: "Réaumur-Sébastopol", lat: 48.8664, lon: 2.3512, ligne: "3" },
  { id: 59, name: "Arts et Métiers", lat: 48.8656, lon: 2.3559, ligne: "3" },
  { id: 60, name: "Temple", lat: 48.8657, lon: 2.3612, ligne: "3" },
  { id: 61, name: "République", lat: 48.8672, lon: 2.3636, ligne: "3" },
  { id: 62, name: "Parmentier", lat: 48.8646, lon: 2.3739, ligne: "3" },
  { id: 63, name: "Rue Saint-Maur", lat: 48.8629, lon: 2.3789, ligne: "3" },
  { id: 64, name: "Père Lachaise", lat: 48.8614, lon: 2.3874, ligne: "3" },
  // Ligne 4
  { id: 65, name: "Châtelet", lat: 48.8586, lon: 2.3491, ligne: "4" },
  { id: 66, name: "Les Halles", lat: 48.8625, lon: 2.3454, ligne: "4" },
  { id: 67, name: "Étienne Marcel", lat: 48.8646, lon: 2.3479, ligne: "4" },
  { id: 68, name: "Réaumur-Sébastopol", lat: 48.8664, lon: 2.3512, ligne: "4" },
  { id: 69, name: "Strasbourg-Saint-Denis", lat: 48.8697, lon: 2.3541, ligne: "4" },
  { id: 70, name: "Château d'Eau", lat: 48.8722, lon: 2.3577, ligne: "4" },
  { id: 71, name: "Gare de l'Est", lat: 48.8763, lon: 2.359, ligne: "4" },
  { id: 72, name: "Gare du Nord", lat: 48.8802, lon: 2.3554, ligne: "4" },
  { id: 73, name: "Barbès-Rochechouart", lat: 48.8833, lon: 2.3494, ligne: "4" },
    // Ligne 5
  { id: 74, name: "Gare du Nord", lat: 48.8802, lon: 2.3554, ligne: "5" },
  { id: 75, name: "Gare de l'Est", lat: 48.8763, lon: 2.359, ligne: "5" },
  { id: 76, name: "Jacques Bonsergent", lat: 48.8712, lon: 2.3625, ligne: "5" },
  { id: 77, name: "République", lat: 48.8672, lon: 2.3636, ligne: "5" },
  { id: 78, name: "Oberkampf", lat: 48.8657, lon: 2.3703, ligne: "5" },
  { id: 79, name: "Bastille", lat: 48.8531, lon: 2.3692, ligne: "5" },
  { id: 80, name: "Quai de la Rapée", lat: 48.8477, lon: 2.3656, ligne: "5" },
  { id: 81, name: "Gare d'Austerlitz", lat: 48.8425, lon: 2.3654, ligne: "5" },
  { id: 82, name: "Place d'Italie", lat: 48.8313, lon: 2.3556, ligne: "5" },
  // Ligne 6
  { id: 83, name: "Charles de Gaulle - Étoile", lat: 48.8742, lon: 2.295, ligne: "6" },
  { id: 84, name: "Kléber", lat: 48.8711, lon: 2.2936, ligne: "6" },
  { id: 85, name: "Trocadéro", lat: 48.8635, lon: 2.2873, ligne: "6" },
  { id: 86, name: "Passy", lat: 48.8558, lon: 2.2846, ligne: "6" },
  { id: 87, name: "Bir-Hakeim", lat: 48.8546, lon: 2.2893, ligne: "6" },
  { id: 88, name: "La Motte-Picquet - Grenelle", lat: 48.8493, lon: 2.2984, ligne: "6" },
  { id: 89, name: "Montparnasse-Bienvenüe", lat: 48.8422, lon: 2.3212, ligne: "6" },
  { id: 90, name: "Denfert-Rochereau", lat: 48.8339, lon: 2.3324, ligne: "6" },
  { id: 91, name: "Place d'Italie", lat: 48.8313, lon: 2.3556, ligne: "6" },
  { id: 92, name: "Bercy", lat: 48.8395, lon: 2.3789, ligne: "6" },
  { id: 93, name: "Daumesnil", lat: 48.8394, lon: 2.3944, ligne: "6" },
  { id: 94, name: "Nation", lat: 48.8483, lon: 2.3962, ligne: "6" },
];

const LINE_COLORS: Record<string, string> = {
  "1": "#eab308",
  "2": "#0055c8",
  "3": "#9f9825",
  "4": "#be418d",
  "5": "#ff7e2e",
  "6": "#6eca97",
};

// Distance haversine, portée depuis StationMetro.cs (DistanceTo)
function distanceKm(a: Station, b: Station): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLon = toRad(b.lon - a.lon);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

// Construction du graphe : stations consécutives sur une même ligne + correspondances
// (stations de même nom sur des lignes différentes), même logique que ConstruireGraphe() en C#
type Edge = { to: number; weight: number };
function buildGraph(): Map<number, Edge[]> {
  const graph = new Map<number, Edge[]>();
  STATIONS.forEach((s) => graph.set(s.id, []));

  const addLink = (aId: number, bId: number, weight: number) => {
    graph.get(aId)!.push({ to: bId, weight });
    graph.get(bId)!.push({ to: aId, weight });
  };

  // Stations consécutives sur chaque ligne
  const lignes = new Map<string, Station[]>();
  STATIONS.forEach((s) => {
    if (!lignes.has(s.ligne)) lignes.set(s.ligne, []);
    lignes.get(s.ligne)!.push(s);
  });
  lignes.forEach((stationsLigne) => {
    const ordered = [...stationsLigne].sort((a, b) => a.id - b.id);
    for (let i = 0; i < ordered.length - 1; i++) {
      const d = distanceKm(ordered[i], ordered[i + 1]);
      // Ajout d'1 min de temps d'arrêt fixe par rapport à la formule C# d'origine
      // (freinage/redémarrage), pour un résultat plus réaliste dans cette démo
      const temps = Math.max(1, Math.round(d * 1.5)) + 1;
      addLink(ordered[i].id, ordered[i + 1].id, temps);
    }
  });

  // Correspondances : stations de même nom sur des lignes différentes (ex: Nation)
  const byName = new Map<string, Station[]>();
  STATIONS.forEach((s) => {
    if (!byName.has(s.name)) byName.set(s.name, []);
    byName.get(s.name)!.push(s);
  });
  byName.forEach((group) => {
    if (group.length > 1) {
      for (let i = 0; i < group.length; i++) {
        for (let j = i + 1; j < group.length; j++) {
          addLink(group[i].id, group[j].id, 3);
        }
      }
    }
  });

  return graph;
}

// Dijkstra, porté depuis Graphe.cs
function dijkstra(
  graph: Map<number, Edge[]>,
  startId: number,
  endId: number
): { path: number[]; distance: number } {
  const distances = new Map<number, number>();
  const previous = new Map<number, number>();
  const unvisited = new Set<number>();

  graph.forEach((_edges, id) => {
    distances.set(id, Infinity);
    unvisited.add(id);
  });
  distances.set(startId, 0);

  while (unvisited.size > 0) {
    let current: number | null = null;
    let minDist = Infinity;
    unvisited.forEach((id) => {
      const d = distances.get(id)!;
      if (d < minDist) {
        minDist = d;
        current = id;
      }
    });

    if (current === null || current === endId) break;
    unvisited.delete(current);

    for (const edge of graph.get(current)!) {
      if (!unvisited.has(edge.to)) continue;
      const newDist = distances.get(current)! + edge.weight;
      if (newDist < distances.get(edge.to)!) {
        distances.set(edge.to, newDist);
        previous.set(edge.to, current);
      }
    }
  }

  const totalDistance = distances.get(endId) ?? Infinity;
  if (totalDistance === Infinity) return { path: [], distance: Infinity };

  const path: number[] = [];
  let node: number | undefined = endId;
  while (node !== undefined) {
    path.unshift(node);
    node = previous.get(node);
  }
  return { path, distance: totalDistance };
}

// ============================================================
// DONNÉES : dashboard (fixes, pas aléatoires -> évite les bugs
// d'hydratation Next.js, où serveur et navigateur généreraient
// des nombres différents)
// ============================================================
type Cuisinier = { id: number; nom: string; specialite: string };
type Client = { id: number; nom: string };
type LigneCommande = { plat: string; prix: number; quantite: number };
type Commande = {
  id: number;
  clientId: number;
  cuisinierId: number;
  date: string;
  statut: "Livrée" | "En préparation" | "En livraison";
  lignes: LigneCommande[];
};

const CUISINIERS: Cuisinier[] = [
  { id: 1, nom: "Julien Moreau", specialite: "Italienne" },
  { id: 2, nom: "Camille Girard", specialite: "Japonaise" },
  { id: 3, nom: "Antoine Lefebvre", specialite: "Sénégalaise" },
  { id: 4, nom: "Manon Petit", specialite: "Française" },
];

const CLIENTS: Client[] = [
  { id: 1, nom: "Lucas Martin" },
  { id: 2, nom: "Emma Bernard" },
  { id: 3, nom: "Hugo Petit" },
  { id: 4, nom: "Léa Robert" },
  { id: 5, nom: "Nathan Richard" },
  { id: 6, nom: "Chloé Durand" },
  { id: 7, nom: "Louis Moreau" },
  { id: 8, nom: "Sarah Laurent" },
];

const commande = (
  id: number,
  clientId: number,
  cuisinierId: number,
  date: string,
  statut: Commande["statut"],
  lignes: LigneCommande[]
): Commande => ({ id, clientId, cuisinierId, date, statut, lignes });

const COMMANDES: Commande[] = [
  commande(1, 1, 1, "2026-08-02", "Livrée", [{ plat: "Pasta Carbonara", prix: 14, quantite: 1 }]),
  commande(2, 2, 2, "2026-08-03", "Livrée", [{ plat: "Ramen Tonkotsu", prix: 13, quantite: 2 }]),
  commande(3, 3, 4, "2026-08-04", "Livrée", [{ plat: "Coq au vin", prix: 18, quantite: 1 }]),
  commande(4, 1, 3, "2026-08-05", "Livrée", [{ plat: "Thiéboudienne", prix: 15, quantite: 1 }]),
  commande(5, 4, 1, "2026-08-06", "En préparation", [{ plat: "Pizza Margherita", prix: 12, quantite: 1 }]),
  commande(6, 5, 2, "2026-08-07", "Livrée", [{ plat: "Sushi Saumon", prix: 16, quantite: 1 }]),
  commande(7, 2, 1, "2026-08-08", "Livrée", [{ plat: "Pasta Carbonara", prix: 14, quantite: 2 }]),
  commande(8, 6, 4, "2026-08-09", "Livrée", [{ plat: "Ratatouille", prix: 11, quantite: 1 }]),
  commande(9, 7, 3, "2026-08-10", "En livraison", [{ plat: "Thiéboudienne", prix: 15, quantite: 1 }]),
  commande(10, 1, 2, "2026-08-11", "Livrée", [{ plat: "Ramen Tonkotsu", prix: 13, quantite: 1 }]),
  commande(11, 8, 1, "2026-08-12", "Livrée", [{ plat: "Pizza Margherita", prix: 12, quantite: 2 }]),
  commande(12, 3, 4, "2026-08-13", "Livrée", [{ plat: "Coq au vin", prix: 18, quantite: 1 }]),
  commande(13, 4, 2, "2026-08-14", "Livrée", [{ plat: "Sushi Saumon", prix: 16, quantite: 1 }]),
  commande(14, 5, 3, "2026-08-15", "Livrée", [{ plat: "Thiéboudienne", prix: 15, quantite: 2 }]),
  commande(15, 2, 1, "2026-08-16", "Livrée", [{ plat: "Pasta Carbonara", prix: 14, quantite: 1 }]),
  commande(16, 6, 1, "2026-08-17", "En préparation", [{ plat: "Pizza Margherita", prix: 12, quantite: 1 }]),
  commande(17, 7, 2, "2026-08-18", "Livrée", [{ plat: "Ramen Tonkotsu", prix: 13, quantite: 1 }]),
  commande(18, 8, 4, "2026-08-19", "Livrée", [{ plat: "Ratatouille", prix: 11, quantite: 2 }]),
  commande(19, 1, 4, "2026-08-20", "Livrée", [{ plat: "Coq au vin", prix: 18, quantite: 1 }]),
  commande(20, 3, 2, "2026-08-21", "Livrée", [{ plat: "Sushi Saumon", prix: 16, quantite: 1 }]),
];

export default function Home() {
  const [tab, setTab] = useState<"metro" | "dashboard">("metro");
  const [filterCuisinierId, setFilterCuisinierId] = useState<number | "all">("all");
  const [filterDateStart, setFilterDateStart] = useState<string>("");
  const [filterDateEnd, setFilterDateEnd] = useState<string>("");
  const [startId, setStartId] = useState<number>(1);
  const [endId, setEndId] = useState<number>(25);
  const [result, setResult] = useState<{ path: number[]; distance: number } | null>(null);

  const graph = useMemo(() => buildGraph(), []);

  const bounds = useMemo(() => {
    const lats = STATIONS.map((s) => s.lat);
    const lons = STATIONS.map((s) => s.lon);
    return {
      minLat: Math.min(...lats),
      maxLat: Math.max(...lats),
      minLon: Math.min(...lons),
      maxLon: Math.max(...lons),
    };
  }, []);

  const W = 700;
  const H = 500;
  const PAD = 40;
  const project = (s: Station) => {
    const x = PAD + ((s.lon - bounds.minLon) / (bounds.maxLon - bounds.minLon)) * (W - PAD * 2);
    const y =
      PAD + ((bounds.maxLat - s.lat) / (bounds.maxLat - bounds.minLat)) * (H - PAD * 2);
    return { x, y };
  };

  const handleCompute = () => {
    setResult(dijkstra(graph, startId, endId));
  };

  const pathSet = new Set(result?.path ?? []);
  const pathEdges = new Set<string>();
  if (result) {
    for (let i = 0; i < result.path.length - 1; i++) {
      pathEdges.add(`${result.path[i]}-${result.path[i + 1]}`);
      pathEdges.add(`${result.path[i + 1]}-${result.path[i]}`);
    }
  }

  const filteredCommandes = useMemo(() => {
  return COMMANDES.filter((c) => {
      if (filterCuisinierId !== "all" && c.cuisinierId !== filterCuisinierId) return false;
      if (filterDateStart && c.date < filterDateStart) return false;
      if (filterDateEnd && c.date > filterDateEnd) return false;
      return true;
    });
  }, [filterCuisinierId, filterDateStart, filterDateEnd]);

  // --- Stats du dashboard, calculées à partir des données fixes ---
  const totalCommandes = filteredCommandes.length;
  const activeClientIds = new Set(filteredCommandes.map((c) => c.clientId));
  const totalClients = activeClientIds.size;
  const activeCuisinierIds = new Set(filteredCommandes.map((c) => c.cuisinierId));
  const totalCuisiniers = activeCuisinierIds.size;
  const avgPrice =
    totalCommandes === 0
      ? 0
      : filteredCommandes.reduce(
          (sum, c) => sum + c.lignes.reduce((s, l) => s + l.prix * l.quantite, 0),
          0
        ) / totalCommandes;

  const livraisonsParCuisinier = CUISINIERS.map((cuisinier) => ({
    cuisinier,
    count: filteredCommandes.filter((c) => c.cuisinierId === cuisinier.id && c.statut === "Livrée")
      .length,
  })).sort((a, b) => b.count - a.count);

  const platsMap = new Map<string, number>();
  filteredCommandes.forEach((c) =>
    c.lignes.forEach((l) => platsMap.set(l.plat, (platsMap.get(l.plat) ?? 0) + l.quantite))
  );
  const topPlats = [...platsMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5);

  const clientSpend = CLIENTS.map((client) => ({
    client,
    total: filteredCommandes
      .filter((c) => c.clientId === client.id)
      .reduce((sum, c) => sum + c.lignes.reduce((s, l) => s + l.prix * l.quantite, 0), 0),
  })).sort((a, b) => b.total - a.total);

  const maxLivraisons = Math.max(...livraisonsParCuisinier.map((l) => l.count), 1);
  const maxPlat = Math.max(...topPlats.map((p) => p[1]), 1);
  const maxSpend = Math.max(...clientSpend.map((c) => c.total), 1);

  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-4xl mx-auto px-6 py-10">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold">LivInParis - Démo interactive</h1>
          <p className="text-gray-500 text-sm mt-1">
            Portage web (TypeScript) du projet C# original : algorithmes de graphes et
            statistiques de gestion. (Les durées entre station sont fictives)
          </p>
        </header>

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setTab("metro")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              tab === "metro" ? "bg-indigo-600 text-white" : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            Itinéraire Métro
          </button>
          <button
            onClick={() => setTab("dashboard")}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
              tab === "dashboard" ? "bg-indigo-600 text-white" : "bg-white text-gray-600 border border-gray-200"
            }`}
          >
            Dashboard clients
          </button>
        </div>

        {tab === "metro" && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <div className="flex flex-wrap gap-3 items-end mb-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Station de départ</label>
                <select
                  value={startId}
                  onChange={(e) => setStartId(Number(e.target.value))}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
                >
                  {STATIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} (Ligne {s.ligne})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Station d'arrivée</label>
                <select
                  value={endId}
                  onChange={(e) => setEndId(Number(e.target.value))}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
                >
                  {STATIONS.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} (Ligne {s.ligne})
                    </option>
                  ))}
                </select>
              </div>
              <button
                onClick={handleCompute}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
              >
                Calculer l'itinéraire
              </button>
            </div>

            {result && (
  <div className="mb-4">
    {result.distance === Infinity ? (
      <p className="text-sm text-red-600">Aucun chemin trouvé.</p>
    ) : (
      <>
        <p className="text-sm mb-3">
          Trajet trouvé : <strong>{result.path.length} stations</strong>, temps estimé{" "}
          <strong>{result.distance} min</strong>.
        </p>
        <div className="border border-gray-100 rounded-lg divide-y divide-gray-100 max-h-64 overflow-y-auto">
          {result.path.map((stationId, i) => {
            const station = STATIONS.find((s) => s.id === stationId)!;
            const prevStation =
              i > 0 ? STATIONS.find((s) => s.id === result.path[i - 1])! : null;
            const isCorrespondance = prevStation && prevStation.ligne !== station.ligne;

            // Temps cumulé jusqu'à cette station (somme des poids des arêtes empruntées)
            let cumulative = 0;
            for (let j = 0; j < i; j++) {
              const edge = graph
                .get(result.path[j])!
                .find((e) => e.to === result.path[j + 1]);
              cumulative += edge?.weight ?? 0;
            }

            return (
              <div key={i} className="flex items-center gap-3 px-3 py-2 text-sm">
                <span
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: LINE_COLORS[station.ligne] }}
                />
                <span className="flex-1">{station.name}</span>
                {isCorrespondance && (
                  <span className="text-xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full">
                    Changement → Ligne {station.ligne}
                  </span>
                )}
                <span className="text-xs text-gray-400 w-16 text-right">{cumulative} min</span>
              </div>
            );
          })}
        </div>
      </>
    )}
  </div>
)}

            <svg viewBox={`0 0 ${W} ${H}`} className="w-full border border-gray-100 rounded-lg bg-gray-50">
              {/* Arêtes du graphe (lignes de métro) */}
              {STATIONS.map((s) =>
                graph.get(s.id)!.map((edge) => {
                  if (edge.to < s.id) return null; // évite de dessiner chaque arête 2 fois
                  const other = STATIONS.find((o) => o.id === edge.to)!;
                  const p1 = project(s);
                  const p2 = project(other);
                  const onPath = pathEdges.has(`${s.id}-${other.id}`);
                  return (
                    <line
                      key={`${s.id}-${other.id}`}
                      x1={p1.x}
                      y1={p1.y}
                      x2={p2.x}
                      y2={p2.y}
                      stroke={onPath ? "#ef4444" : LINE_COLORS[s.ligne] ?? "#ccc"}
                      strokeWidth={onPath ? 4 : 2}
                      opacity={onPath ? 1 : 0.5}
                    />
                  );
                })
              )}
              {/* Stations */}
              {STATIONS.map((s) => {
                const p = project(s);
                const onPath = pathSet.has(s.id);
                return (
                  <circle
                    key={s.id}
                    cx={p.x}
                    cy={p.y}
                    r={onPath ? 6 : 4}
                    fill={onPath ? "#ef4444" : "white"}
                    stroke={LINE_COLORS[s.ligne] ?? "#999"}
                    strokeWidth={2}
                  />
                );
              })}
            </svg>

            <div className="flex gap-4 mt-3 text-xs text-gray-500 flex-wrap">
              <span className="flex items-center gap-1">
                <span className="w-3 h-1 inline-block" style={{ backgroundColor: LINE_COLORS["1"] }} /> Ligne 1
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-1 inline-block" style={{ backgroundColor: LINE_COLORS["2"] }} /> Ligne 2
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-1 inline-block" style={{ backgroundColor: LINE_COLORS["3"] }} /> Ligne 3
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-1 inline-block" style={{ backgroundColor: LINE_COLORS["4"] }} /> Ligne 4
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-1 inline-block" style={{ backgroundColor: LINE_COLORS["5"] }} /> Ligne 5
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-1 inline-block" style={{ backgroundColor: LINE_COLORS["6"] }} /> Ligne 6
              </span>
              <span className="flex items-center gap-1">
                <span className="w-3 h-1 inline-block bg-red-500" /> Trajet calculé
              </span>
            </div>
          </div>
        )}

        {tab === "dashboard" && (
          <div className="grid gap-4 md:grid-cols-2">
            <div className="bg-white rounded-xl border border-gray-200 p-5 md:col-span-2 flex flex-wrap gap-3 items-end">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Cuisinier</label>
                <select
                  value={filterCuisinierId}
                  onChange={(e) =>
                    setFilterCuisinierId(e.target.value === "all" ? "all" : Number(e.target.value))
                  }
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
                >
                  <option value="all">Tous les cuisiniers</option>
                  {CUISINIERS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nom}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Du</label>
                <input
                  type="date"
                  value={filterDateStart}
                  onChange={(e) => setFilterDateStart(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Au</label>
                <input
                  type="date"
                  value={filterDateEnd}
                  onChange={(e) => setFilterDateEnd(e.target.value)}
                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm"
                />
              </div>
              <button
                onClick={() => {
                  setFilterCuisinierId("all");
                  setFilterDateStart("");
                  setFilterDateEnd("");
                }}
                className="px-3 py-2 text-sm text-gray-500 hover:text-gray-700"
              >
                Réinitialiser
              </button>
              {totalCommandes === 0 && (
                <span className="text-xs text-red-500">Aucune commande pour ce filtre.</span>
              )}
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-xs text-gray-500 mb-1">Clients</p>
              <p className="text-2xl font-semibold">{totalClients}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-xs text-gray-500 mb-1">Commandes</p>
              <p className="text-2xl font-semibold">{totalCommandes}</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-xs text-gray-500 mb-1">Prix moyen / commande</p>
              <p className="text-2xl font-semibold">{avgPrice.toFixed(2)} €</p>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-xs text-gray-500 mb-1">Cuisiniers actifs</p>
              <p className="text-2xl font-semibold">{totalCuisiniers}</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5 md:col-span-2">
              <p className="text-sm font-medium mb-3">Livraisons par cuisinier</p>
              <div className="space-y-2">
                {livraisonsParCuisinier.map(({ cuisinier, count }) => (
                  <div key={cuisinier.id} className="flex items-center gap-3">
                    <span className="text-xs text-gray-600 w-40 shrink-0">
                      {cuisinier.nom} ({cuisinier.specialite})
                    </span>
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-indigo-500 h-2 rounded-full"
                        style={{ width: `${(count / maxLivraisons) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-6 text-right">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm font-medium mb-3">Plats les plus commandés</p>
              <div className="space-y-2">
                {topPlats.map(([plat, qty]) => (
                  <div key={plat} className="flex items-center gap-3">
                    <span className="text-xs text-gray-600 w-28 shrink-0 truncate">{plat}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-emerald-500 h-2 rounded-full"
                        style={{ width: `${(qty / maxPlat) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-6 text-right">{qty}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <p className="text-sm font-medium mb-3">Top clients par dépenses</p>
              <div className="space-y-2">
                {clientSpend.slice(0, 5).map(({ client, total }) => (
                  <div key={client.id} className="flex items-center gap-3">
                    <span className="text-xs text-gray-600 w-28 shrink-0 truncate">{client.nom}</span>
                    <div className="flex-1 bg-gray-100 rounded-full h-2">
                      <div
                        className="bg-amber-500 h-2 rounded-full"
                        style={{ width: `${(total / maxSpend) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 w-10 text-right">{total} €</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
