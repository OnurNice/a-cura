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
    "name": "Alla Stasevych",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 10,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "AS",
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
    "name": "Ani Khachatryan",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 20,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "AK",
    "documents": {
      "personalfragebogen": false,
      "arbeitsvertrag": false,
      "fuehrungszeugnis": false,
      "basisqualifikation": false,
      "ersteHilfe": false,
      "bgwUnterweisung": false,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-4",
    "name": "Arzu Abaci",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "AA",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": false,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-5",
    "name": "Ayse Usluoglu",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 20,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "AU",
    "documents": {
      "personalfragebogen": false,
      "arbeitsvertrag": false,
      "fuehrungszeugnis": false,
      "basisqualifikation": false,
      "ersteHilfe": false,
      "bgwUnterweisung": false,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-6",
    "name": "Betülnur Sendinc",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "PLZ, Ort, 35576 Wetzlar",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "BS",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": false,
      "fuehrungszeugnis": true,
      "basisqualifikation": false,
      "ersteHilfe": true,
      "bgwUnterweisung": false,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-7",
    "name": "Dzenita Destanovic",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "DD",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": false,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-8",
    "name": "Filmawit Mebrahatom",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "fimawity@yhoo.com",
    "address": "",
    "contractHours": 10,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "FM",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": false,
      "basisqualifikation": false,
      "ersteHilfe": false,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-9",
    "name": "Hamlet Hovhannisyan",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "HH",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": false,
      "basisqualifikation": false,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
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
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "innazosan2@gmail.com",
    "address": "",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "IZ",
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
    "id": "emp-11",
    "name": "Liia Grachikova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "LG",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-12",
    "name": "Liudmyla Ozerova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "Team61@jobcenter-lahn-dill.de",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "LO",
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
    "id": "emp-13",
    "name": "Maria Del Carmen Botana Serrano",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "botanaserrano@yahoo.es",
    "address": "",
    "contractHours": 10,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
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
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-14",
    "name": "Mehriban Yetkil",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 10,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "MY",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": false,
      "ersteHilfe": true,
      "bgwUnterweisung": false,
      "fuehrerschein": true
    }
  },
  {
    "id": "emp-15",
    "name": "Michaela Lins",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 20,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "ML",
    "documents": {
      "personalfragebogen": false,
      "arbeitsvertrag": false,
      "fuehrungszeugnis": false,
      "basisqualifikation": false,
      "ersteHilfe": false,
      "bgwUnterweisung": false,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-16",
    "name": "Olga Komarova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "OK",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": true,
      "bgwUnterweisung": false,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-17",
    "name": "Sabrina Di Lucente",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 10,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "SL",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-18",
    "name": "Sevda Hasanova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "SH",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": false,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-19",
    "name": "Seyma Kahraman",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "seykhr61@gmail.com",
    "address": "",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "SK",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-20",
    "name": "Shake Babayan",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "babayanshake1970@gmail.com",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "SB",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": false,
      "bgwUnterweisung": true,
      "fuehrerschein": true
    }
  },
  {
    "id": "emp-21",
    "name": "Shkurte_Hajrizaj",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 10,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "SH",
    "documents": {
      "personalfragebogen": false,
      "arbeitsvertrag": false,
      "fuehrungszeugnis": false,
      "basisqualifikation": false,
      "ersteHilfe": false,
      "bgwUnterweisung": false,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-22",
    "name": "Silvia Opper",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 10,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "SO",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": false,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-23",
    "name": "Sultan Usluoglu",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 20,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "SU",
    "documents": {
      "personalfragebogen": false,
      "arbeitsvertrag": false,
      "fuehrungszeugnis": false,
      "basisqualifikation": false,
      "ersteHilfe": false,
      "bgwUnterweisung": false,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-24",
    "name": "Uliana Verbina",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI",
      "Basisqualifikation § 45a SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 20,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "UV",
    "documents": {
      "personalfragebogen": false,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-25",
    "name": "Viktoriia Bakhmet",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "sarac@e-cura.de",
    "address": "„Arbeitgeberin\", 35584 genannt",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "VB",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": true,
      "bgwUnterweisung": true,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-26",
    "name": "Viktoriia Savitska",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": true,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "Katergasse 6, 35444 Biebertal",
    "contractHours": 40,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "VS",
    "documents": {
      "personalfragebogen": true,
      "arbeitsvertrag": true,
      "fuehrungszeugnis": true,
      "basisqualifikation": true,
      "ersteHilfe": false,
      "bgwUnterweisung": true,
      "fuehrerschein": true
    }
  },
  {
    "id": "emp-27",
    "name": "Vira Subbotina",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 20,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "VS",
    "documents": {
      "personalfragebogen": false,
      "arbeitsvertrag": false,
      "fuehrungszeugnis": false,
      "basisqualifikation": false,
      "ersteHilfe": false,
      "bgwUnterweisung": false,
      "fuehrerschein": false
    }
  },
  {
    "id": "emp-28",
    "name": "Yuliia Krasnikova",
    "role": "Betreuungskraft",
    "qualifications": [
      "§ 45b SGB XI"
    ],
    "hasDriverLicense": false,
    "assignedVehicle": "Dienst- / Einsatzfahrzeug",
    "phone": "",
    "email": "",
    "address": "",
    "contractHours": 20,
    "hourlyWage": 14.5,
    "vacationDaysPerYear": 24,
    "remainingVacationDays": 24,
    "overtimeHours": 0,
    "status": "active",
    "avatar": "YK",
    "documents": {
      "personalfragebogen": false,
      "arbeitsvertrag": false,
      "fuehrungszeugnis": false,
      "basisqualifikation": false,
      "ersteHilfe": false,
      "bgwUnterweisung": false,
      "fuehrerschein": false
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
    "allergiesNotes": "Pflegegrad 2 · IKK classic",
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
  }
];

export const INITIAL_TOURS: Tour[] = [
  {
    "id": "tour-1",
    "name": "Tour 1: Wetzlar Süd & Nauborn",
    "shift": "Früh",
    "date": "2026-11-26",
    "driverId": "emp-2",
    "vehicle": "Einsatzfahrzeug 1",
    "stops": [
      {
        "id": "stop-tour-1-1",
        "clientId": "cl-1",
        "order": 1,
        "plannedArrival": "08:00",
        "plannedDeparture": "09:00",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-1-2",
        "clientId": "cl-2",
        "order": 2,
        "plannedArrival": "09:10",
        "plannedDeparture": "10:10",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-1-3",
        "clientId": "cl-3",
        "order": 3,
        "plannedArrival": "10:20",
        "plannedDeparture": "11:20",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-1-4",
        "clientId": "cl-4",
        "order": 4,
        "plannedArrival": "11:30",
        "plannedDeparture": "12:30",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-1-5",
        "clientId": "cl-5",
        "order": 5,
        "plannedArrival": "12:40",
        "plannedDeparture": "13:40",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-1-6",
        "clientId": "cl-6",
        "order": 6,
        "plannedArrival": "13:50",
        "plannedDeparture": "14:50",
        "status": "pending",
        "completedServices": []
      }
    ],
    "totalDistanceKm": 0,
    "totalDurationMin": 0,
    "status": "geplant"
  },
  {
    "id": "tour-2",
    "name": "Tour 2: Naunheim, Garbenheim & Lahnau",
    "shift": "Früh",
    "date": "2026-11-26",
    "driverId": "emp-4",
    "vehicle": "Einsatzfahrzeug 2",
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
        "plannedArrival": "09:10",
        "plannedDeparture": "10:10",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-2-3",
        "clientId": "cl-9",
        "order": 3,
        "plannedArrival": "10:20",
        "plannedDeparture": "11:20",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-2-4",
        "clientId": "cl-10",
        "order": 4,
        "plannedArrival": "11:30",
        "plannedDeparture": "12:30",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-2-5",
        "clientId": "cl-11",
        "order": 5,
        "plannedArrival": "12:40",
        "plannedDeparture": "13:40",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-2-6",
        "clientId": "cl-12",
        "order": 6,
        "plannedArrival": "13:50",
        "plannedDeparture": "14:50",
        "status": "pending",
        "completedServices": []
      }
    ],
    "totalDistanceKm": 0,
    "totalDurationMin": 0,
    "status": "geplant"
  },
  {
    "id": "tour-3",
    "name": "Tour 3: Niedergirmes, Hermannstein & Aßlar",
    "shift": "Früh",
    "date": "2026-11-26",
    "driverId": "emp-9",
    "vehicle": "Einsatzfahrzeug 3",
    "stops": [
      {
        "id": "stop-tour-3-1",
        "clientId": "cl-14",
        "order": 1,
        "plannedArrival": "08:00",
        "plannedDeparture": "09:00",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-2",
        "clientId": "cl-15",
        "order": 2,
        "plannedArrival": "09:10",
        "plannedDeparture": "10:10",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-3",
        "clientId": "cl-16",
        "order": 3,
        "plannedArrival": "10:20",
        "plannedDeparture": "11:20",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-4",
        "clientId": "cl-17",
        "order": 4,
        "plannedArrival": "11:30",
        "plannedDeparture": "12:30",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-5",
        "clientId": "cl-19",
        "order": 5,
        "plannedArrival": "12:40",
        "plannedDeparture": "13:40",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-3-6",
        "clientId": "cl-20",
        "order": 6,
        "plannedArrival": "13:50",
        "plannedDeparture": "14:50",
        "status": "pending",
        "completedServices": []
      }
    ],
    "totalDistanceKm": 0,
    "totalDurationMin": 0,
    "status": "geplant"
  },
  {
    "id": "tour-4",
    "name": "Tour 4: Nachmittag & Verhinderungspflege",
    "shift": "Spät",
    "date": "2026-11-26",
    "driverId": "emp-10",
    "vehicle": "Einsatzfahrzeug 4",
    "stops": [
      {
        "id": "stop-tour-4-1",
        "clientId": "cl-21",
        "order": 1,
        "plannedArrival": "14:00",
        "plannedDeparture": "15:00",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-2",
        "clientId": "cl-22",
        "order": 2,
        "plannedArrival": "15:10",
        "plannedDeparture": "16:10",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-3",
        "clientId": "cl-23",
        "order": 3,
        "plannedArrival": "16:20",
        "plannedDeparture": "17:20",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-4",
        "clientId": "cl-24",
        "order": 4,
        "plannedArrival": "17:30",
        "plannedDeparture": "18:30",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-5",
        "clientId": "cl-25",
        "order": 5,
        "plannedArrival": "18:40",
        "plannedDeparture": "19:40",
        "status": "pending",
        "completedServices": []
      },
      {
        "id": "stop-tour-4-6",
        "clientId": "cl-26",
        "order": 6,
        "plannedArrival": "19:50",
        "plannedDeparture": "20:50",
        "status": "pending",
        "completedServices": []
      }
    ],
    "totalDistanceKm": 0,
    "totalDurationMin": 0,
    "status": "geplant"
  }
];

export const INITIAL_SHIFTS: Shift[] = [
  {
    "id": "sh-emp-2-0",
    "employeeId": "emp-2",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-2-1",
    "employeeId": "emp-2",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-2-2",
    "employeeId": "emp-2",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-2-3",
    "employeeId": "emp-2",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-2-4",
    "employeeId": "emp-2",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-3-0",
    "employeeId": "emp-3",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-3-1",
    "employeeId": "emp-3",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-3-2",
    "employeeId": "emp-3",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-3-3",
    "employeeId": "emp-3",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-3-4",
    "employeeId": "emp-3",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-4-0",
    "employeeId": "emp-4",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-4-1",
    "employeeId": "emp-4",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-4-2",
    "employeeId": "emp-4",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-4-3",
    "employeeId": "emp-4",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-4-4",
    "employeeId": "emp-4",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-5-0",
    "employeeId": "emp-5",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-5-1",
    "employeeId": "emp-5",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-5-2",
    "employeeId": "emp-5",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-5-3",
    "employeeId": "emp-5",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-5-4",
    "employeeId": "emp-5",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-6-0",
    "employeeId": "emp-6",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-6-1",
    "employeeId": "emp-6",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-6-2",
    "employeeId": "emp-6",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-6-3",
    "employeeId": "emp-6",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-6-4",
    "employeeId": "emp-6",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-7-0",
    "employeeId": "emp-7",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-7-1",
    "employeeId": "emp-7",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-7-2",
    "employeeId": "emp-7",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-7-3",
    "employeeId": "emp-7",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-7-4",
    "employeeId": "emp-7",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-8-0",
    "employeeId": "emp-8",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-8-1",
    "employeeId": "emp-8",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-8-2",
    "employeeId": "emp-8",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-8-3",
    "employeeId": "emp-8",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-8-4",
    "employeeId": "emp-8",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-9-0",
    "employeeId": "emp-9",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-9-1",
    "employeeId": "emp-9",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-9-2",
    "employeeId": "emp-9",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-9-3",
    "employeeId": "emp-9",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-9-4",
    "employeeId": "emp-9",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-10-0",
    "employeeId": "emp-10",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-10-1",
    "employeeId": "emp-10",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-10-2",
    "employeeId": "emp-10",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-10-3",
    "employeeId": "emp-10",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-10-4",
    "employeeId": "emp-10",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-1"
  },
  {
    "id": "sh-emp-11-0",
    "employeeId": "emp-11",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-11-1",
    "employeeId": "emp-11",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-11-2",
    "employeeId": "emp-11",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-11-3",
    "employeeId": "emp-11",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-11-4",
    "employeeId": "emp-11",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-2"
  },
  {
    "id": "sh-emp-12-0",
    "employeeId": "emp-12",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-12-1",
    "employeeId": "emp-12",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-12-2",
    "employeeId": "emp-12",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-12-3",
    "employeeId": "emp-12",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-12-4",
    "employeeId": "emp-12",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-3"
  },
  {
    "id": "sh-emp-13-0",
    "employeeId": "emp-13",
    "date": "2026-11-23",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-13-1",
    "employeeId": "emp-13",
    "date": "2026-11-24",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-13-2",
    "employeeId": "emp-13",
    "date": "2026-11-25",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-13-3",
    "employeeId": "emp-13",
    "date": "2026-11-26",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  },
  {
    "id": "sh-emp-13-4",
    "employeeId": "emp-13",
    "date": "2026-11-27",
    "type": "F",
    "startTime": "08:00",
    "endTime": "14:00",
    "tourId": "tour-4"
  }
];

export const INITIAL_ABSENCES: Absence[] = [];

export const INITIAL_PAYROLL: PayrollRecord[] = [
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
    "hourlyWage": 14.5,
    "baseGross": 627.85,
    "sfnBonuses": 0,
    "carDeduction": 0,
    "totalGross": 627.85,
    "estimatedNet": 596.46,
    "employerTotal": 759.7,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-3",
    "employeeId": "emp-3",
    "month": "2026-11",
    "baseHours": 86.6,
    "actualHours": 86.6,
    "overtimeHours": 0,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 14.5,
    "baseGross": 1255.7,
    "sfnBonuses": 0,
    "carDeduction": 0,
    "totalGross": 1255.7,
    "estimatedNet": 904.1,
    "employerTotal": 1519.4,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-4",
    "employeeId": "emp-4",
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
    "id": "pay-emp-5",
    "employeeId": "emp-5",
    "month": "2026-11",
    "baseHours": 86.6,
    "actualHours": 86.6,
    "overtimeHours": 0,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 14.5,
    "baseGross": 1255.7,
    "sfnBonuses": 0,
    "carDeduction": 0,
    "totalGross": 1255.7,
    "estimatedNet": 904.1,
    "employerTotal": 1519.4,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-6",
    "employeeId": "emp-6",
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
    "id": "pay-emp-7",
    "employeeId": "emp-7",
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
    "id": "pay-emp-8",
    "employeeId": "emp-8",
    "month": "2026-11",
    "baseHours": 43.3,
    "actualHours": 43.3,
    "overtimeHours": 0,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 14.5,
    "baseGross": 627.85,
    "sfnBonuses": 0,
    "carDeduction": 0,
    "totalGross": 627.85,
    "estimatedNet": 596.46,
    "employerTotal": 759.7,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  },
  {
    "id": "pay-emp-9",
    "employeeId": "emp-9",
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
    "id": "pay-emp-10",
    "employeeId": "emp-10",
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
    "id": "pay-emp-11",
    "employeeId": "emp-11",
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
    "id": "pay-emp-12",
    "employeeId": "emp-12",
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
    "id": "pay-emp-13",
    "employeeId": "emp-13",
    "month": "2026-11",
    "baseHours": 43.3,
    "actualHours": 43.3,
    "overtimeHours": 0,
    "nightHours": 0,
    "sundayHours": 0,
    "holidayHours": 0,
    "hourlyWage": 14.5,
    "baseGross": 627.85,
    "sfnBonuses": 0,
    "carDeduction": 0,
    "totalGross": 627.85,
    "estimatedNet": 596.46,
    "employerTotal": 759.7,
    "payoutDate": "2026-11-30",
    "status": "entwurf"
  }
];
