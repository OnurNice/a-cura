import { Employee, Client, Tour, Shift, Absence, PayrollRecord } from '../types';

export const A_CURA_HQ = {
  name: 'A-Cura Betreuungsdienst Wetzlar',
  address: 'Ostendstraße 10',
  zip: '35584',
  city: 'Wetzlar (Naunheim)',
  lat: 50.5795,
  lng: 8.5230,
  phone: '06441 / 7869627',
  mobile: '0157 / 54150233',
  email: 'sarac@a-cura.de',
  ikNumber: '460616286',
  taxNumber: '039 863 63051',
  owner: 'Mehtap Sarac'
};

export const INITIAL_EMPLOYEES: Employee[] = [
  {
    "id": "emp-1",
    "name": "Mehtap Sarac",
    "role": "PDL",
    "qualifications": [
      "Inhaberin & Leitung",
      "Basisqualifikation § 45a/b",
      "Pflegeberatung § 37.3",
      "Führerschein Kl. B"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "A-Cura Dienstfahrzeug",
    "phone": "0157 / 54150233",
    "email": "sarac@a-cura.de",
    "address": "Ostendstraße 10, 35584 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 0,
    "vacationDaysPerYear": 30,
    "remainingVacationDays": 30,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "MS",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": true
    }
  },
  {
    "id": "emp-2",
    "name": "Liudmyla Ozerova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "PKW / Führerschein (Kl. B)",
    "phone": "",
    "email": "Team61@jobcenter-lahn-dill.de",
    "address": "Ostendstraße 10, 35584 Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "LO",
    "pin": "7722",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": true
    }
  },
  {
    "id": "emp-3",
    "name": "Viktoriia Savitska",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "PKW / Führerschein (Kl. B)",
    "phone": "",
    "email": "",
    "address": "Katergasse 6, 35444 Biebertal",
    "lat": 50.64,
    "lng": 8.625,
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "VS",
    "pin": "4411",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": false,
      "bgwUnterweisung": true,
      "fuehrerschein": true
    }
  }
];

export const INITIAL_CLIENTS: Client[] = [
  {
    "id": "cl-1",
    "name": "Ahmet Zanbakoglu",
    "careLevel": 2,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "Z320311342",
    "address": "Falltorstr. 27a",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.577685,
    "lng": 8.494126,
    "phone": "01512192588",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-2",
    "name": "Alfred Staudt",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "L217570547",
    "address": "Scheller Straße 41",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.587366,
    "lng": 8.544553,
    "phone": "06441-61740",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-3",
    "name": "Ali Evlic",
    "careLevel": 2,
    "healthInsurance": "IKK classic",
    "insuranceNumber": "",
    "address": "Berg Str. 32",
    "zip": "35580",
    "city": "Wetzlar",
    "lat": 50.534578,
    "lng": 8.490725,
    "phone": "06441 - 26182",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di"
    ],
    "preferredTime": "09:20 - 11:35",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · IKK classic",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-3",
    "visitInterval": "biweekly"
  },
  {
    "id": "cl-4",
    "name": "Ali Yesilbas",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "J853770171",
    "address": "Nauborner Str. 70",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.547,
    "lng": 8.503427,
    "phone": "0176-32151809",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-5",
    "name": "Ali Öztürk",
    "careLevel": 3,
    "healthInsurance": "Barmer",
    "insuranceNumber": "J886779559",
    "address": "Nauborner Str. 72",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.546876,
    "lng": 8.503462,
    "phone": "0172/9814799",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-6",
    "name": "Aliye Rüzgar",
    "careLevel": 2,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "C418854796",
    "address": "Graben Str. 20",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.596587,
    "lng": 8.419645,
    "phone": "0175-1163981",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-7",
    "name": "Andrea Rentzos",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "R695631210",
    "address": "Lampergraten 58",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.566789,
    "lng": 8.485806,
    "phone": "0177-4941482",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "preferredTime": "13:00 - 16:00",
    "durationMinutes": 180,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-3",
    "visitInterval": "monthly"
  },
  {
    "id": "cl-8",
    "name": "Anke Frank",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "T515672325",
    "address": "Auf dem Hauserberg 4",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.559218,
    "lng": 8.507712,
    "phone": "06441- 42 185",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-9",
    "name": "Anna Egger",
    "careLevel": 2,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "N838682335",
    "address": "Lessing Straße 1",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.543056,
    "lng": 8.527284,
    "phone": "0175-7749945",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-10",
    "name": "Anneliese Kühne",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "D348035785",
    "address": "Schellweg 15",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.570332,
    "lng": 8.496491,
    "phone": "01707232721 15",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-11",
    "name": "Anneliese Neubauer",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "F353292235",
    "address": "Am Kreuzberg 4",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.631074,
    "lng": 8.396127,
    "phone": "06440-1238",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-12",
    "name": "Anneliese Wilhelmi",
    "careLevel": 2,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "M022746373",
    "address": "Berg Str. 21",
    "zip": "35583",
    "city": "Wetzlar",
    "lat": 50.562071,
    "lng": 8.526984,
    "phone": "0163-9785628",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-13",
    "name": "Aras Sarac",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.575,
    "lng": 8.504,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": false,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": true,
      "agb": false,
      "vollmacht": false
    }
  },
  {
    "id": "cl-14",
    "name": "Arif Dogan",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Hermannsteiner Str. 27 A",
    "zip": "35576",
    "city": "wehlas",
    "lat": 50.578,
    "lng": 8.504,
    "phone": "0163-2261711",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-15",
    "name": "Artur Gottwald",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "C002575312",
    "address": "Schanzenweg 1",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.588512,
    "lng": 8.555995,
    "phone": "0151 - 20762692 1",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-16",
    "name": "Ayse Tezcan",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Niedergirmeser Weg 60",
    "zip": "35576",
    "city": "Lietlar",
    "lat": 50.563,
    "lng": 8.508,
    "phone": "0157-57323276",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-17",
    "name": "Ayse Yasa",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "W915577742",
    "address": "Steubenstr. 2",
    "zip": "35576",
    "city": "Wellar",
    "lat": 50.566,
    "lng": 8.508,
    "phone": "0157-36221681",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-18",
    "name": "Aysun Öztürk",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.569,
    "lng": 8.508,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": false,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": false,
      "agb": false,
      "vollmacht": false
    }
  },
  {
    "id": "cl-19",
    "name": "Barbara Bambach",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "W925145078",
    "address": "Linsenbergstr. 17A",
    "zip": "35586",
    "city": "Uchlarl",
    "lat": 50.572,
    "lng": 8.508,
    "phone": "06441 1239",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-20",
    "name": "Baris Kömürcü",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Steinweg 8",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5826,
    "lng": 8.487781,
    "phone": "0163 - 4817938",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-21",
    "name": "Bekir Usluoglu",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "F067879879",
    "address": "Wilhelm St. 75",
    "zip": "35392",
    "city": "Gießen",
    "lat": 50.576394,
    "lng": 8.672904,
    "phone": "015738403355",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-22",
    "name": "Belgin Kol",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "U092110364",
    "address": "Naunheimer Str. 30",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.576243,
    "lng": 8.506925,
    "phone": "0170-1219576",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-23",
    "name": "Birgit Frei",
    "careLevel": 2,
    "healthInsurance": "Barmer",
    "insuranceNumber": "C256105883",
    "address": "Solmser Str. 14 B",
    "zip": "35578",
    "city": "WZ",
    "lat": 50.563,
    "lng": 8.512,
    "phone": "0155-10922573",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-24",
    "name": "Brigitte Erika Schneider",
    "careLevel": 2,
    "healthInsurance": "KKH",
    "insuranceNumber": "I320448930",
    "address": "Münchgraben 5",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.5759,
    "lng": 8.558662,
    "phone": "06441- 63478",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · KKH",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-25",
    "name": "Brigitte Fornoff",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "Q095257206",
    "address": "Gartenweg 9 A",
    "zip": "35582",
    "city": "Wetzlar",
    "lat": 50.561948,
    "lng": 8.596748,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-26",
    "name": "Brigitte Maul-Peifer",
    "careLevel": 2,
    "healthInsurance": "KKH",
    "insuranceNumber": "",
    "address": "Taunusstr. 25",
    "zip": "35578",
    "city": "Weklar",
    "lat": 50.572,
    "lng": 8.512,
    "phone": "06441-73769",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · KKH",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-27",
    "name": "Burak Muhammed Kazan",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "V808127001",
    "address": "Zum Engelstal 45",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.58832,
    "lng": 8.492946,
    "phone": "0176- 20016437",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-28",
    "name": "Cavidan Köker",
    "careLevel": 2,
    "healthInsurance": "Barmer",
    "insuranceNumber": "Q798799433",
    "address": "Niedergimeser Weg 59",
    "zip": "35576",
    "city": "cZ",
    "lat": 50.08727,
    "lng": 14.398032,
    "phone": "01704866048",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-29",
    "name": "Celal Yenigün",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "L054684237",
    "address": "Unter dem Nußbaum 13",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.54463,
    "lng": 8.534625,
    "phone": "0173-9356992 22",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-30",
    "name": "Cemal Yücel",
    "careLevel": 1,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "X068208026",
    "address": "Gabelsbergerstr. 34",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.568933,
    "lng": 8.503584,
    "phone": "0177-9607266",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-31",
    "name": "Cemile Dogan",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "Q120679594",
    "address": "Bahnhof Straße 28",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.599576,
    "lng": 8.38307,
    "phone": "0163-1331757",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-32",
    "name": "Christa Patzner",
    "careLevel": 2,
    "healthInsurance": "Barmer",
    "insuranceNumber": "",
    "address": "Ernst-Moritz-Arndt-Str. 2",
    "zip": "35625",
    "city": "Hüttenberg",
    "lat": 50.5117,
    "lng": 8.5542,
    "phone": "0176-61233993",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-33",
    "name": "Christel Berg",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "V173853256",
    "address": "Forstbachstr. 28",
    "zip": "35625",
    "city": "Hüttenberg",
    "lat": 50.500993,
    "lng": 8.505318,
    "phone": "015733878967",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-34",
    "name": "Christel Keul",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A655902387",
    "address": "Schul Straße 4",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.587068,
    "lng": 8.549715,
    "phone": "0155-68226855",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di"
    ],
    "preferredTime": "10:00 - 12:15",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-2",
    "visitInterval": "weekly"
  },
  {
    "id": "cl-35",
    "name": "Christel Peuß-Härtel",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "Q633811456",
    "address": "Am Rühling 24",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.580829,
    "lng": 8.588579,
    "phone": "06441-9527 257 01",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-36",
    "name": "Christiane Kaschte",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "E983142620",
    "address": "Frankfurter Straße 3c",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.554153,
    "lng": 8.507391,
    "phone": "06441- 952040 017",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-37",
    "name": "Christina Kriegel",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "P407324862",
    "address": "Silhöfer Aue 3",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.549259,
    "lng": 8.487486,
    "phone": "06441- 926771",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-38",
    "name": "Christine Bennek",
    "careLevel": 2,
    "healthInsurance": "BKK",
    "insuranceNumber": "",
    "address": "Uhlandstr. 2",
    "zip": "35578",
    "city": "Wz",
    "lat": 50.566,
    "lng": 8.52,
    "phone": "06441-75746",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · BKK",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-39",
    "name": "Christine Köppert",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "X410985737",
    "address": "Dillblick 1",
    "zip": "35630",
    "city": "Ehningshausen",
    "lat": 50.569,
    "lng": 8.52,
    "phone": "06443-818210",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-40",
    "name": "Christine Liebermann",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "B383360201",
    "address": "Freden SH. 2",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.587629,
    "lng": 8.493196,
    "phone": "06441- 3079138",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-41",
    "name": "Claudia Jung",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Beliner Ring 56",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.566789,
    "lng": 8.485806,
    "phone": "06441-4482068",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mi"
    ],
    "preferredTime": "12:00 - 14:15",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-3",
    "visitInterval": "weekly"
  },
  {
    "id": "cl-42",
    "name": "Claus Brünger",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "K514134971",
    "address": "Uhland Straße 30",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.594535,
    "lng": 8.551005,
    "phone": "06441- 62503",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Fr"
    ],
    "preferredTime": "09:50 - 12:20",
    "durationMinutes": 150,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-3",
    "visitInterval": "monthly"
  },
  {
    "id": "cl-43",
    "name": "Constanze Wolfram",
    "careLevel": 3,
    "healthInsurance": "IKK classic",
    "insuranceNumber": "L588192430",
    "address": "Am Pfad 5",
    "zip": "35625",
    "city": "Hütenberg",
    "lat": 53.234155,
    "lng": 8.542182,
    "phone": "0162-9005033",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · IKK classic",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-44",
    "name": "David Weckert",
    "careLevel": 2,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "V030349763",
    "address": "Helenen Str. 37",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.591645,
    "lng": 8.457374,
    "phone": "015170892711",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-45",
    "name": "Destegül Arlun",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.566,
    "lng": 8.524,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": false,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": true,
      "agb": false,
      "vollmacht": false
    }
  },
  {
    "id": "cl-46",
    "name": "Dieter Jung",
    "careLevel": 2,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "F278025468",
    "address": "Heine Str. 18",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.585078,
    "lng": 8.523316,
    "phone": "06441 - 31517",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-47",
    "name": "Doris Herrmann",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "S442894743",
    "address": "Weiherst. 2",
    "zip": "35578",
    "city": "Weklar",
    "lat": 50.572,
    "lng": 8.524,
    "phone": "06441-447063",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-48",
    "name": "Doris Lenkl",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Solmserweg 45",
    "zip": "35580",
    "city": "Wetzlar",
    "lat": 50.534698,
    "lng": 8.496594,
    "phone": "06441 - 26620 015",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": false,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-49",
    "name": "Döndü Kayabasi",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "X741062929",
    "address": "Stettiner Weg 3",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.592076,
    "lng": 8.37299,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-50",
    "name": "Döndü Özen",
    "careLevel": 4,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "H075276975",
    "address": "Ostendstr. 36",
    "zip": "35584",
    "city": "WZ",
    "lat": 50.56,
    "lng": 8.528,
    "phone": "0178-9350918 24",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-51",
    "name": "Hildegard Soika",
    "careLevel": 1,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "L856153686",
    "address": "Linsenberg 18",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.573647,
    "lng": 8.493084,
    "phone": "0172-5925311",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-52",
    "name": "Dorothea Lotz",
    "careLevel": 3,
    "healthInsurance": "Barmer",
    "insuranceNumber": "K112009781",
    "address": "Feld Str. 11",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.602373,
    "lng": 8.386627,
    "phone": "06443- 9351",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1941-03-30"
  },
  {
    "id": "cl-53",
    "name": "Dorothee Hocks",
    "careLevel": 3,
    "healthInsurance": "Hanseatische Krankenkasse",
    "insuranceNumber": "P713231500",
    "address": "Wilhelm Str. 45",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.583727,
    "lng": 8.53139,
    "phone": "0177-8395912",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Hanseatische Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-54",
    "name": "Durdu Karadag",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Weingartenstr. 33",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.589089,
    "lng": 8.471907,
    "phone": "015783517763",
    "emergencyContact": {
      "name": "DAK .",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1936-03-10"
  },
  {
    "id": "cl-55",
    "name": "Edith Schatton",
    "careLevel": 2,
    "healthInsurance": "KKH Kaufmännische Krankenkasse",
    "insuranceNumber": "0157554450Kr",
    "address": "Schwalbengraben 64",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.565709,
    "lng": 8.479801,
    "phone": "06441- 53388",
    "emergencyContact": {
      "name": "Netfo - 13.Nov. 2024.",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:20 - 12:20",
    "durationMinutes": 180,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · KKH Kaufmännische Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1950-12-19",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-56",
    "name": "Elfriede Christine Haus",
    "careLevel": 1,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Grund str. 83",
    "zip": "35606",
    "city": "Solms",
    "lat": 50.557072,
    "lng": 8.436651,
    "phone": "06441-54158",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-57",
    "name": "Elisabeth Bohn",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Schwalbengraben 118",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.566043,
    "lng": 8.476423,
    "phone": "06441-4484217",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1950-11-18"
  },
  {
    "id": "cl-58",
    "name": "Elisabeth Kotyrba",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "0891461871Kr",
    "address": "Uhlandstr. 1",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "06441-4482776",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-59",
    "name": "Elke Eichner",
    "careLevel": 2,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "V428334314",
    "address": "Mühl Str. 26 A",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441-952452",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-60",
    "name": "Elke Kötel",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "E945884766",
    "address": "Waldgimeser Str. 67",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441-34102",
    "emergencyContact": {
      "name": "E945884766",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1939-07-22"
  },
  {
    "id": "cl-61",
    "name": "Ellen Heger",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Aßlarer St. 8B",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "06441 - 30499",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1955-03-14"
  },
  {
    "id": "cl-62",
    "name": "Elvira Raddy",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "N217346306",
    "address": "Lampertsgraben 12",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441-6713766",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1954-04-13"
  },
  {
    "id": "cl-63",
    "name": "Emine Demirboga",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": false,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": false,
      "agb": false,
      "vollmacht": false
    }
  },
  {
    "id": "cl-64",
    "name": "Emine Demirkol",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Silcher Str. 17",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0157-30959849",
    "emergencyContact": {
      "name": "Aok Hessen",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "13:30 - 15:45",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-65",
    "name": "Emine Evllic",
    "careLevel": 3,
    "healthInsurance": "IKK classic",
    "insuranceNumber": "",
    "address": "Berg Str. 32",
    "zip": "35580",
    "city": "Wetzlar",
    "lat": 50.575,
    "lng": 8.525,
    "phone": "06441 - 26182",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · IKK classic",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1955-12-10"
  },
  {
    "id": "cl-66",
    "name": "Emine Kahraman",
    "careLevel": 1,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "D961728740",
    "address": "Former Straße 43",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "015901300636 03",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1953-03-03"
  },
  {
    "id": "cl-67",
    "name": "Emine Karabagca",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Niedergirmeser Weg 43",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "",
    "emergencyContact": {
      "name": "Y195568176Ś",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1948-04-01"
  },
  {
    "id": "cl-68",
    "name": "Emine Pamukcu",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0176-48082988",
    "emergencyContact": {
      "name": "3, са. 2024 :",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Fr"
    ],
    "visitInterval": "monthly",
    "preferredTime": "13:50 - 16:50",
    "durationMinutes": 180,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-69",
    "name": "Emine Sezgin",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Siechhof 10",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "017624228224",
    "emergencyContact": {
      "name": "24.04.1940, TR (Belalan Kågü)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1940-04-24"
  },
  {
    "id": "cl-70",
    "name": "Emmi Rühl",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "P440432441",
    "address": "Eichenweg 22",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "06441-62960",
    "emergencyContact": {
      "name": "30.04.1935,",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1935-04-30"
  },
  {
    "id": "cl-71",
    "name": "Erika Heintz",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Am Pfad 3",
    "zip": "35625",
    "city": "Hüttenberg",
    "lat": 50.495,
    "lng": 8.605,
    "phone": "06441 - 74486",
    "emergencyContact": {
      "name": "Privat . DBK (RG an Ehemann)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": false,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1945-06-11"
  },
  {
    "id": "cl-72",
    "name": "Erika Schäfer",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "In den Treppen 23",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441-33571",
    "emergencyContact": {
      "name": "19.09.25 Wetzlar",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-73",
    "name": "Erika Wagner",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Uhland Sts.30",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "06441-62503",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Fr"
    ],
    "visitInterval": "monthly",
    "preferredTime": "09:50 - 12:20",
    "durationMinutes": 150,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1940-05-26",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-74",
    "name": "Fatema Alhamada",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "T451745945",
    "address": "Mehtap Sarac",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": false,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1990-05-07"
  },
  {
    "id": "cl-75",
    "name": "Gabi Kober",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Wannung un",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441-42844",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-76",
    "name": "Gabriele Ramlow",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A294587482",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "",
    "emergencyContact": {
      "name": "Wetta 20.02.2024",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-77",
    "name": "Ganimet Kurtulus",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "K110300230",
    "address": "Ichel häuser Str.30",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "0163 6350172 10",
    "emergencyContact": {
      "name": "Ehringshausen, 31.05.23",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1966-05-10"
  },
  {
    "id": "cl-78",
    "name": "Gelinde Gottwald",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "K854649432",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0151-20762692 17",
    "emergencyContact": {
      "name": "Tanya Weber",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1950-02-21"
  },
  {
    "id": "cl-79",
    "name": "Georg Demand",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "0600500929Kr",
    "address": "Fröbelst. 6",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441-382954",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": false,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-80",
    "name": "Gerd Hecker",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Schäne Aussicht 1A",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "0172-6976136",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1957-11-23"
  },
  {
    "id": "cl-81",
    "name": "Gerd-Willi Mentel",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Schöne Aussicht 20",
    "zip": "35585",
    "city": "Wetzlar",
    "lat": 50.555,
    "lng": 8.46,
    "phone": "06446 921830 14",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-82",
    "name": "Gerda Knop",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A723679738",
    "address": "Weingartenstr. 58",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441-32637",
    "emergencyContact": {
      "name": "02.04. 1945, Wehler",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1945-04-02"
  },
  {
    "id": "cl-83",
    "name": "Gerda Kreuter",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "V439694029",
    "address": "Am Rothdor 1",
    "zip": "35606",
    "city": "Solms",
    "lat": 50.538,
    "lng": 8.405,
    "phone": "06442-8228",
    "emergencyContact": {
      "name": "AOK Hessen",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1941-02-17"
  },
  {
    "id": "cl-84",
    "name": "Gerda Schneider",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "W953308776",
    "address": "Gebrüder Grimum Str. 20",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "06441- 8",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1942-06-04"
  },
  {
    "id": "cl-85",
    "name": "Gerlinde Ahrens",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Faltor Str. 11",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "0162- 9083920",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "09:30 - 11:45",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1945-01-11",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-86",
    "name": "Gerlinde Bittner",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Wetzlarer Str. 10",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441- 31954",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1952-11-20"
  },
  {
    "id": "cl-87",
    "name": "Gisela Martin",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "R831132356",
    "address": "Eichendorf Str. 18",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "06441-9828840",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1944-10-15"
  },
  {
    "id": "cl-88",
    "name": "Gisela Staudt",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "E942124762",
    "address": "Scheller Str. 41",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "06441-61740",
    "emergencyContact": {
      "name": "Petra Schäfer (Talker)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Fr"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "10:00 - 12:30",
    "durationMinutes": 150,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1938-08-10",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-89",
    "name": "Gudrun Mohr",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0151-12336722",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Do"
    ],
    "visitInterval": "monthly",
    "preferredTime": "11:00 - 13:15",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1967-05-24",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-90",
    "name": "Gülfüz Zamur",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "H214298839",
    "address": "Ober der Reinwiese 2",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "0176-31138518",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1963-03-25"
  },
  {
    "id": "cl-91",
    "name": "Gülhanim Yücel",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "babelsbergersts. 34",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0177-9607266 21",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1957-02-25"
  },
  {
    "id": "cl-92",
    "name": "Gülnahar Bingöl",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "V489382117",
    "address": "Weingartenstr. 31A",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441-73689",
    "emergencyContact": {
      "name": "Dilan Bingöl",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1956-01-20"
  },
  {
    "id": "cl-93",
    "name": "Gülsen Eldek",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Bebelplatz 1",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "0163 - 3341788",
    "emergencyContact": {
      "name": "Semire 6l9um",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-94",
    "name": "Gülüzar Canerik",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "B147643849",
    "address": "Am Simberg 33",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "01520-1002262 21",
    "emergencyContact": {
      "name": "Meral Canenk",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-95",
    "name": "Günter Meyer",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Hermann Str. 59",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441-95074",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Do"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "09:20 - 11:35",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1950-01-08",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-96",
    "name": "Halil Kol",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "A514957545",
    "address": "Former Str. 47 A",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-97",
    "name": "Hamide Özkan",
    "careLevel": 1,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "B051346439",
    "address": "Heckwiese 33",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "0179-3298211",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1954-01-02"
  },
  {
    "id": "cl-98",
    "name": "Hanim Sarac",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "V292730565",
    "address": "",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "0179 1119 254",
    "emergencyContact": {
      "name": "Weklar, 08.05.23",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-99",
    "name": "Hans Georg Langenbrinck",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "H633268182",
    "address": "Lahnbergweg 18",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "",
    "emergencyContact": {
      "name": "Bamer",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1930-04-25"
  },
  {
    "id": "cl-100",
    "name": "Harald Georg Hans",
    "careLevel": 1,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "N835391880",
    "address": "Stadion Str. 17",
    "zip": "35606",
    "city": "Solms",
    "lat": 50.538,
    "lng": 8.405,
    "phone": "06442-23922",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-101",
    "name": "Hasan Köker",
    "careLevel": 3,
    "healthInsurance": "Barmer",
    "insuranceNumber": "X831640065",
    "address": "Niedergirmeser Weg 59",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0176-23266783",
    "emergencyContact": {
      "name": "Barmer",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-102",
    "name": "Hatice Karabagca",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "H275551843",
    "address": "Wiesen Str. 2b",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "0176-70344465",
    "emergencyContact": {
      "name": "3 ca. 2024, Januar",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1976-12-01"
  },
  {
    "id": "cl-103",
    "name": "Hava Evli",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "D060681600",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "015786792010 03",
    "emergencyContact": {
      "name": "Hülya Euli",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1965-01-10"
  },
  {
    "id": "cl-104",
    "name": "Heidemarie Brosch",
    "careLevel": 1,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Schwalbergraben 86",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441- 53649",
    "emergencyContact": {
      "name": "06.02.2026ÍîÍš",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mi"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "09:20 - 11:35",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1945-06-18",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-105",
    "name": "Heinz-Werner Künz",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Berliner Str. 34",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "0170-4103511",
    "emergencyContact": {
      "name": "DAK.",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1945-08-13"
  },
  {
    "id": "cl-106",
    "name": "Helga Baumert",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "R300884840",
    "address": "Lauterst: 40",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "06441 - 62897",
    "emergencyContact": {
      "name": "R300884840",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1940-06-06"
  },
  {
    "id": "cl-107",
    "name": "Helmut Bartel",
    "careLevel": 3,
    "healthInsurance": "Barmer",
    "insuranceNumber": "K739608219",
    "address": "Lampelbgraben 32",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441/53350",
    "emergencyContact": {
      "name": "Barmer",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1939-02-12"
  },
  {
    "id": "cl-108",
    "name": "Hilde Meyer",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Hermann Str. 59",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441-95074",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Do"
    ],
    "visitInterval": "monthly",
    "preferredTime": "12:45 - 15:15",
    "durationMinutes": 150,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1952-04-08",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-109",
    "name": "Hildegard Deibel",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "4734509521Kr",
    "address": "Oder Weg 9",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "06441 - 33395",
    "emergencyContact": {
      "name": "Deibel-Schmidt Juda (Faher)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1932-01-24"
  },
  {
    "id": "cl-110",
    "name": "Hülya Arslan",
    "careLevel": 5,
    "healthInsurance": "BAHN-BKK",
    "insuranceNumber": "R928375852",
    "address": "Bahnhof Str. 14 A",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "015901417722",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 5 · BAHN-BKK",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1986-01-25"
  },
  {
    "id": "cl-111",
    "name": "Hülya Özcelik",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0152 18064896",
    "emergencyContact": {
      "name": "Tel.: 06441- 23211",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1963-08-05"
  },
  {
    "id": "cl-112",
    "name": "Hülya Özen",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "N778100645",
    "address": "Blasbaches Str. 27",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441-3092872/0157",
    "emergencyContact": {
      "name": "Dudu Özen (Tochter)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Do"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "13:00 - 15:15",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1971-10-10",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-113",
    "name": "Hülya Özen Niedergirmes",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "N633231332",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "015114003318",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1976-10-08"
  },
  {
    "id": "cl-114",
    "name": "Hüseyin Pamukci",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Am Festplatz 11",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "017648082988 18",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1965-06-14"
  },
  {
    "id": "cl-115",
    "name": "Hüsnühsa Simsek",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Gutleutsir. 16",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "015110796398 06",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1968-05-01"
  },
  {
    "id": "cl-116",
    "name": "Ibrahim Al Khanee",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "C314505351",
    "address": "Former Str. 42",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0172-2691388",
    "emergencyContact": {
      "name": "Aok • Hessen",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-117",
    "name": "Ibrahim Arikan",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "D804433464",
    "address": "Ludwigstraße 11",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "0176-62069260",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1961-01-21"
  },
  {
    "id": "cl-118",
    "name": "Ida Putz",
    "careLevel": 5,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Rodheimer Str. 7a",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "06441 -8059209",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Fr"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "12:45 - 15:00",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 5 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-119",
    "name": "Ilona Weber",
    "careLevel": 3,
    "healthInsurance": "Barmer",
    "insuranceNumber": "3199490543Kr",
    "address": "Weimarer Str. 6",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "06441-65163",
    "emergencyContact": {
      "name": "Naldgens, d. 12.02.2026",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Fr"
    ],
    "visitInterval": "monthly",
    "preferredTime": "12:45 - 15:00",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-120",
    "name": "Ilse Jung",
    "careLevel": 1,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Östereicher Str. 4",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0177-2464889",
    "emergencyContact": {
      "name": "26.12.1926, Breitscheich",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di",
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "10:00 - 12:30",
    "durationMinutes": 150,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1926-12-26",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-121",
    "name": "Ingeborg Keiner",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "M351618775Kr",
    "address": "Sichsenweg 1",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "06441/ 22",
    "emergencyContact": {
      "name": "DAK fesindheit",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-122",
    "name": "Ingrid Günther",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06411- 3092844",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1941-08-26"
  },
  {
    "id": "cl-123",
    "name": "Ingrid Müller",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "R802272534",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0176-51896962",
    "emergencyContact": {
      "name": "06.12,23",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-124",
    "name": "Irmgard Demand",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Fföbelstr. 6",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441 - 382954",
    "emergencyContact": {
      "name": "03.09.39, wehlar",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": false,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-125",
    "name": "Ismail Yesilbas",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "Q800855247",
    "address": "Mehtap Sarac",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di"
    ],
    "visitInterval": "monthly",
    "preferredTime": "12:00 - 14:30",
    "durationMinutes": 150,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": false,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1940-02-14",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-126",
    "name": "Ismet Türkeköle",
    "careLevel": 2,
    "healthInsurance": "Hanseatische Krankenkasse",
    "insuranceNumber": "",
    "address": "Herder Straße 24",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "0174-9187458 14",
    "emergencyContact": {
      "name": "W310225947Ś",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Hanseatische Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1942-02-22"
  },
  {
    "id": "cl-127",
    "name": "Iyvenne Weingart",
    "careLevel": 4,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "Q918772571",
    "address": "Wehlarer Str. 43",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0176-54509660",
    "emergencyContact": {
      "name": "Wo 110625",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Do"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "13:30 - 15:45",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-128",
    "name": "Johann Penner",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A944524244",
    "address": "Schul Str. 36",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "015782584126 26",
    "emergencyContact": {
      "name": "20.10. 1951, Russland",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1951-10-20"
  },
  {
    "id": "cl-129",
    "name": "Jurgen Sahm",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Hohe Str. 59",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0177-844 5455",
    "emergencyContact": {
      "name": "22:02.1943",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-130",
    "name": "Justin Gombel",
    "careLevel": 3,
    "healthInsurance": "BKK",
    "insuranceNumber": "V290635903K",
    "address": "V 2 906",
    "zip": "35903",
    "city": "Krankenkasse",
    "lat": 50.562,
    "lng": 8.505,
    "phone": "0151- 70072704",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · BKK",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-131",
    "name": "Jutta Ferber",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Im Hofacker 5",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "015140202690",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-132",
    "name": "Jutta Späth",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "06441- 36153",
    "emergencyContact": {
      "name": "12:0u. 1932, Wehls",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-133",
    "name": "Jähne Siegrid",
    "careLevel": 1,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "N856090371",
    "address": "Lampelsgraben 10",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441- 4470126",
    "emergencyContact": {
      "name": "Netia 12:224",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mi"
    ],
    "visitInterval": "weekly",
    "preferredTime": "10:20 - 12:35",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1954-10-08",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-134",
    "name": "Kaan Asaf Yildirim",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Waldgirmeser Str. 41",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "01742603671",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-135",
    "name": "Kamile Yüksel",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "Q319297806",
    "address": "Mehtap Sarac",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": false,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1946-08-20"
  },
  {
    "id": "cl-136",
    "name": "Karin Scheid",
    "careLevel": 2,
    "healthInsurance": "KKH Kaufmännische Krankenkasse",
    "insuranceNumber": "0216045650Kr",
    "address": "Scheidweg 11",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "0170-4617866",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "12:00 - 14:15",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · KKH Kaufmännische Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1962-12-19",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-137",
    "name": "Katja Gärtner",
    "careLevel": 1,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "V034990889",
    "address": "Berliner Str. 34",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "0170-4103511",
    "emergencyContact": {
      "name": "Lahnau, 4.9.2025ł",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mi"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "12:45 - 15:00",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-138",
    "name": "Katrin Klose",
    "careLevel": 1,
    "healthInsurance": "Barmer",
    "insuranceNumber": "",
    "address": "•Naubomer Str. 128",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "0176-81678651",
    "emergencyContact": {
      "name": "6.5.2026 Wetlar",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1976-02-10"
  },
  {
    "id": "cl-139",
    "name": "Kaya Bingöl",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "L154732104",
    "address": "Weingartenstr. 31A",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441-73689",
    "emergencyContact": {
      "name": "Dilan Bingöl",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1957-12-05"
  },
  {
    "id": "cl-140",
    "name": "Kemal Dogan",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "D454647516",
    "address": "Bahnhofstr. 28",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "0163-133 1757",
    "emergencyContact": {
      "name": "01.01.40, Baybut",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-141",
    "name": "Klaus Bambach",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Linsenberg Str. 17A",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "06441 - 1239",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-142",
    "name": "Klaus Clausen",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Magdalenenhäuser 11",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "06441-8058360",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1964-04-14"
  },
  {
    "id": "cl-143",
    "name": "Klaus Ferber-verstorben 14.05.2026",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Gotenweg 12",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "06441-61882",
    "emergencyContact": {
      "name": "Fabel, Gabriele (Tochter)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1939-10-18"
  },
  {
    "id": "cl-144",
    "name": "Krista Langenbrinck",
    "careLevel": 1,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Lahnbergweg 18",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "06441 - 47535",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1936-05-02"
  },
  {
    "id": "cl-145",
    "name": "Leyla Yasa",
    "careLevel": 4,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Niedergimeser Weg 37",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0176 - 23795105",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-146",
    "name": "Lina Philipps",
    "careLevel": 5,
    "healthInsurance": "BKK",
    "insuranceNumber": "D223986437",
    "address": "Im Stiegel 19",
    "zip": "35583",
    "city": "Wetzlar",
    "lat": 50.562,
    "lng": 8.545,
    "phone": "015754473358",
    "emergencyContact": {
      "name": "D223986437",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 5 · BKK",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "2015-07-08"
  },
  {
    "id": "cl-147",
    "name": "Lothar Schmidt",
    "careLevel": 4,
    "healthInsurance": "Knappschaft",
    "insuranceNumber": "4020728169",
    "address": "Lauter Str. 58",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "06441-66100",
    "emergencyContact": {
      "name": "Karina Wer (Tachter)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "12:30 - 14:45",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · Knappschaft",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1950-05-07",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-148",
    "name": "Makbule Arslan",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "E395370280",
    "address": "Herder St. 14",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441- 445798",
    "emergencyContact": {
      "name": "Hülya Arslan (Tochter)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1953-04-07"
  },
  {
    "id": "cl-149",
    "name": "Marga Künz",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "B481527838",
    "address": "Belinnerstr. 34",
    "zip": "35633",
    "city": "Lahnau",
    "lat": 50.585,
    "lng": 8.565,
    "phone": "",
    "emergencyContact": {
      "name": "Katja. Kuenz@t-online.de",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-150",
    "name": "Maria Demand",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "B066532114",
    "address": "Waldgimeser Str. 20",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441/1353",
    "emergencyContact": {
      "name": "Pia Kunz",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1939-08-28"
  },
  {
    "id": "cl-151",
    "name": "Marianne Zihms",
    "careLevel": 2,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "",
    "address": "Wellergasse 20",
    "zip": "35582",
    "city": "Wetzlar",
    "lat": 50.542,
    "lng": 8.575,
    "phone": "0176-42919751",
    "emergencyContact": {
      "name": "John Zihms",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1966-07-01"
  },
  {
    "id": "cl-152",
    "name": "Marie Männer",
    "careLevel": 1,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Lampersgraten 4",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441-7867386",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1944-08-08"
  },
  {
    "id": "cl-153",
    "name": "Mechthild Pecher",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "4325578612Kr",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441 - 770377",
    "emergencyContact": {
      "name": "Anja Gross",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "monthly",
    "preferredTime": "10:00 - 12:15",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-154",
    "name": "Mehmet Emin Simsek",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "F208875628",
    "address": "butlentstr. 16",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "",
    "emergencyContact": {
      "name": "AOk. Hessen",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1964-01-03"
  },
  {
    "id": "cl-155",
    "name": "Mehmetali Özdemir",
    "careLevel": 4,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "K731684210",
    "address": "Weingatenstr. 33",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "015783517763",
    "emergencyContact": {
      "name": "DAK .",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "2010-03-11"
  },
  {
    "id": "cl-156",
    "name": "Meliha Yildiztepe",
    "careLevel": 4,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "R685452472",
    "address": "zelterstr. 11",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0163-2116619",
    "emergencyContact": {
      "name": "Lena Yildız Tepe",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1949-02-25"
  },
  {
    "id": "cl-157",
    "name": "Metin Duman",
    "careLevel": 2,
    "healthInsurance": "BKK",
    "insuranceNumber": "",
    "address": "Mühlbach Straße 30",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "0176-57938252",
    "emergencyContact": {
      "name": "01.10.1960 , Trabron TR",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · BKK",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1960-10-01"
  },
  {
    "id": "cl-158",
    "name": "Metin Keles",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Lempstr. 55 A",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "0152068187",
    "emergencyContact": {
      "name": "10:11. 1960, Eszincan",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-159",
    "name": "Michael Schatton-Privatversich",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Schwalbengraben 64",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0170-8308572",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "13:00 - 15:15",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": false,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-160",
    "name": "Milonika Ponjavusic",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "K438005216",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "01785980653",
    "emergencyContact": {
      "name": "24:01.49, Serbien",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": false,
      "vollmacht": false
    }
  },
  {
    "id": "cl-161",
    "name": "Nasrin Ghadirian Marnani",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "01578-4615981",
    "emergencyContact": {
      "name": "Rechtung an Calen Dill Kreis",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mi"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "12:45 - 15:00",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1962-02-13",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-162",
    "name": "Nazik Aksoy",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "T968670747",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "01578-6792010 21",
    "emergencyContact": {
      "name": "23:01.1959",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mi"
    ],
    "visitInterval": "weekly",
    "preferredTime": "10:00 - 12:15",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-163",
    "name": "Nejla Aslan",
    "careLevel": 5,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Diedergirmeser Weg 45",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0152 23042103",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 5 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1964-07-05"
  },
  {
    "id": "cl-164",
    "name": "Neslehan Öztürk",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "R248459883",
    "address": "Linsenberg 4",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "017661396015",
    "emergencyContact": {
      "name": "Essa Yildırım (Tachter)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1967-07-29"
  },
  {
    "id": "cl-165",
    "name": "Neslihan Kayabasi",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Lempstr. 37",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "01633705654",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1996-05-21"
  },
  {
    "id": "cl-166",
    "name": "Nevzat Zamur",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "W432364810",
    "address": "Ober der Reinwiese 2",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "0176-31138518",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-167",
    "name": "Nimet Tekin",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "N777473961",
    "address": "",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "015789724365",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1965-04-01"
  },
  {
    "id": "cl-168",
    "name": "Nurten Evlic",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Berg Str. 32",
    "zip": "35580",
    "city": "Wetzlar",
    "lat": 50.575,
    "lng": 8.525,
    "phone": "0157-50742515",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1982-05-12"
  },
  {
    "id": "cl-169",
    "name": "Ortwin Wilhelmi",
    "careLevel": 4,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "H798147608",
    "address": "Bergstr. 21",
    "zip": "35583",
    "city": "Wetzlar",
    "lat": 50.562,
    "lng": 8.545,
    "phone": "06441 - 42416",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "2015-03-05"
  },
  {
    "id": "cl-170",
    "name": "Paolo De Amicis",
    "careLevel": 5,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "K585419592",
    "address": "Helbomer Str. 24",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "06443-3736",
    "emergencyContact": {
      "name": "Birgit De Amicis (Ehefrau)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 5 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1952-11-11"
  },
  {
    "id": "cl-171",
    "name": "Paul-Gerhard Stoll",
    "careLevel": 1,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "Q503819619",
    "address": "Former Straße 45",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0157-37522259",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1961-11-04"
  },
  {
    "id": "cl-172",
    "name": "Pepa Watz",
    "careLevel": 2,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "",
    "address": "Hohe Str. 27",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441-5562981",
    "emergencyContact": {
      "name": "Netilar 28.0126",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-173",
    "name": "Perihan Dede",
    "careLevel": 4,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "R647235603",
    "address": "Siedlung 7",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "01575 2955519",
    "emergencyContact": {
      "name": "Aok Hessen",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-174",
    "name": "Peter Fehst",
    "careLevel": 1,
    "healthInsurance": "IKK classic",
    "insuranceNumber": "1968318246Kr",
    "address": "Herbomer Str. 6 A",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "0151-22610099",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · IKK classic",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1956-07-09"
  },
  {
    "id": "cl-175",
    "name": "Peter Köppert",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Dillblick 1",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "06443- 818210",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1963-07-08"
  },
  {
    "id": "cl-176",
    "name": "Peter Patzner",
    "careLevel": 2,
    "healthInsurance": "Barmer",
    "insuranceNumber": "Q779759552",
    "address": "Ernst - Moritz - Arndt SH. 2",
    "zip": "35625",
    "city": "Wetzlar",
    "lat": 50.495,
    "lng": 8.605,
    "phone": "06441- 74656",
    "emergencyContact": {
      "name": "Barmer",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1943-07-11"
  },
  {
    "id": "cl-177",
    "name": "Petra Böhm Rommel",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Wilhelm Str: 44",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "015754891931",
    "emergencyContact": {
      "name": "09.03.2026ł",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-178",
    "name": "Pia Podlech",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "L699800210",
    "address": "Monitz Budge Str. 6A",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "015906318978",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "2001-06-12"
  },
  {
    "id": "cl-179",
    "name": "Raziye Kol",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "N904333678",
    "address": "Forner SAS 47A",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0172-3143432 19",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Do"
    ],
    "visitInterval": "monthly",
    "preferredTime": "10:30 - 12:45",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1949-10-01",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-180",
    "name": "Reingard Kudielka",
    "careLevel": 3,
    "healthInsurance": "Barmer",
    "insuranceNumber": "K336611547",
    "address": "Lilienweg 4",
    "zip": "35625",
    "city": "Hüttenberg",
    "lat": 50.495,
    "lng": 8.605,
    "phone": "01791455935",
    "emergencyContact": {
      "name": "18.04. 1940, Aussig",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1940-04-18"
  },
  {
    "id": "cl-181",
    "name": "Remzi Kömürcü",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "D846817609",
    "address": "Steinweg 8",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "0163-4817938",
    "emergencyContact": {
      "name": "Kymet kömüsca",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1978-09-20"
  },
  {
    "id": "cl-182",
    "name": "Renate Hirsch",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Am Hainberg 16",
    "zip": "35585",
    "city": "Wetzlar",
    "lat": 50.555,
    "lng": 8.46,
    "phone": "06446-889582",
    "emergencyContact": {
      "name": "Wetzlar, 29.04.24",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1941-04-24"
  },
  {
    "id": "cl-183",
    "name": "Resul Akca",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "015788207108 17",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1970-12-28"
  },
  {
    "id": "cl-184",
    "name": "Russell Dedmon",
    "careLevel": 1,
    "healthInsurance": "Barmer",
    "insuranceNumber": "Q139972800",
    "address": "Großaltenstädterst. 16",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "06441-4484542",
    "emergencyContact": {
      "name": "Wer14+ 19, 04.24",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1956-12-31"
  },
  {
    "id": "cl-185",
    "name": "Safiye Akdemir",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Dillsti: 20",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "0171-6193657",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1965-06-25"
  },
  {
    "id": "cl-186",
    "name": "Salih Bozkus",
    "careLevel": 5,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Am AHbecker 3",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "01774511572 23",
    "emergencyContact": {
      "name": "5, ca. 2019",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 5 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1948-08-09"
  },
  {
    "id": "cl-187",
    "name": "Sebehat Türkeköle",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Herder Straße 24",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "0174- 9187458 14",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-188",
    "name": "Seher Öztürk",
    "careLevel": 2,
    "healthInsurance": "Barmer",
    "insuranceNumber": "",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0172-9814799",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1970-02-15"
  },
  {
    "id": "cl-189",
    "name": "Selma Durak",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "Q796898001",
    "address": "Darmstr. 8",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "015204052211",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-190",
    "name": "Sevgim Amanda Walldorf",
    "careLevel": 2,
    "healthInsurance": "BKK",
    "insuranceNumber": "",
    "address": "Eichendorf st8.23",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "0160-92285901",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · BKK",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-191",
    "name": "Sevket Özen",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "R248575601",
    "address": "Ostend Str. 36",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0178-9350918 06",
    "emergencyContact": {
      "name": "DAK.",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-192",
    "name": "Sibel Keser",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "1571098133Kr",
    "address": "Am Schieferacker 13",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "0176-45797558",
    "emergencyContact": {
      "name": "Aok Hessen",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1973-12-17"
  },
  {
    "id": "cl-193",
    "name": "Siglinde Lenzer",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "6784347592Kr",
    "address": "Obendorfer St. 21 A",
    "zip": "35606",
    "city": "Solms",
    "lat": 50.538,
    "lng": 8.405,
    "phone": "0160-4800477",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1949-06-11"
  },
  {
    "id": "cl-194",
    "name": "Skirmante Hajrizaj",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "F919562903",
    "address": "Hans Sachs Str. 26",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "015738467446",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "13:30 - 16:30",
    "durationMinutes": 180,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1988-07-07",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-195",
    "name": "Smolin Hubert",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "015784053148",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": false,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-196",
    "name": "Sophie Keßler",
    "careLevel": 2,
    "healthInsurance": "BKK",
    "insuranceNumber": "",
    "address": "botenweg 47",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "0151 - 70072704",
    "emergencyContact": {
      "name": "31:10.2015",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · BKK",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-197",
    "name": "Sultan Kömürcü",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "R023840537",
    "address": "zum Engelstal 45",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "0176-20016532",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": false,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1963-04-02"
  },
  {
    "id": "cl-198",
    "name": "Sunay Kurtulus",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Schlüsselacker 30",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "0176-64301032",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-199",
    "name": "Söhret Kurtulus",
    "careLevel": 3,
    "healthInsurance": "BAHN-BKK",
    "insuranceNumber": "Y555243299",
    "address": "Bahnhofstr. 369",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "017631128724",
    "emergencyContact": {
      "name": "Bahn BK K",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · BAHN-BKK",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-200",
    "name": "Sükriye Öztürk",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "I799148277",
    "address": "Post Str: 6",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "0151-55578418",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1953-04-25"
  },
  {
    "id": "cl-201",
    "name": "Süleyman Öztürk",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "N268240784",
    "address": "Linsenberg 4",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "0176-62773077 06",
    "emergencyContact": {
      "name": "esra 2004@ gmx. net",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1959-04-23"
  },
  {
    "id": "cl-202",
    "name": "Tahsin Dede",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "V072468550",
    "address": "Siedlung 7",
    "zip": "35630",
    "city": "Ehringshausen",
    "lat": 50.598,
    "lng": 8.385,
    "phone": "015752955519 13",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1953-05-16"
  },
  {
    "id": "cl-203",
    "name": "Thilo Südbrock",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "H19687239zKr",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-204",
    "name": "Ulrike Seeger",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Lilienweg 4",
    "zip": "35625",
    "city": "Hüttenberg",
    "lat": 50.495,
    "lng": 8.605,
    "phone": "0179-1455935",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-205",
    "name": "Umit Bozkus",
    "careLevel": 3,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "A679414225",
    "address": "Am Altbecker 3",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0177-4511572 23",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Do"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "10:00 - 12:15",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1949-04-01",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-206",
    "name": "Ursula Bernhardt",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "X717366948",
    "address": "Mehtap Sarac",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": false,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": false,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1949-08-09"
  },
  {
    "id": "cl-207",
    "name": "Ursula Jung",
    "careLevel": 3,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "",
    "address": "Heine Str. 18",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441-31517",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1943-02-19"
  },
  {
    "id": "cl-208",
    "name": "Ursula Schmidt",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "1602670805Kr",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441 - 66100",
    "emergencyContact": {
      "name": "Karina wem (Tochter)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "12:30 - 14:45",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1950-08-25",
    "assignedDriverId": "emp-2"
  },
  {
    "id": "cl-209",
    "name": "Uwe Käding",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "Q782832210",
    "address": "Sachsen Weg 13",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "06441 - 21 1198",
    "emergencyContact": {
      "name": "Keiner Kåding, Comelia",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-210",
    "name": "Vera Gaul",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "R821468166",
    "address": "Holunderweg 12",
    "zip": "35606",
    "city": "Solms",
    "lat": 50.538,
    "lng": 8.405,
    "phone": "064427515",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1951-12-26"
  },
  {
    "id": "cl-211",
    "name": "Vera Penner",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Schul Str. 36",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "015782584126 26",
    "emergencyContact": {
      "name": "11.01.1955, Russland",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1955-01-11"
  },
  {
    "id": "cl-212",
    "name": "Veronika Hallmann",
    "careLevel": 1,
    "healthInsurance": "SBK Siemens-Betriebskrankenkasse",
    "insuranceNumber": "V332766761",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441-62359",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · SBK Siemens-Betriebskrankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1939-07-07"
  },
  {
    "id": "cl-213",
    "name": "Walter Brosch",
    "careLevel": 1,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "",
    "address": "Schwalbengraben 86",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.556,
    "lng": 8.501,
    "phone": "06441-53649",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1944-05-12"
  },
  {
    "id": "cl-214",
    "name": "Waltraud Dedmon",
    "careLevel": 3,
    "healthInsurance": "Barmer",
    "insuranceNumber": "Q428388849",
    "address": "Großaltenstädterst: 16",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "",
    "emergencyContact": {
      "name": "leber 1 904.24",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Barmer",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1957-06-17"
  },
  {
    "id": "cl-215",
    "name": "Werner Ahrens",
    "careLevel": 1,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "D180032179",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0162-9083920",
    "emergencyContact": {
      "name": "_ ca- 1 Jahr",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "09:30 - 11:45",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1936-01-27",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-216",
    "name": "Wilhelm Weiers",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "M001121574",
    "address": "Soyranostr. 3",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "015237260588",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1951-12-03"
  },
  {
    "id": "cl-217",
    "name": "Wilhelmine Bill",
    "careLevel": 4,
    "healthInsurance": "Knappschaft",
    "insuranceNumber": "",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "06441 - 31963",
    "emergencyContact": {
      "name": "01.12.26, Wetzlar",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · Knappschaft",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-218",
    "name": "Wolfgang Herrmann",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "005546461",
    "address": "Weihersdr. 2",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "0172-7772145 24",
    "emergencyContact": {
      "name": "Janya Schmidbauer (Tochter)",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1942-04-24"
  },
  {
    "id": "cl-219",
    "name": "Yazgülü Yesilbas",
    "careLevel": 3,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "Z476316897",
    "address": "Naubomer Str. 70",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.55,
    "lng": 8.508,
    "phone": "0176-32151809",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "12:15 - 14:30",
    "durationMinutes": 135,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1942-03-05",
    "assignedDriverId": "emp-3"
  },
  {
    "id": "cl-220",
    "name": "Yener Altintas",
    "careLevel": 4,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "",
    "address": "Freiher vomStein Str. 14",
    "zip": "35614",
    "city": "Aßlar",
    "lat": 50.592,
    "lng": 8.468,
    "phone": "01742366776",
    "emergencyContact": {
      "name": "24.03.26ł",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": false,
      "agb": true,
      "vollmacht": false
    }
  },
  {
    "id": "cl-221",
    "name": "Zekerya Karabagca",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "6838255502Kr",
    "address": "Wiesen Str. 28",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "0176-70344465",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": false
    },
    "birthDate": "1970-08-27"
  },
  {
    "id": "cl-222",
    "name": "Zeynep Meva Demir",
    "careLevel": 2,
    "healthInsurance": "DAK-Gesundheit",
    "insuranceNumber": "J265879838",
    "address": "",
    "zip": "35584",
    "city": "Wetzlar",
    "lat": 50.5795,
    "lng": 8.523,
    "phone": "0151-70111449",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    }
  },
  {
    "id": "cl-223",
    "name": "Özlem Zanbakoglu",
    "careLevel": 4,
    "healthInsurance": "Techniker Krankenkasse",
    "insuranceNumber": "K187876183",
    "address": "talltarsir. 27a",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5777,
    "lng": 8.4941,
    "phone": "015121925888",
    "emergencyContact": {
      "name": "Senem Varli",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo"
    ],
    "visitInterval": "weekly",
    "preferredTime": "09:00 - 10:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · Techniker Krankenkasse",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": true,
      "leistungsvereinbarung": true,
      "betreuungsvereinbarung": true,
      "abtretungserklaerung": true,
      "agb": true,
      "vollmacht": true
    },
    "birthDate": "1972-05-28"
  },
  {
    "id": "cl-224",
    "name": "Emine Evlic",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "",
    "address": "Berg Str. 32",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.5562,
    "lng": 8.5015,
    "phone": "",
    "emergencyContact": {
      "name": "",
      "phone": "",
      "relation": ""
    },
    "doctor": {
      "name": "",
      "phone": ""
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di"
    ],
    "visitInterval": "biweekly",
    "preferredTime": "09:20 - 11:35",
    "durationMinutes": 135,
    "assignedDriverId": "emp-3",
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen",
    "vitalHistory": [],
    "documents": {
      "kundenfragebogen": false,
      "leistungsvereinbarung": false,
      "betreuungsvereinbarung": false,
      "abtretungserklaerung": false,
      "agb": false,
      "vollmacht": false
    }
  }
];

export const INITIAL_TOURS: Tour[] = [
  {
    "id": "tour-1",
    "name": "Tour Liudmyla Ozerova",
    "shift": "Früh",
    "date": "2026-11-26",
    "driverId": "emp-2",
    "vehicle": "PKW / Führerschein (Kl. B)",
    "stops": [],
    "totalDistanceKm": 0,
    "totalDurationMin": 0,
    "status": "geplant"
  },
  {
    "id": "tour-2",
    "name": "Tour Viktoriia Savitska",
    "shift": "Früh",
    "date": "2026-11-26",
    "driverId": "emp-3",
    "vehicle": "PKW / Führerschein (Kl. B)",
    "stops": [],
    "totalDistanceKm": 0,
    "totalDurationMin": 0,
    "status": "geplant"
  }
];

export const INITIAL_SHIFTS: Shift[] = [
  {
    "id": "sh-dec-emp-3-0",
    "employeeId": "emp-3",
    "date": "2026-12-01",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Krank"
  },
  {
    "id": "sh-dec-emp-3-1",
    "employeeId": "emp-3",
    "date": "2026-12-02",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Krank"
  },
  {
    "id": "sh-dec-emp-3-2",
    "employeeId": "emp-3",
    "date": "2026-12-03",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Krank"
  },
  {
    "id": "sh-dec-emp-3-3",
    "employeeId": "emp-3",
    "date": "2026-12-04",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Krank"
  },
  {
    "id": "sh-dec-emp-3-4",
    "employeeId": "emp-3",
    "date": "2026-12-07",
    "type": "D",
    "startTime": "09:30",
    "endTime": "11:45",
    "clientId": "cl-85",
    "clientName": "Gerlinde Ahrens"
  },
  {
    "id": "sh-dec-emp-3-5",
    "employeeId": "emp-3",
    "date": "2026-12-07",
    "type": "D",
    "startTime": "11:50",
    "endTime": "12:20",
    "clientName": "Büro"
  },
  {
    "id": "sh-dec-emp-3-6",
    "employeeId": "emp-3",
    "date": "2026-12-07",
    "type": "D",
    "startTime": "12:30",
    "endTime": "14:45",
    "clientId": "cl-55",
    "clientName": "Edith Schatton"
  },
  {
    "id": "sh-dec-emp-3-7",
    "employeeId": "emp-3",
    "date": "2026-12-08",
    "type": "D",
    "startTime": "09:20",
    "endTime": "11:35",
    "clientId": "cl-3",
    "clientName": "Ali Evlic"
  },
  {
    "id": "sh-dec-emp-3-8",
    "employeeId": "emp-3",
    "date": "2026-12-08",
    "type": "D",
    "startTime": "12:00",
    "endTime": "14:15",
    "clientId": "cl-136",
    "clientName": "Karin Scheid"
  },
  {
    "id": "sh-dec-emp-3-9",
    "employeeId": "emp-3",
    "date": "2026-12-09",
    "type": "D",
    "startTime": "09:20",
    "endTime": "11:35",
    "clientId": "cl-41",
    "clientName": "Claudia Jung"
  },
  {
    "id": "sh-dec-emp-3-10",
    "employeeId": "emp-3",
    "date": "2026-12-09",
    "type": "D",
    "startTime": "12:00",
    "endTime": "14:15",
    "clientId": "cl-133",
    "clientName": "Jähne Siegrid"
  },
  {
    "id": "sh-dec-emp-3-11",
    "employeeId": "emp-3",
    "date": "2026-12-10",
    "type": "D",
    "startTime": "09:20",
    "endTime": "11:50",
    "clientId": "cl-95",
    "clientName": "Günter Meyer"
  },
  {
    "id": "sh-dec-emp-3-12",
    "employeeId": "emp-3",
    "date": "2026-12-10",
    "type": "D",
    "startTime": "12:15",
    "endTime": "14:30",
    "clientId": "cl-55",
    "clientName": "Edith Schatton"
  },
  {
    "id": "sh-dec-emp-3-13",
    "employeeId": "emp-3",
    "date": "2026-12-11",
    "type": "D",
    "startTime": "09:50",
    "endTime": "12:20",
    "clientId": "cl-73",
    "clientName": "Erika Wagner"
  },
  {
    "id": "sh-dec-emp-3-14",
    "employeeId": "emp-3",
    "date": "2026-12-11",
    "type": "D",
    "startTime": "13:50",
    "endTime": "16:50",
    "clientId": "cl-68",
    "clientName": "Emine Pamukcu"
  },
  {
    "id": "sh-dec-emp-3-15",
    "employeeId": "emp-3",
    "date": "2026-12-14",
    "type": "D",
    "startTime": "09:30",
    "endTime": "11:45",
    "clientId": "cl-215",
    "clientName": "Werner Ahrens"
  },
  {
    "id": "sh-dec-emp-3-16",
    "employeeId": "emp-3",
    "date": "2026-12-14",
    "type": "D",
    "startTime": "13:00",
    "endTime": "16:00",
    "clientId": "cl-7",
    "clientName": "Andrea Rentzos"
  },
  {
    "id": "sh-dec-emp-3-17",
    "employeeId": "emp-3",
    "date": "2026-12-15",
    "type": "D",
    "startTime": "09:20",
    "endTime": "11:35",
    "clientId": "cl-224",
    "clientName": "Emine Evlic"
  },
  {
    "id": "sh-dec-emp-3-18",
    "employeeId": "emp-3",
    "date": "2026-12-15",
    "type": "D",
    "startTime": "12:00",
    "endTime": "14:30",
    "clientId": "cl-219",
    "clientName": "Yazgülü Yesilbas"
  },
  {
    "id": "sh-dec-emp-3-19",
    "employeeId": "emp-3",
    "date": "2026-12-16",
    "type": "D",
    "startTime": "09:20",
    "endTime": "12:50",
    "clientId": "cl-104",
    "clientName": "Heidemarie Brosch"
  },
  {
    "id": "sh-dec-emp-3-20",
    "employeeId": "emp-3",
    "date": "2026-12-16",
    "type": "D",
    "startTime": "13:00",
    "endTime": "15:15",
    "clientId": "cl-133",
    "clientName": "Jähne Siegrid"
  },
  {
    "id": "sh-dec-emp-3-21",
    "employeeId": "emp-3",
    "date": "2026-12-17",
    "type": "D",
    "startTime": "09:20",
    "endTime": "12:20",
    "clientId": "cl-55",
    "clientName": "Edith Schatton"
  },
  {
    "id": "sh-dec-emp-3-22",
    "employeeId": "emp-3",
    "date": "2026-12-17",
    "type": "D",
    "startTime": "12:45",
    "endTime": "15:15",
    "clientId": "cl-108",
    "clientName": "Hilde Meyer"
  },
  {
    "id": "sh-dec-emp-3-23",
    "employeeId": "emp-3",
    "date": "2026-12-18",
    "type": "D",
    "startTime": "09:50",
    "endTime": "12:20",
    "clientId": "cl-42",
    "clientName": "Claus Brünger"
  },
  {
    "id": "sh-dec-emp-3-24",
    "employeeId": "emp-3",
    "date": "2026-12-18",
    "type": "D",
    "startTime": "12:45",
    "endTime": "15:00",
    "clientId": "cl-119",
    "clientName": "Ilona Weber"
  },
  {
    "id": "sh-dec-emp-3-25",
    "employeeId": "emp-3",
    "date": "2026-12-21",
    "type": "D",
    "startTime": "09:30",
    "endTime": "11:45",
    "clientId": "cl-85",
    "clientName": "Gerlinde Ahrens"
  },
  {
    "id": "sh-dec-emp-3-26",
    "employeeId": "emp-3",
    "date": "2026-12-21",
    "type": "D",
    "startTime": "13:00",
    "endTime": "15:15",
    "clientId": "cl-159",
    "clientName": "Michael Schatton-Privatversich"
  },
  {
    "id": "sh-dec-emp-3-27",
    "employeeId": "emp-3",
    "date": "2026-12-22",
    "type": "D",
    "startTime": "09:20",
    "endTime": "11:35",
    "clientId": "cl-3",
    "clientName": "Ali Evlic"
  },
  {
    "id": "sh-dec-emp-3-28",
    "employeeId": "emp-3",
    "date": "2026-12-22",
    "type": "D",
    "startTime": "12:00",
    "endTime": "14:15",
    "clientId": "cl-136",
    "clientName": "Karin Scheid"
  },
  {
    "id": "sh-dec-emp-3-29",
    "employeeId": "emp-3",
    "date": "2026-12-23",
    "type": "D",
    "startTime": "10:20",
    "endTime": "12:35",
    "clientId": "cl-133",
    "clientName": "Jähne Siegrid"
  },
  {
    "id": "sh-dec-emp-3-30",
    "employeeId": "emp-3",
    "date": "2026-12-23",
    "type": "D",
    "startTime": "13:00",
    "endTime": "15:30",
    "clientId": "cl-41",
    "clientName": "Claudia Jung"
  },
  {
    "id": "sh-dec-emp-3-31",
    "employeeId": "emp-3",
    "date": "2026-12-24",
    "type": "D",
    "startTime": "09:20",
    "endTime": "11:35",
    "clientId": "cl-95",
    "clientName": "Günter Meyer"
  },
  {
    "id": "sh-dec-emp-3-32",
    "employeeId": "emp-3",
    "date": "2026-12-24",
    "type": "D",
    "startTime": "12:15",
    "endTime": "14:30",
    "clientId": "cl-219",
    "clientName": "Yazgülü Yesilbas"
  },
  {
    "id": "sh-dec-emp-3-33",
    "employeeId": "emp-3",
    "date": "2026-12-25",
    "type": "Frei",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Nationalfeiertag"
  },
  {
    "id": "sh-dec-emp-3-34",
    "employeeId": "emp-3",
    "date": "2026-12-26",
    "type": "Frei",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Nationalfeiertag"
  },
  {
    "id": "sh-dec-emp-3-35",
    "employeeId": "emp-3",
    "date": "2026-12-28",
    "type": "D",
    "startTime": "09:30",
    "endTime": "11:45",
    "clientId": "cl-215",
    "clientName": "Werner Ahrens"
  },
  {
    "id": "sh-dec-emp-3-36",
    "employeeId": "emp-3",
    "date": "2026-12-28",
    "type": "D",
    "startTime": "13:00",
    "endTime": "15:15",
    "clientId": "cl-159",
    "clientName": "Michael Schatton-Privatversich"
  },
  {
    "id": "sh-dec-emp-3-37",
    "employeeId": "emp-3",
    "date": "2026-12-29",
    "type": "D",
    "startTime": "09:20",
    "endTime": "11:35",
    "clientId": "cl-224",
    "clientName": "Emine Evlic"
  },
  {
    "id": "sh-dec-emp-3-38",
    "employeeId": "emp-3",
    "date": "2026-12-29",
    "type": "D",
    "startTime": "12:00",
    "endTime": "14:30",
    "clientId": "cl-125",
    "clientName": "Ismail Yesilbas"
  },
  {
    "id": "sh-dec-emp-3-39",
    "employeeId": "emp-3",
    "date": "2026-12-30",
    "type": "D",
    "startTime": "09:20",
    "endTime": "11:35",
    "clientId": "cl-104",
    "clientName": "Heidemarie Brosch"
  },
  {
    "id": "sh-dec-emp-3-40",
    "employeeId": "emp-3",
    "date": "2026-12-30",
    "type": "D",
    "startTime": "12:00",
    "endTime": "14:15",
    "clientId": "cl-41",
    "clientName": "Claudia Jung"
  },
  {
    "id": "sh-dec-emp-3-41",
    "employeeId": "emp-3",
    "date": "2026-12-31",
    "type": "U",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Urlaub"
  },
  {
    "id": "sh-dec-emp-2-42",
    "employeeId": "emp-2",
    "date": "2026-12-01",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-34",
    "clientName": "Christel Keul"
  },
  {
    "id": "sh-dec-emp-2-43",
    "employeeId": "emp-2",
    "date": "2026-12-01",
    "type": "D",
    "startTime": "12:30",
    "endTime": "14:45",
    "clientId": "cl-147",
    "clientName": "Lothar Schmidt"
  },
  {
    "id": "sh-dec-emp-2-44",
    "employeeId": "emp-2",
    "date": "2026-12-01",
    "type": "D",
    "startTime": "14:50",
    "endTime": "15:20",
    "clientName": "Büro"
  },
  {
    "id": "sh-dec-emp-2-45",
    "employeeId": "emp-2",
    "date": "2026-12-01",
    "type": "D",
    "startTime": "15:30",
    "endTime": "17:45",
    "clientId": "cl-120",
    "clientName": "Ilse Jung"
  },
  {
    "id": "sh-dec-emp-2-46",
    "employeeId": "emp-2",
    "date": "2026-12-02",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-162",
    "clientName": "Nazik Aksoy"
  },
  {
    "id": "sh-dec-emp-2-47",
    "employeeId": "emp-2",
    "date": "2026-12-02",
    "type": "D",
    "startTime": "12:45",
    "endTime": "15:00",
    "clientId": "cl-137",
    "clientName": "Katja Gärtner"
  },
  {
    "id": "sh-dec-emp-2-48",
    "employeeId": "emp-2",
    "date": "2026-12-03",
    "type": "D",
    "startTime": "10:30",
    "endTime": "12:45",
    "clientId": "cl-179",
    "clientName": "Raziye Kol"
  },
  {
    "id": "sh-dec-emp-2-49",
    "employeeId": "emp-2",
    "date": "2026-12-03",
    "type": "D",
    "startTime": "14:10",
    "endTime": "16:10",
    "clientId": "cl-127",
    "clientName": "Iyvenne Weingart"
  },
  {
    "id": "sh-dec-emp-2-50",
    "employeeId": "emp-2",
    "date": "2026-12-04",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Krank"
  },
  {
    "id": "sh-dec-emp-2-51",
    "employeeId": "emp-2",
    "date": "2026-12-07",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:30",
    "clientId": "cl-194",
    "clientName": "Skirmante Hajrizaj"
  },
  {
    "id": "sh-dec-emp-2-52",
    "employeeId": "emp-2",
    "date": "2026-12-07",
    "type": "D",
    "startTime": "12:45",
    "endTime": "15:00",
    "clientId": "cl-64",
    "clientName": "Emine Demirkol"
  },
  {
    "id": "sh-dec-emp-2-53",
    "employeeId": "emp-2",
    "date": "2026-12-08",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-34",
    "clientName": "Christel Keul"
  },
  {
    "id": "sh-dec-emp-2-54",
    "employeeId": "emp-2",
    "date": "2026-12-08",
    "type": "D",
    "startTime": "12:30",
    "endTime": "14:45",
    "clientId": "cl-208",
    "clientName": "Ursula Schmidt"
  },
  {
    "id": "sh-dec-emp-2-55",
    "employeeId": "emp-2",
    "date": "2026-12-09",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-162",
    "clientName": "Nazik Aksoy"
  },
  {
    "id": "sh-dec-emp-2-56",
    "employeeId": "emp-2",
    "date": "2026-12-09",
    "type": "D",
    "startTime": "12:45",
    "endTime": "15:00",
    "clientId": "cl-161",
    "clientName": "Nasrin Ghadirian Marnani"
  },
  {
    "id": "sh-dec-emp-2-57",
    "employeeId": "emp-2",
    "date": "2026-12-10",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-112",
    "clientName": "Hülya Özen"
  },
  {
    "id": "sh-dec-emp-2-58",
    "employeeId": "emp-2",
    "date": "2026-12-10",
    "type": "D",
    "startTime": "13:00",
    "endTime": "15:15",
    "clientId": "cl-205",
    "clientName": "Umit Bozkus"
  },
  {
    "id": "sh-dec-emp-2-59",
    "employeeId": "emp-2",
    "date": "2026-12-11",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:30",
    "clientId": "cl-88",
    "clientName": "Gisela Staudt"
  },
  {
    "id": "sh-dec-emp-2-60",
    "employeeId": "emp-2",
    "date": "2026-12-11",
    "type": "D",
    "startTime": "12:45",
    "endTime": "15:00",
    "clientId": "cl-118",
    "clientName": "Ida Putz"
  },
  {
    "id": "sh-dec-emp-2-61",
    "employeeId": "emp-2",
    "date": "2026-12-14",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:30",
    "clientId": "cl-120",
    "clientName": "Ilse Jung"
  },
  {
    "id": "sh-dec-emp-2-62",
    "employeeId": "emp-2",
    "date": "2026-12-14",
    "type": "D",
    "startTime": "13:30",
    "endTime": "16:30",
    "clientId": "cl-194",
    "clientName": "Skirmante Hajrizaj"
  },
  {
    "id": "sh-dec-emp-2-63",
    "employeeId": "emp-2",
    "date": "2026-12-15",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-34",
    "clientName": "Christel Keul"
  },
  {
    "id": "sh-dec-emp-2-64",
    "employeeId": "emp-2",
    "date": "2026-12-15",
    "type": "D",
    "startTime": "12:30",
    "endTime": "14:45",
    "clientId": "cl-147",
    "clientName": "Lothar Schmidt"
  },
  {
    "id": "sh-dec-emp-2-65",
    "employeeId": "emp-2",
    "date": "2026-12-16",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-162",
    "clientName": "Nazik Aksoy"
  },
  {
    "id": "sh-dec-emp-2-66",
    "employeeId": "emp-2",
    "date": "2026-12-16",
    "type": "D",
    "startTime": "12:45",
    "endTime": "15:00",
    "clientId": "cl-137",
    "clientName": "Katja Gärtner"
  },
  {
    "id": "sh-dec-emp-2-67",
    "employeeId": "emp-2",
    "date": "2026-12-17",
    "type": "D",
    "startTime": "11:00",
    "endTime": "13:15",
    "clientId": "cl-89",
    "clientName": "Gudrun Mohr"
  },
  {
    "id": "sh-dec-emp-2-68",
    "employeeId": "emp-2",
    "date": "2026-12-17",
    "type": "D",
    "startTime": "13:30",
    "endTime": "15:45",
    "clientId": "cl-127",
    "clientName": "Iyvenne Weingart"
  },
  {
    "id": "sh-dec-emp-2-69",
    "employeeId": "emp-2",
    "date": "2026-12-18",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:30",
    "clientId": "cl-88",
    "clientName": "Gisela Staudt"
  },
  {
    "id": "sh-dec-emp-2-70",
    "employeeId": "emp-2",
    "date": "2026-12-18",
    "type": "D",
    "startTime": "12:45",
    "endTime": "15:00",
    "clientId": "cl-118",
    "clientName": "Ida Putz"
  },
  {
    "id": "sh-dec-emp-2-71",
    "employeeId": "emp-2",
    "date": "2026-12-21",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-153",
    "clientName": "Mechthild Pecher"
  },
  {
    "id": "sh-dec-emp-2-72",
    "employeeId": "emp-2",
    "date": "2026-12-21",
    "type": "D",
    "startTime": "13:30",
    "endTime": "15:45",
    "clientId": "cl-64",
    "clientName": "Emine Demirkol"
  },
  {
    "id": "sh-dec-emp-2-73",
    "employeeId": "emp-2",
    "date": "2026-12-22",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-34",
    "clientName": "Christel Keul"
  },
  {
    "id": "sh-dec-emp-2-74",
    "employeeId": "emp-2",
    "date": "2026-12-22",
    "type": "D",
    "startTime": "12:30",
    "endTime": "14:45",
    "clientId": "cl-208",
    "clientName": "Ursula Schmidt"
  },
  {
    "id": "sh-dec-emp-2-75",
    "employeeId": "emp-2",
    "date": "2026-12-23",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-162",
    "clientName": "Nazik Aksoy"
  },
  {
    "id": "sh-dec-emp-2-76",
    "employeeId": "emp-2",
    "date": "2026-12-23",
    "type": "D",
    "startTime": "12:45",
    "endTime": "15:00",
    "clientId": "cl-161",
    "clientName": "Nasrin Ghadirian Marnani"
  },
  {
    "id": "sh-dec-emp-2-77",
    "employeeId": "emp-2",
    "date": "2026-12-24",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:15",
    "clientId": "cl-205",
    "clientName": "Umit Bozkus"
  },
  {
    "id": "sh-dec-emp-2-78",
    "employeeId": "emp-2",
    "date": "2026-12-24",
    "type": "D",
    "startTime": "13:00",
    "endTime": "15:15",
    "clientId": "cl-112",
    "clientName": "Hülya Özen"
  },
  {
    "id": "sh-dec-emp-2-79",
    "employeeId": "emp-2",
    "date": "2026-12-25",
    "type": "Frei",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Nationalfeiertag"
  },
  {
    "id": "sh-dec-emp-2-80",
    "employeeId": "emp-2",
    "date": "2026-12-26",
    "type": "Frei",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Nationalfeiertag"
  },
  {
    "id": "sh-dec-emp-2-81",
    "employeeId": "emp-2",
    "date": "2026-12-28",
    "type": "D",
    "startTime": "09:00",
    "endTime": "09:30",
    "clientName": "Büro",
    "notes": "Büro (im PDF 00:00-00:00)"
  },
  {
    "id": "sh-dec-emp-2-82",
    "employeeId": "emp-2",
    "date": "2026-12-28",
    "type": "D",
    "startTime": "10:00",
    "endTime": "12:30",
    "clientId": "cl-120",
    "clientName": "Ilse Jung"
  },
  {
    "id": "sh-dec-emp-2-83",
    "employeeId": "emp-2",
    "date": "2026-12-29",
    "type": "U",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Urlaub"
  },
  {
    "id": "sh-dec-emp-2-84",
    "employeeId": "emp-2",
    "date": "2026-12-30",
    "type": "U",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Urlaub"
  },
  {
    "id": "sh-dec-emp-2-85",
    "employeeId": "emp-2",
    "date": "2026-12-31",
    "type": "U",
    "startTime": "00:00",
    "endTime": "00:00",
    "notes": "Urlaub"
  }
];

export const INITIAL_ABSENCES: Absence[] = [];

export const INITIAL_PAYROLL: PayrollRecord[] = [
  {
    "id": "pay-emp-2",
    "employeeId": "emp-2",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 173.2,
    "overtimeHours": 0,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 14.5,
    "baseGross": 2511.4,
    "sfnBonuses": 0,
    "carDeduction": 0,
    "totalGross": 2511.4,
    "estimatedNet": 1808.21,
    "employerTotal": 3038.79,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-3",
    "employeeId": "emp-3",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 173.2,
    "overtimeHours": 0,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 14.5,
    "baseGross": 2511.4,
    "sfnBonuses": 0,
    "carDeduction": 0,
    "totalGross": 2511.4,
    "estimatedNet": 1808.21,
    "employerTotal": 3038.79,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  }
];
