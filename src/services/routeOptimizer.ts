import { Client, Employee, Shift, Tour, TourStop } from '../types';
import { A_CURA_HQ } from '../data/mockData';

// Haversine formula to calculate distance between two coordinates in km
export function calculateDistanceKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371; // Earth radius in km
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const directDistance = R * c;

  // Multiply by urban road detour factor (in German medieval/river towns like Wetzlar ~1.4x)
  return Math.round(directDistance * 1.38 * 10) / 10;
}

// Estimate travel duration in minutes based on urban traffic in Wetzlar (~28 km/h + 3 min parking/arrival buffer)
export function estimateTravelMinutes(distanceKm: number): number {
  const drivingMinutes = Math.round((distanceKm / 28) * 60);
  return Math.max(4, drivingMinutes + 3); // minimum 4 minutes between any two houses
}

// Format minutes from midnight to HH:mm
export function minutesToTime(minutes: number): string {
  const hrs = Math.floor(minutes / 60) % 24;
  const mins = minutes % 60;
  return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
}

export function timeToMinutes(timeStr: string): number {
  const [h, m] = timeStr.split(':').map(Number);
  return (h || 0) * 60 + (m || 0);
}

// Start/end point for a driver's route: employee's home address if geocoded, otherwise A-CURA HQ
export function getDriverStartPoint(driver?: Employee): {
  lat: number;
  lng: number;
  label: string;
  isEmployeeHome: boolean;
} {
  if (driver && typeof driver.lat === 'number' && typeof driver.lng === 'number') {
    return {
      lat: driver.lat,
      lng: driver.lng,
      label: driver.address || `${driver.name} (Start)`,
      isEmployeeHome: true
    };
  }
  return {
    lat: A_CURA_HQ.lat,
    lng: A_CURA_HQ.lng,
    label: A_CURA_HQ.name,
    isEmployeeHome: false
  };
}

export interface DriverSuggestion {
  employee: Employee;
  distanceKm: number;
  reason: string;
  assignedHours: number;
  contractHours: number;
  hasCapacity: boolean;
  hasAllergyConflict?: boolean;
  allergyWarning?: string;
}

export function calculateEmployeeAssignedHours(
  employeeId: string,
  allClients: Client[],
  excludeClientId?: string
): number {
  const totalMinutes = allClients
    .filter(c => c.assignedDriverId === employeeId && c.id !== excludeClientId)
    .reduce((sum, c) => {
      const factor =
        c.visitInterval === 'flexible'
          ? 0
          : c.visitInterval === 'biweekly'
            ? 0.5
            : c.visitInterval === 'monthly'
              ? 0.25
              : 1;
      return sum + c.visitDays.length * (c.durationMinutes || 60) * factor;
    }, 0);
  return Math.round((totalMinutes / 60) * 10) / 10;
}

// Suggest the closest / best suited caregivers for a client based on employee address, existing clients, weekly hours & allergies
export function suggestBestDriversForClient(
  clientCoords: { lat: number; lng: number },
  employees: Employee[],
  allClients: Client[],
  excludeClientId?: string,
  clientWeeklyHours: number = 2,
  clientHasPet: boolean = false
): DriverSuggestion[] {
  const pool = employees.filter(e => e.status === 'active');

  const suggestions: DriverSuggestion[] = pool.map(emp => {
    let bestDist = Infinity;
    let reason = 'über Büro-Standort';

    if (typeof emp.lat === 'number' && typeof emp.lng === 'number') {
      bestDist = calculateDistanceKm(emp.lat, emp.lng, clientCoords.lat, clientCoords.lng);
      reason = 'ab Wohnadresse';
    } else {
      bestDist = calculateDistanceKm(A_CURA_HQ.lat, A_CURA_HQ.lng, clientCoords.lat, clientCoords.lng);
    }

    const empClients = allClients.filter(
      c => c.assignedDriverId === emp.id && c.id !== excludeClientId && c.lat && c.lng
    );
    for (const ec of empClients) {
      const distToClient = calculateDistanceKm(ec.lat, ec.lng, clientCoords.lat, clientCoords.lng);
      if (distToClient < bestDist) {
        bestDist = distToClient;
        reason = `nahe ${ec.name}`;
      }
    }

    const assignedHours = calculateEmployeeAssignedHours(emp.id, allClients, excludeClientId);
    const hasCapacity = emp.contractHours <= 0 || assignedHours + clientWeeklyHours <= emp.contractHours;

    const allergyText = (emp.allergiesNotes || '').toLowerCase();
    const hasPetAllergy =
      clientHasPet &&
      /tier|katz|hund|fell|haar|vogel|haustier/.test(allergyText);

    return {
      employee: emp,
      distanceKm: Math.round(bestDist * 10) / 10,
      reason,
      assignedHours,
      contractHours: emp.contractHours,
      hasCapacity,
      hasAllergyConflict: hasPetAllergy,
      allergyWarning: hasPetAllergy ? `Allergie: ${emp.allergiesNotes}` : undefined
    };
  });

  return suggestions.sort((a, b) => {
    if (Boolean(a.hasAllergyConflict) !== Boolean(b.hasAllergyConflict)) {
      return a.hasAllergyConflict ? 1 : -1;
    }
    if (a.hasCapacity !== b.hasCapacity) return a.hasCapacity ? -1 : 1;
    return a.distanceKm - b.distanceKm;
  });
}

export interface MonthlyTimeAccount {
  careHours: number;
  travelHours: number;
  anfahrtHours: number;
  rueckfahrtHours: number;
  totalWorkedHours: number;
  sollHours: number;
  saldoHours: number;
  workingDaysCount: number;
  totalDistanceKm: number;
}

function calcShiftMinutesSimple(startTime: string, endTime: string, unpaidBreakMin = 0): number {
  if (!startTime || !endTime) return 0;
  const [sh, sm] = startTime.split(':').map(Number);
  const [eh, em] = endTime.split(':').map(Number);
  if (Number.isNaN(sh) || Number.isNaN(sm) || Number.isNaN(eh) || Number.isNaN(em)) return 0;
  const startMin = sh * 60 + sm;
  let endMin = eh * 60 + em;
  if (endMin <= startMin) endMin += 24 * 60;
  return Math.max(0, endMin - startMin - (unpaidBreakMin || 0));
}

// Compute working time account for an employee in a month (YYYY-MM):
// Home -> 1st client + between clients (shortest path) + last client -> Home
export function calculateEmployeeMonthlyTimeAccount(
  employee: Employee,
  allClients: Client[],
  allShifts: Shift[],
  month: string,
  fallbackSollHours?: number
): MonthlyTimeAccount {
  const startPoint = getDriverStartPoint(employee);
  const monthShifts = allShifts.filter(
    s =>
      s.employeeId === employee.id &&
      s.date.startsWith(month) &&
      s.type !== 'Frei' &&
      s.type !== 'U' &&
      s.type !== 'K'
  );

  const byDate = new Map<string, Shift[]>();
  for (const s of monthShifts) {
    const list = byDate.get(s.date) || [];
    list.push(s);
    byDate.set(s.date, list);
  }

  let careMin = 0;
  let anfahrtMin = 0;
  let betweenMin = 0;
  let rueckfahrtMin = 0;
  let totalDistanceKm = 0;

  for (const dayShifts of byDate.values()) {
    const dayCareMin = dayShifts.reduce(
      (sum, s) => sum + calcShiftMinutesSimple(s.startTime, s.endTime, s.unpaidBreakMin),
      0
    );
    careMin += dayCareMin;

    const dayClients = dayShifts
      .map(s => allClients.find(c => c.id === s.clientId))
      .filter((c): c is Client => Boolean(c && c.lat && c.lng));

    if (dayClients.length > 0) {
      // Shortest path from home through all day's clients and back home
      const unvisited = [...dayClients];
      let curLat = startPoint.lat;
      let curLng = startPoint.lng;
      let isFirst = true;

      while (unvisited.length > 0) {
        let nearestIdx = 0;
        let shortestDist = Infinity;
        for (let i = 0; i < unvisited.length; i++) {
          const d = calculateDistanceKm(curLat, curLng, unvisited[i].lat, unvisited[i].lng);
          if (d < shortestDist) {
            shortestDist = d;
            nearestIdx = i;
          }
        }
        const next = unvisited.splice(nearestIdx, 1)[0];
        const legMin = estimateTravelMinutes(shortestDist);
        totalDistanceKm += shortestDist;
        if (isFirst) {
          anfahrtMin += legMin;
          isFirst = false;
        } else {
          betweenMin += legMin;
        }
        curLat = next.lat;
        curLng = next.lng;
      }

      // Shortest way from last client back home
      const returnDist = calculateDistanceKm(curLat, curLng, startPoint.lat, startPoint.lng);
      totalDistanceKm += returnDist;
      rueckfahrtMin += estimateTravelMinutes(returnDist);
    } else {
      // If shifts have no linked client coordinates yet, estimate 15 min Anfahrt + 15 min Rückfahrt
      anfahrtMin += 15;
      rueckfahrtMin += 15;
    }
  }

  const careHours = Math.round((careMin / 60) * 10) / 10;
  const anfahrtHours = Math.round((anfahrtMin / 60) * 10) / 10;
  const rueckfahrtHours = Math.round((rueckfahrtMin / 60) * 10) / 10;
  const travelHours = Math.round(((anfahrtMin + betweenMin + rueckfahrtMin) / 60) * 10) / 10;
  const totalWorkedHours = Math.round((careHours + travelHours) * 10) / 10;
  const sollHours =
    fallbackSollHours ?? Math.round(employee.contractHours * 4.33 * 10) / 10;
  const saldoHours = Math.round((totalWorkedHours - sollHours) * 10) / 10;

  return {
    careHours,
    travelHours,
    anfahrtHours,
    rueckfahrtHours,
    totalWorkedHours,
    sollHours,
    saldoHours,
    workingDaysCount: byDate.size,
    totalDistanceKm: Math.round(totalDistanceKm * 10) / 10
  };
}

// 2-Opt and Nearest Neighbor Algorithm for Route Optimization
export function optimizeTourRoute(
  tour: Tour,
  allClients: Client[],
  allEmployees: Employee[],
  startHour: number = 7,
  startMinute: number = 0
): {
  optimizedTour: Tour;
  distanceSavedKm: number;
  timeSavedMinutes: number;
  co2SavedKg: number;
  warnings: string[];
} {
  const warnings: string[] = [];
  const assignedDriver = allEmployees.find(e => e.id === tour.driverId);

  // Fetch client objects for each stop
  const clientsInTour = tour.stops
    .map(stop => allClients.find(c => c.id === stop.clientId))
    .filter((c): c is Client => Boolean(c));

  if (clientsInTour.length <= 1) {
    return {
      optimizedTour: tour,
      distanceSavedKm: 0,
      timeSavedMinutes: 0,
      co2SavedKg: 0,
      warnings: []
    };
  }

  // Check qualifications for SGB V treatment care
  if (assignedDriver) {
    const hasFachkraftQual = assignedDriver.qualifications.some(
      q => q.includes('Fachkraft') || q.includes('Altenpfleger') || q.includes('Gesundheits') || q.includes('Wund')
    );
    for (const client of clientsInTour) {
      if (client.requiresQualifiedNurse && !hasFachkraftQual) {
        warnings.push(
          `Achtung: Patient ${client.name} benötigt SGB V Behandlungspflege, Fahrer ${assignedDriver.name} hat jedoch keine examinierte Fachkraft-Befähigung!`
        );
      }
    }
  }

  const startPoint = getDriverStartPoint(assignedDriver);

  // Calculate unoptimized initial distance
  let unoptimizedDistance = 0;
  let currentLat = startPoint.lat;
  let currentLng = startPoint.lng;
  for (const client of clientsInTour) {
    unoptimizedDistance += calculateDistanceKm(currentLat, currentLng, client.lat, client.lng);
    currentLat = client.lat;
    currentLng = client.lng;
  }
  // Return to start point
  unoptimizedDistance += calculateDistanceKm(currentLat, currentLng, startPoint.lat, startPoint.lng);
  unoptimizedDistance = Math.round(unoptimizedDistance * 10) / 10;

  // Nearest Neighbor Optimization from start point
  const unvisited = [...clientsInTour];
  const orderedClients: Client[] = [];
  let curLat = startPoint.lat;
  let curLng = startPoint.lng;

  while (unvisited.length > 0) {
    let nearestIdx = 0;
    let shortestDist = Infinity;

    for (let i = 0; i < unvisited.length; i++) {
      const dist = calculateDistanceKm(curLat, curLng, unvisited[i].lat, unvisited[i].lng);
      if (dist < shortestDist) {
        shortestDist = dist;
        nearestIdx = i;
      }
    }

    const nextClient = unvisited.splice(nearestIdx, 1)[0];
    orderedClients.push(nextClient);
    curLat = nextClient.lat;
    curLng = nextClient.lng;
  }

  // 2-Opt refinement for fine-tuning crossing paths
  let improved = true;
  while (improved) {
    improved = false;
    for (let i = 0; i < orderedClients.length - 1; i++) {
      for (let k = i + 1; k < orderedClients.length; k++) {
        // Calculate distance delta if we reverse segment i..k
        const prevA = i === 0 ? startPoint : orderedClients[i - 1];
        const nodeA = orderedClients[i];
        const nodeB = orderedClients[k];
        const nextB = k === orderedClients.length - 1 ? startPoint : orderedClients[k + 1];

        const currentDist =
          calculateDistanceKm(prevA.lat, prevA.lng, nodeA.lat, nodeA.lng) +
          calculateDistanceKm(nodeB.lat, nodeB.lng, nextB.lat, nextB.lng);

        const newDist =
          calculateDistanceKm(prevA.lat, prevA.lng, nodeB.lat, nodeB.lng) +
          calculateDistanceKm(nodeA.lat, nodeA.lng, nextB.lat, nextB.lng);

        if (newDist < currentDist - 0.2) {
          // Reverse sub-array
          const reversed = orderedClients.slice(i, k + 1).reverse();
          orderedClients.splice(i, k - i + 1, ...reversed);
          improved = true;
        }
      }
    }
  }

  // Calculate final optimized distance & timeline schedule
  let optimizedDistance = 0;
  let currentMinute = startHour * 60 + startMinute;
  curLat = startPoint.lat;
  curLng = startPoint.lng;

  const newStops: TourStop[] = [];

  for (let idx = 0; idx < orderedClients.length; idx++) {
    const c = orderedClients[idx];
    const travelKm = calculateDistanceKm(curLat, curLng, c.lat, c.lng);
    const travelMin = estimateTravelMinutes(travelKm);

    optimizedDistance += travelKm;
    // Runde Ankunftszeit & Pflegedauer auf volle Viertelstunden (00, 15, 30, 45)
    currentMinute = Math.round((currentMinute + travelMin) / 15) * 15;

    const arrivalTime = minutesToTime(currentMinute);
    const careDuration = Math.max(15, Math.round((c.durationMinutes || 60) / 15) * 15);
    const departureTime = minutesToTime(currentMinute + careDuration);
    currentMinute += careDuration;

    // Retain existing completion/vital data if stop already existed
    const existingStop = tour.stops.find(s => s.clientId === c.id);

    newStops.push({
      id: existingStop?.id || `stop-${tour.id}-${c.id}`,
      clientId: c.id,
      order: idx + 1,
      plannedArrival: arrivalTime,
      plannedDeparture: departureTime,
      actualArrival: existingStop?.actualArrival,
      actualDeparture: existingStop?.actualDeparture,
      status: existingStop?.status || 'pending',
      completedServices: existingStop?.completedServices || [],
      vitalRecord: existingStop?.vitalRecord,
      clientSignature: existingStop?.clientSignature,
      nurseNotes: existingStop?.nurseNotes
    });

    curLat = c.lat;
    curLng = c.lng;
  }

  // Add return distance to start point
  const returnKm = calculateDistanceKm(curLat, curLng, startPoint.lat, startPoint.lng);
  optimizedDistance = Math.round((optimizedDistance + returnKm) * 10) / 10;

  const distanceSaved = Math.max(0, Math.round((unoptimizedDistance - optimizedDistance) * 10) / 10);
  const timeSavedMinutes = Math.round((distanceSaved / 28) * 60);
  const co2SavedKg = Math.round(distanceSaved * 0.17 * 10) / 10; // ~170g CO2/km in city stop-and-go

  const updatedTour: Tour = {
    ...tour,
    stops: newStops,
    totalDistanceKm: optimizedDistance,
    unoptimizedDistanceKm: unoptimizedDistance,
    fuelSavedKm: distanceSaved,
    co2SavedKg: co2SavedKg,
    totalDurationMin: currentMinute - (startHour * 60 + startMinute)
  };

  return {
    optimizedTour: updatedTour,
    distanceSavedKm: distanceSaved,
    timeSavedMinutes,
    co2SavedKg,
    warnings
  };
}
