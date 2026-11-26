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
      "Inhaberin & Pflegedienstleitung",
      "Basisqualifikation § 45a/b",
      "Pflegeberatung § 37.3",
      "Führerschein Kl. B"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "VW ID.3 (LDK-AC 101)",
    "phone": "0157 / 54150233",
    "email": "sarac@a-cura.de",
    "address": "Ostendstraße 10, 35584 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 32.0,
    "vacationDaysPerYear": 30,
    "remainingVacationDays": 18,
    "overtimeHours": 14,
    "status": "active",
    "avatar": "MS"
  },
  {
    "id": "emp-2",
    "name": "Alla Stasevych",
    "role": "Pflegehelfer",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Renault Zoe (LDK-AC 102)",
    "phone": "0176 / 1000000",
    "email": "alla@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 10,
    "hourlyWage": 16.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 14,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "AS"
  },
  {
    "id": "emp-3",
    "name": "Ani Khachatryan",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "VW e-Up! (LDK-AC 103)",
    "phone": "0176 / 1013719",
    "email": "ani@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 20,
    "hourlyWage": 18.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 15,
    "overtimeHours": 3,
    "status": "active",
    "avatar": "AK"
  },
  {
    "id": "emp-4",
    "name": "Arzu Abaci",
    "role": "Pflegehelfer",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Opel Corsa-e (LDK-AC 104)",
    "phone": "0176 / 1027438",
    "email": "arzu@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 16,
    "overtimeHours": 6,
    "status": "active",
    "avatar": "AA"
  },
  {
    "id": "emp-5",
    "name": "Ayse Usluoglu",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Smart EQ (LDK-AC 105)",
    "phone": "0176 / 1041157",
    "email": "ayse@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 20,
    "hourlyWage": 18.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 17,
    "overtimeHours": 9,
    "status": "active",
    "avatar": "AU"
  },
  {
    "id": "emp-6",
    "name": "Betülnur Sendinc",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Dacia Spring (LDK-AC 106)",
    "phone": "0176 / 1054876",
    "email": "betülnur@a-cura.de",
    "address": "PLZ, Ort, 35576 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 18,
    "overtimeHours": 12,
    "status": "active",
    "avatar": "BS"
  },
  {
    "id": "emp-7",
    "name": "Dzenita Destanovic",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Privat-PKW (Fahrtkostenerstattung)",
    "phone": "0176 / 1068595",
    "email": "dzenita@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 19,
    "overtimeHours": 15,
    "status": "active",
    "avatar": "DD"
  },
  {
    "id": "emp-8",
    "name": "Filmawit Mebrahatom",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "VW ID.3 (LDK-AC 101)",
    "phone": "0176 / 1082314",
    "email": "fimawity@yhoo.com",
    "address": "35578 Wetzlar",
    "contractHours": 10,
    "hourlyWage": 16.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 20,
    "overtimeHours": 2,
    "status": "active",
    "avatar": "FM"
  },
  {
    "id": "emp-9",
    "name": "Hamlet Hovhannisyan",
    "role": "Pflegehelfer",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Renault Zoe (LDK-AC 102)",
    "phone": "0176 / 1096033",
    "email": "hamlet@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 21,
    "overtimeHours": 5,
    "status": "active",
    "avatar": "HH"
  },
  {
    "id": "emp-10",
    "name": "Inna Zhosan",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "VW e-Up! (LDK-AC 103)",
    "phone": "0176 / 1109752",
    "email": "innazosan2@gmail.com",
    "address": "35578 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 22,
    "overtimeHours": 8,
    "status": "active",
    "avatar": "IZ"
  },
  {
    "id": "emp-11",
    "name": "Liia Grachikova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Opel Corsa-e (LDK-AC 104)",
    "phone": "0176 / 1123471",
    "email": "liia@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 23,
    "overtimeHours": 11,
    "status": "sick",
    "avatar": "LG"
  },
  {
    "id": "emp-12",
    "name": "Liudmyla Ozerova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Smart EQ (LDK-AC 105)",
    "phone": "0176 / 1137190",
    "email": "Team61@jobcenter-lahn-dill.de",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 14,
    "overtimeHours": 14,
    "status": "active",
    "avatar": "LO"
  },
  {
    "id": "emp-13",
    "name": "Maria Del Carmen Botana Serrano",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Dacia Spring (LDK-AC 106)",
    "phone": "0176 / 1150909",
    "email": "botanaserrano@yahoo.es",
    "address": "35578 Wetzlar",
    "contractHours": 10,
    "hourlyWage": 16.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 15,
    "overtimeHours": 1,
    "status": "active",
    "avatar": "MS"
  },
  {
    "id": "emp-14",
    "name": "Mehriban Yetkil",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Privat-PKW (Fahrtkostenerstattung)",
    "phone": "0176 / 1164628",
    "email": "mehriban@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 10,
    "hourlyWage": 16.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 16,
    "overtimeHours": 4,
    "status": "vacation",
    "avatar": "MY"
  },
  {
    "id": "emp-15",
    "name": "Michaela Lins",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "VW ID.3 (LDK-AC 101)",
    "phone": "0176 / 1178347",
    "email": "michaela@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 20,
    "hourlyWage": 18.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 17,
    "overtimeHours": 7,
    "status": "active",
    "avatar": "ML"
  },
  {
    "id": "emp-16",
    "name": "Olga Komarova",
    "role": "Pflegehelfer",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Renault Zoe (LDK-AC 102)",
    "phone": "0176 / 1192066",
    "email": "olga@a-cura.de",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 18,
    "overtimeHours": 10,
    "status": "active",
    "avatar": "OK"
  },
  {
    "id": "emp-17",
    "name": "Sabrina Di Lucente",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "VW e-Up! (LDK-AC 103)",
    "phone": "0176 / 1205785",
    "email": "sabrina@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 10,
    "hourlyWage": 16.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 19,
    "overtimeHours": 13,
    "status": "active",
    "avatar": "SL"
  },
  {
    "id": "emp-18",
    "name": "Sevda Hasanova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Opel Corsa-e (LDK-AC 104)",
    "phone": "0176 / 1219504",
    "email": "sevda@a-cura.de",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 20,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "SH"
  },
  {
    "id": "emp-19",
    "name": "Seyma Kahraman",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Smart EQ (LDK-AC 105)",
    "phone": "0176 / 1233223",
    "email": "seykhr61@gmail.com",
    "address": "35578 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 21,
    "overtimeHours": 3,
    "status": "active",
    "avatar": "SK"
  },
  {
    "id": "emp-20",
    "name": "Shake Babayan",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Dacia Spring (LDK-AC 106)",
    "phone": "0176 / 1246942",
    "email": "babayanshake1970@gmail.com",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 22,
    "overtimeHours": 6,
    "status": "active",
    "avatar": "SB"
  },
  {
    "id": "emp-21",
    "name": "Shkurte_Hajrizaj",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Privat-PKW (Fahrtkostenerstattung)",
    "phone": "0176 / 1260661",
    "email": "shkurte_hajrizaj@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 10,
    "hourlyWage": 16.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 23,
    "overtimeHours": 9,
    "status": "active",
    "avatar": "SH"
  },
  {
    "id": "emp-22",
    "name": "Silvia Opper",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "VW ID.3 (LDK-AC 101)",
    "phone": "0176 / 1274380",
    "email": "silvia@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 10,
    "hourlyWage": 16.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 14,
    "overtimeHours": 12,
    "status": "active",
    "avatar": "SO"
  },
  {
    "id": "emp-23",
    "name": "Sultan Usluoglu",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Renault Zoe (LDK-AC 102)",
    "phone": "0176 / 1288099",
    "email": "sultan@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 20,
    "hourlyWage": 18.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 15,
    "overtimeHours": 15,
    "status": "active",
    "avatar": "SU"
  },
  {
    "id": "emp-24",
    "name": "Uliana Verbina",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "VW e-Up! (LDK-AC 103)",
    "phone": "0176 / 1301818",
    "email": "uliana@a-cura.de",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 20,
    "hourlyWage": 18.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 16,
    "overtimeHours": 2,
    "status": "active",
    "avatar": "UV"
  },
  {
    "id": "emp-25",
    "name": "Viktoriia Bakhmet",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Opel Corsa-e (LDK-AC 104)",
    "phone": "0176 / 1315537",
    "email": "sarac@e-cura.de",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 17,
    "overtimeHours": 5,
    "status": "active",
    "avatar": "VB"
  },
  {
    "id": "emp-26",
    "name": "Viktoriia Savitska",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Smart EQ (LDK-AC 105)",
    "phone": "0176 / 1329256",
    "email": "viktoriia@a-cura.de",
    "address": "Katergasse 6, 35444 Biebertal",
    "contractHours": 40,
    "hourlyWage": 20.5,
    "vacationDaysPerYear": 28,
    "remainingVacationDays": 18,
    "overtimeHours": 8,
    "status": "active",
    "avatar": "VS"
  },
  {
    "id": "emp-27",
    "name": "Vira Subbotina",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Dacia Spring (LDK-AC 106)",
    "phone": "0176 / 1342975",
    "email": "vira@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 20,
    "hourlyWage": 18.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 19,
    "overtimeHours": 11,
    "status": "active",
    "avatar": "VS"
  },
  {
    "id": "emp-28",
    "name": "Yuliia Krasnikova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Privat-PKW (Fahrtkostenerstattung)",
    "phone": "0176 / 1356694",
    "email": "yuliia@a-cura.de",
    "address": "35578 Wetzlar",
    "contractHours": 20,
    "hourlyWage": 18.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 20,
    "overtimeHours": 14,
    "status": "active",
    "avatar": "YK"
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001000",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1040"
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "08:00 - 09:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001017",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "09:15 - 10:15",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-3",
    "name": "Ali Evlic",
    "careLevel": 2,
    "healthInsurance": "IKK classic",
    "insuranceNumber": "A100014386",
    "address": "Berg Str. 32",
    "zip": "35580",
    "city": "Wetzlar",
    "lat": 50.534578,
    "lng": 8.490725,
    "phone": "06441 - 26182",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001034",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "10:30 - 11:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · IKK classic · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001051",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1079"
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "11:45 - 12:45",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001068",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "14:00 - 15:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "Alltagsbegleitung & Einkaufshilfe",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · Barmer · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001085",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "16:00 - 17:00",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001102",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1118"
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "08:00 - 09:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001119",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "09:15 - 10:15",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001136",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "10:30 - 11:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001153",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1157"
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "11:45 - 12:45",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001170",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "14:00 - 15:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001187",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "16:00 - 17:00",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-13",
    "name": "Aras Sarac",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A100086316",
    "address": "Wetzlar Stadtgebiet",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.575,
    "lng": 8.504,
    "phone": "06441 / 23756",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001204",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1196"
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "08:00 - 09:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-14",
    "name": "Arif Dogan",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A100093509",
    "address": "Hermannsteiner Str. 27 A",
    "zip": "35576",
    "city": "wehlas",
    "lat": 50.578,
    "lng": 8.504,
    "phone": "0163-2261711",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001221",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:15 - 10:15",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001238",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "10:30 - 11:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-16",
    "name": "Ayse Tezcan",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A100107895",
    "address": "Niedergirmeser Weg 60",
    "zip": "35576",
    "city": "Lietlar",
    "lat": 50.563,
    "lng": 8.508,
    "phone": "0157-57323276",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001255",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1235"
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "11:45 - 12:45",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001272",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "14:00 - 15:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-18",
    "name": "Aysun Öztürk",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A100122281",
    "address": "Wetzlar Stadtgebiet",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.569,
    "lng": 8.508,
    "phone": "06441 / 25321",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001289",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "16:00 - 17:00",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001306",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1274"
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "08:00 - 09:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-20",
    "name": "Baris Kömürcü",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A100136667",
    "address": "Steinweg 8",
    "zip": "35586",
    "city": "Wetzlar",
    "lat": 50.5826,
    "lng": 8.487781,
    "phone": "0163 - 4817938",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001323",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "09:15 - 10:15",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001340",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "10:30 - 11:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001357",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1313"
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "11:45 - 12:45",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001374",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "14:00 - 15:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Barmer · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001391",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "16:00 - 17:00",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · KKH · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
    "phone": "06441 / 27512",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001408",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1352"
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "08:00 - 09:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-26",
    "name": "Brigitte Maul-Peifer",
    "careLevel": 2,
    "healthInsurance": "KKH",
    "insuranceNumber": "A100179825",
    "address": "Taunusstr. 25",
    "zip": "35578",
    "city": "Weklar",
    "lat": 50.572,
    "lng": 8.512,
    "phone": "06441-73769",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001425",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "09:15 - 10:15",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · KKH · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001442",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "10:30 - 11:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "Alltagsbegleitung & Einkaufshilfe"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001459",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1391"
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "11:45 - 12:45",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Barmer · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001476",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "14:00 - 15:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001493",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "16:00 - 17:00",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001510",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1430"
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "08:00 - 09:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-32",
    "name": "Christa Patzner",
    "careLevel": 2,
    "healthInsurance": "Barmer",
    "insuranceNumber": "A100222983",
    "address": "Wetzlar Stadtgebiet",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.569,
    "lng": 8.516,
    "phone": "0176-61233993",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001527",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "09:15 - 10:15",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Barmer · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001544",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "10:30 - 11:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001561",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1469"
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "11:45 - 12:45",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001578",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "14:00 - 15:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001595",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "16:00 - 17:00",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001612",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1508"
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "08:00 - 09:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-38",
    "name": "Christine Bennek",
    "careLevel": 2,
    "healthInsurance": "BKK",
    "insuranceNumber": "A100266141",
    "address": "Uhlandstr. 2",
    "zip": "35578",
    "city": "Wz",
    "lat": 50.566,
    "lng": 8.52,
    "phone": "06441-75746",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001629",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "09:15 - 10:15",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · BKK · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001646",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "10:30 - 11:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001663",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1547"
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "11:45 - 12:45",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-41",
    "name": "Claudia Jung",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A100287720",
    "address": "Beliner Ring 56",
    "zip": "35576",
    "city": "Wetzlar",
    "lat": 50.566789,
    "lng": 8.485806,
    "phone": "06441-4482068",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001680",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "14:00 - 15:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001697",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "16:00 - 17:00",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001714",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1586"
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "08:00 - 09:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "Alltagsbegleitung & Einkaufshilfe"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 3 · IKK classic · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001731",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "09:15 - 10:15",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-45",
    "name": "Destegül Arlun",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A100316492",
    "address": "Wetzlar Stadtgebiet",
    "zip": "35578",
    "city": "Wetzlar",
    "lat": 50.566,
    "lng": 8.524,
    "phone": "06441 / 33772",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001748",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "10:30 - 11:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001765",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1625"
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "11:45 - 12:45",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · Techniker Krankenkasse · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001782",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Di",
      "Do"
    ],
    "preferredTime": "14:00 - 15:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  },
  {
    "id": "cl-48",
    "name": "Doris Lenkl",
    "careLevel": 2,
    "healthInsurance": "AOK Hessen",
    "insuranceNumber": "A100338071",
    "address": "Solmserweg 45",
    "zip": "35580",
    "city": "Wetzlar",
    "lat": 50.534698,
    "lng": 8.496594,
    "phone": "06441 - 26620 015",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001799",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Do",
      "Fr"
    ],
    "preferredTime": "16:00 - 17:00",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
    "phone": "06441 / 35024",
    "emergencyContact": {
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001816",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": true,
      "location": "Schlüsseltresor Haustür",
      "pinCode": "1664"
    },
    "visitDays": [
      "Mo",
      "Do"
    ],
    "preferredTime": "08:00 - 09:00",
    "durationMinutes": 60,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "§ 39 Verhinderungspflege"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 2 · AOK Hessen · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001833",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Di",
      "Mi",
      "Do",
      "Fr"
    ],
    "preferredTime": "09:15 - 10:15",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung",
      "Alltagsbegleitung & Einkaufshilfe"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 4 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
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
      "name": "Angehöriger / Bevollmächtigter",
      "phone": "0171 / 8001850",
      "relation": "Familie / Vollmacht"
    },
    "doctor": {
      "name": "Hausarztpraxis Wetzlar",
      "phone": "06441 / 44210"
    },
    "keyBox": {
      "hasKey": false
    },
    "visitDays": [
      "Mo",
      "Mi",
      "Fr"
    ],
    "preferredTime": "10:30 - 11:30",
    "durationMinutes": 45,
    "sgbXI_Services": [
      "§ 45b Entlastungsleistungen",
      "Hauswirtschaftliche Versorgung"
    ],
    "sgbV_Services": [],
    "requiresQualifiedNurse": false,
    "allergiesNotes": "Pflegegrad 1 · DAK-Gesundheit · Echte Bestandsakte aus A-Cura Drive.",
    "vitalHistory": []
  }
];

export const INITIAL_TOURS: Tour[] = [
  {
    "id": "tour-1",
    "name": "Tour 1: Wetzlar Süd & Nauborn",
    "shift": "Früh",
    "date": "2026-11-26",
    "driverId": "emp-2",
    "vehicle": "Renault Zoe (LDK-AC 102)",
    "stops": [
      {
        "id": "stop-tour-1-1",
        "clientId": "cl-1",
        "order": 1,
        "plannedArrival": "08:00",
        "plannedDeparture": "09:00",
        "status": "completed",
        "completedServices": [
          "§ 45b Entlastungsleistungen",
          "Hauswirtschaftliche Versorgung",
          "§ 39 Verhinderungspflege"
        ]
      },
      {
        "id": "stop-tour-1-2",
        "clientId": "cl-2",
        "order": 2,
        "plannedArrival": "08:55",
        "plannedDeparture": "09:40",
        "status": "completed",
        "completedServices": [
          "§ 45b Entlastungsleistungen",
          "Hauswirtschaftliche Versorgung"
        ]
      },
      {
        "id": "stop-tour-1-3",
        "clientId": "cl-3",
        "order": 3,
        "plannedArrival": "09:50",
        "plannedDeparture": "10:35",
        "status": "in_progress",
        "completedServices": []
      },
      {
        "id": "stop-tour-1-4",
        "clientId": "cl-4",
        "order": 4,
        "plannedArrival": "10:45",
        "plannedDeparture": "11:45",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-1-5",
        "clientId": "cl-5",
        "order": 5,
        "plannedArrival": "11:40",
        "plannedDeparture": "12:25",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-1-6",
        "clientId": "cl-6",
        "order": 6,
        "plannedArrival": "12:35",
        "plannedDeparture": "13:20",
        "status": "pending",
        "completedServices": []
      }
    ],
    "totalDistanceKm": 18.4,
    "totalDurationMin": 310,
    "unoptimizedDistanceKm": 26.8,
    "fuelSavedKm": 8.4,
    "co2SavedKg": 1.6,
    "status": "unterwegs"
  },
  {
    "id": "tour-2",
    "name": "Tour 2: Naunheim, Garbenheim & Lahnau",
    "shift": "Früh",
    "date": "2026-11-26",
    "driverId": "emp-4",
    "vehicle": "VW e-Up! (LDK-AC 103)",
    "stops": [
      {
        "id": "stop-tour-2-1",
        "clientId": "cl-7",
        "order": 1,
        "plannedArrival": "08:00",
        "plannedDeparture": "09:00",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-2-2",
        "clientId": "cl-8",
        "order": 2,
        "plannedArrival": "08:55",
        "plannedDeparture": "09:40",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-2-3",
        "clientId": "cl-9",
        "order": 3,
        "plannedArrival": "09:50",
        "plannedDeparture": "10:35",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-2-4",
        "clientId": "cl-10",
        "order": 4,
        "plannedArrival": "10:45",
        "plannedDeparture": "11:45",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-2-5",
        "clientId": "cl-11",
        "order": 5,
        "plannedArrival": "11:40",
        "plannedDeparture": "12:25",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-2-6",
        "clientId": "cl-12",
        "order": 6,
        "plannedArrival": "12:35",
        "plannedDeparture": "13:20",
        "status": "pending",
        "completedServices": []
      }
    ],
    "totalDistanceKm": 18.4,
    "totalDurationMin": 310,
    "unoptimizedDistanceKm": 26.8,
    "fuelSavedKm": 8.4,
    "co2SavedKg": 1.6,
    "status": "unterwegs"
  },
  {
    "id": "tour-3",
    "name": "Tour 3: Niedergirmes, Hermannstein & Aßlar",
    "shift": "Früh",
    "date": "2026-11-26",
    "driverId": "emp-9",
    "vehicle": "Opel Corsa-e (LDK-AC 104)",
    "stops": [
      {
        "id": "stop-tour-3-1",
        "clientId": "cl-13",
        "order": 1,
        "plannedArrival": "08:00",
        "plannedDeparture": "09:00",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-2",
        "clientId": "cl-14",
        "order": 2,
        "plannedArrival": "08:55",
        "plannedDeparture": "09:40",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-3",
        "clientId": "cl-15",
        "order": 3,
        "plannedArrival": "09:50",
        "plannedDeparture": "10:35",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-4",
        "clientId": "cl-16",
        "order": 4,
        "plannedArrival": "10:45",
        "plannedDeparture": "11:45",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-5",
        "clientId": "cl-17",
        "order": 5,
        "plannedArrival": "11:40",
        "plannedDeparture": "12:25",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-6",
        "clientId": "cl-18",
        "order": 6,
        "plannedArrival": "12:35",
        "plannedDeparture": "13:20",
        "status": "pending",
        "completedServices": []
      }
    ],
    "totalDistanceKm": 18.4,
    "totalDurationMin": 310,
    "unoptimizedDistanceKm": 26.8,
    "fuelSavedKm": 8.4,
    "co2SavedKg": 1.6,
    "status": "unterwegs"
  },
  {
    "id": "tour-4",
    "name": "Tour 4: Nachmittags- & Verhinderungspflege",
    "shift": "Spät",
    "date": "2026-11-26",
    "driverId": "emp-10",
    "vehicle": "Smart EQ (LDK-AC 105)",
    "stops": [
      {
        "id": "stop-tour-4-1",
        "clientId": "cl-19",
        "order": 1,
        "plannedArrival": "14:00",
        "plannedDeparture": "15:00",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-2",
        "clientId": "cl-20",
        "order": 2,
        "plannedArrival": "14:55",
        "plannedDeparture": "15:40",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-3",
        "clientId": "cl-21",
        "order": 3,
        "plannedArrival": "15:50",
        "plannedDeparture": "16:35",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-4",
        "clientId": "cl-22",
        "order": 4,
        "plannedArrival": "16:45",
        "plannedDeparture": "17:45",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-5",
        "clientId": "cl-23",
        "order": 5,
        "plannedArrival": "17:40",
        "plannedDeparture": "18:25",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-6",
        "clientId": "cl-24",
        "order": 6,
        "plannedArrival": "18:35",
        "plannedDeparture": "19:20",
        "status": "pending",
        "completedServices": []
      }
    ],
    "totalDistanceKm": 18.4,
    "totalDurationMin": 310,
    "unoptimizedDistanceKm": 26.8,
    "fuelSavedKm": 8.4,
    "co2SavedKg": 1.6,
    "status": "geplant"
  }
];

export const INITIAL_SHIFTS: Shift[] = [
  {
    "id": "sh-emp-1-0",
    "employeeId": "emp-1",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-1-1",
    "employeeId": "emp-1",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-1-2",
    "employeeId": "emp-1",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-1-3",
    "employeeId": "emp-1",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-1-4",
    "employeeId": "emp-1",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-2-0",
    "employeeId": "emp-2",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-2-1",
    "employeeId": "emp-2",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-2-2",
    "employeeId": "emp-2",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-2-3",
    "employeeId": "emp-2",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-2-4",
    "employeeId": "emp-2",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-3-0",
    "employeeId": "emp-3",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-3-1",
    "employeeId": "emp-3",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-3-2",
    "employeeId": "emp-3",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-3-3",
    "employeeId": "emp-3",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-3-4",
    "employeeId": "emp-3",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-4-0",
    "employeeId": "emp-4",
    "date": "2026-11-23",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-4-1",
    "employeeId": "emp-4",
    "date": "2026-11-24",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-4-2",
    "employeeId": "emp-4",
    "date": "2026-11-25",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-4-3",
    "employeeId": "emp-4",
    "date": "2026-11-26",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-4-4",
    "employeeId": "emp-4",
    "date": "2026-11-27",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-5-0",
    "employeeId": "emp-5",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-5-1",
    "employeeId": "emp-5",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-5-2",
    "employeeId": "emp-5",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-5-3",
    "employeeId": "emp-5",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-5-4",
    "employeeId": "emp-5",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-6-0",
    "employeeId": "emp-6",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-6-1",
    "employeeId": "emp-6",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-6-2",
    "employeeId": "emp-6",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-6-3",
    "employeeId": "emp-6",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-6-4",
    "employeeId": "emp-6",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-7-0",
    "employeeId": "emp-7",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-7-1",
    "employeeId": "emp-7",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-7-2",
    "employeeId": "emp-7",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-7-3",
    "employeeId": "emp-7",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-7-4",
    "employeeId": "emp-7",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-8-0",
    "employeeId": "emp-8",
    "date": "2026-11-23",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-8-1",
    "employeeId": "emp-8",
    "date": "2026-11-24",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-8-2",
    "employeeId": "emp-8",
    "date": "2026-11-25",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-8-3",
    "employeeId": "emp-8",
    "date": "2026-11-26",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-8-4",
    "employeeId": "emp-8",
    "date": "2026-11-27",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-9-0",
    "employeeId": "emp-9",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-9-1",
    "employeeId": "emp-9",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-9-2",
    "employeeId": "emp-9",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-9-3",
    "employeeId": "emp-9",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-9-4",
    "employeeId": "emp-9",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-10-0",
    "employeeId": "emp-10",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-10-1",
    "employeeId": "emp-10",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-10-2",
    "employeeId": "emp-10",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-10-3",
    "employeeId": "emp-10",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-10-4",
    "employeeId": "emp-10",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-11-0",
    "employeeId": "emp-11",
    "date": "2026-11-23",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00"
  },
  {
    "id": "sh-emp-11-1",
    "employeeId": "emp-11",
    "date": "2026-11-24",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00"
  },
  {
    "id": "sh-emp-11-2",
    "employeeId": "emp-11",
    "date": "2026-11-25",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00"
  },
  {
    "id": "sh-emp-11-3",
    "employeeId": "emp-11",
    "date": "2026-11-26",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00"
  },
  {
    "id": "sh-emp-11-4",
    "employeeId": "emp-11",
    "date": "2026-11-27",
    "type": "K",
    "startTime": "00:00",
    "endTime": "00:00"
  },
  {
    "id": "sh-emp-12-0",
    "employeeId": "emp-12",
    "date": "2026-11-23",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-12-1",
    "employeeId": "emp-12",
    "date": "2026-11-24",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-12-2",
    "employeeId": "emp-12",
    "date": "2026-11-25",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-12-3",
    "employeeId": "emp-12",
    "date": "2026-11-26",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-12-4",
    "employeeId": "emp-12",
    "date": "2026-11-27",
    "type": "S",
    "startTime": "14:00",
    "endTime": "19:00",
    "tourId": "tour-4"
  }
];

export const INITIAL_ABSENCES: Absence[] = [
  {
    "id": "abs-1",
    "employeeId": "emp-11",
    "type": "Krankheit",
    "startDate": "2026-11-25",
    "endDate": "2026-11-27",
    "status": "genehmigt",
    "substituteId": "emp-4",
    "doctorCertificate": true,
    "reason": "eAU vorliegend"
  },
  {
    "id": "abs-2",
    "employeeId": "emp-14",
    "type": "Urlaub",
    "startDate": "2026-11-23",
    "endDate": "2026-11-28",
    "status": "genehmigt",
    "doctorCertificate": false,
    "reason": "Erholungsurlaub"
  }
];

export const INITIAL_PAYROLL: PayrollRecord[] = [
  {
    "id": "pay-emp-1",
    "employeeId": "emp-1",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 187.2,
    "overtimeHours": 14,
    "nightHours": 0,
    "sundayHours": 4,
    "holidayHours": 0,
    "hourlyWage": 32.0,
    "baseGross": 5990.4,
    "sfnBonuses": 64.0,
    "carDeduction": 0,
    "totalGross": 6054.4,
    "estimatedNet": 4359.17,
    "employerTotal": 7325.82,
    "payoutDate": "2026-11-30",
    "status": "geprüft"
  },
  {
    "id": "pay-emp-2",
    "employeeId": "emp-2",
    "month": "2026-11",
    "baseHours": 43.3,
    "actualHours": 43.3,
    "overtimeHours": 0,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 16.5,
    "baseGross": 714.45,
    "sfnBonuses": 0.0,
    "carDeduction": 0,
    "totalGross": 714.45,
    "estimatedNet": 678.73,
    "employerTotal": 864.48,
    "payoutDate": "2026-11-30",
    "status": "geprüft"
  },
  {
    "id": "pay-emp-3",
    "employeeId": "emp-3",
    "month": "2026-11",
    "baseHours": 86.6,
    "actualHours": 89.6,
    "overtimeHours": 3,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 18.5,
    "baseGross": 1657.6,
    "sfnBonuses": 0.0,
    "carDeduction": 0,
    "totalGross": 1657.6,
    "estimatedNet": 1193.47,
    "employerTotal": 2005.7,
    "payoutDate": "2026-11-30",
    "status": "geprüft"
  },
  {
    "id": "pay-emp-4",
    "employeeId": "emp-4",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 179.2,
    "overtimeHours": 6,
    "nightHours": 0,
    "sundayHours": 4,
    "holidayHours": 0,
    "hourlyWage": 20.5,
    "baseGross": 3673.6,
    "sfnBonuses": 41.0,
    "carDeduction": 0,
    "totalGross": 3714.6,
    "estimatedNet": 2674.51,
    "employerTotal": 4494.67,
    "payoutDate": "2026-11-30",
    "status": "geprüft"
  },
  {
    "id": "pay-emp-5",
    "employeeId": "emp-5",
    "month": "2026-11",
    "baseHours": 86.6,
    "actualHours": 95.6,
    "overtimeHours": 9,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 18.5,
    "baseGross": 1768.6,
    "sfnBonuses": 0.0,
    "carDeduction": 0,
    "totalGross": 1768.6,
    "estimatedNet": 1273.39,
    "employerTotal": 2140.01,
    "payoutDate": "2026-11-30",
    "status": "geprüft"
  },
  {
    "id": "pay-emp-6",
    "employeeId": "emp-6",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 185.2,
    "overtimeHours": 12,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 20.5,
    "baseGross": 3796.6,
    "sfnBonuses": 0.0,
    "carDeduction": 0,
    "totalGross": 3796.6,
    "estimatedNet": 2733.55,
    "employerTotal": 4593.89,
    "payoutDate": "2026-11-30",
    "status": "geprüft"
  },
  {
    "id": "pay-emp-7",
    "employeeId": "emp-7",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 188.2,
    "overtimeHours": 15,
    "nightHours": 0,
    "sundayHours": 4,
    "holidayHours": 0,
    "hourlyWage": 20.5,
    "baseGross": 3858.1,
    "sfnBonuses": 41.0,
    "carDeduction": 0,
    "totalGross": 3899.1,
    "estimatedNet": 2807.35,
    "employerTotal": 4717.91,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-8",
    "employeeId": "emp-8",
    "month": "2026-11",
    "baseHours": 43.3,
    "actualHours": 45.3,
    "overtimeHours": 2,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 16.5,
    "baseGross": 747.45,
    "sfnBonuses": 0.0,
    "carDeduction": 0,
    "totalGross": 747.45,
    "estimatedNet": 710.08,
    "employerTotal": 904.41,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-9",
    "employeeId": "emp-9",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 178.2,
    "overtimeHours": 5,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 20.5,
    "baseGross": 3653.1,
    "sfnBonuses": 0.0,
    "carDeduction": 0,
    "totalGross": 3653.1,
    "estimatedNet": 2630.23,
    "employerTotal": 4420.25,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-10",
    "employeeId": "emp-10",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 181.2,
    "overtimeHours": 8,
    "nightHours": 0,
    "sundayHours": 4,
    "holidayHours": 0,
    "hourlyWage": 20.5,
    "baseGross": 3714.6,
    "sfnBonuses": 41.0,
    "carDeduction": 0,
    "totalGross": 3755.6,
    "estimatedNet": 2704.03,
    "employerTotal": 4544.28,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-11",
    "employeeId": "emp-11",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 184.2,
    "overtimeHours": 11,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 20.5,
    "baseGross": 3776.1,
    "sfnBonuses": 0.0,
    "carDeduction": 0,
    "totalGross": 3776.1,
    "estimatedNet": 2718.79,
    "employerTotal": 4569.08,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-12",
    "employeeId": "emp-12",
    "month": "2026-11",
    "baseHours": 173.2,
    "actualHours": 187.2,
    "overtimeHours": 14,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 20.5,
    "baseGross": 3837.6,
    "sfnBonuses": 0.0,
    "carDeduction": 0,
    "totalGross": 3837.6,
    "estimatedNet": 2763.07,
    "employerTotal": 4643.5,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  }
];
