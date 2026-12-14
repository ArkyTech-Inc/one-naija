export type GeographyKind = "state" | "fct";
export type AdministrativeAreaKind = "lga" | "area_council";

export type StateOption = {
  id: string;
  name: string;
  code: string;
  kind: GeographyKind;
};

export type AdministrativeAreaOption = {
  id: string;
  stateId: string;
  name: string;
  kind: AdministrativeAreaKind;
};

export type LgaOption = AdministrativeAreaOption;

export const GEOGRAPHY_DATASET_VERSION = "2026-12-14.1";

export const NIGERIAN_STATES: readonly StateOption[] = [
  {
    "id": "ng-abia",
    "name": "Abia",
    "code": "AB",
    "kind": "state"
  },
  {
    "id": "ng-adamawa",
    "name": "Adamawa",
    "code": "AD",
    "kind": "state"
  },
  {
    "id": "ng-akwa-ibom",
    "name": "Akwa Ibom",
    "code": "AK",
    "kind": "state"
  },
  {
    "id": "ng-anambra",
    "name": "Anambra",
    "code": "AN",
    "kind": "state"
  },
  {
    "id": "ng-bauchi",
    "name": "Bauchi",
    "code": "BA",
    "kind": "state"
  },
  {
    "id": "ng-bayelsa",
    "name": "Bayelsa",
    "code": "BY",
    "kind": "state"
  },
  {
    "id": "ng-benue",
    "name": "Benue",
    "code": "BE",
    "kind": "state"
  },
  {
    "id": "ng-borno",
    "name": "Borno",
    "code": "BO",
    "kind": "state"
  },
  {
    "id": "ng-cross-river",
    "name": "Cross River",
    "code": "CR",
    "kind": "state"
  },
  {
    "id": "ng-delta",
    "name": "Delta",
    "code": "DE",
    "kind": "state"
  },
  {
    "id": "ng-ebonyi",
    "name": "Ebonyi",
    "code": "EB",
    "kind": "state"
  },
  {
    "id": "ng-edo",
    "name": "Edo",
    "code": "ED",
    "kind": "state"
  },
  {
    "id": "ng-ekiti",
    "name": "Ekiti",
    "code": "EK",
    "kind": "state"
  },
  {
    "id": "ng-enugu",
    "name": "Enugu",
    "code": "EN",
    "kind": "state"
  },
  {
    "id": "ng-federal-capital-territory",
    "name": "Federal Capital Territory (FCT)",
    "code": "FCT",
    "kind": "fct"
  },
  {
    "id": "ng-gombe",
    "name": "Gombe",
    "code": "GO",
    "kind": "state"
  },
  {
    "id": "ng-imo",
    "name": "Imo",
    "code": "IM",
    "kind": "state"
  },
  {
    "id": "ng-jigawa",
    "name": "Jigawa",
    "code": "JI",
    "kind": "state"
  },
  {
    "id": "ng-kaduna",
    "name": "Kaduna",
    "code": "KD",
    "kind": "state"
  },
  {
    "id": "ng-kano",
    "name": "Kano",
    "code": "KN",
    "kind": "state"
  },
  {
    "id": "ng-katsina",
    "name": "Katsina",
    "code": "KT",
    "kind": "state"
  },
  {
    "id": "ng-kebbi",
    "name": "Kebbi",
    "code": "KE",
    "kind": "state"
  },
  {
    "id": "ng-kogi",
    "name": "Kogi",
    "code": "KO",
    "kind": "state"
  },
  {
    "id": "ng-kwara",
    "name": "Kwara",
    "code": "KW",
    "kind": "state"
  },
  {
    "id": "ng-lagos",
    "name": "Lagos",
    "code": "LA",
    "kind": "state"
  },
  {
    "id": "ng-nasarawa",
    "name": "Nasarawa",
    "code": "NA",
    "kind": "state"
  },
  {
    "id": "ng-niger",
    "name": "Niger",
    "code": "NI",
    "kind": "state"
  },
  {
    "id": "ng-ogun",
    "name": "Ogun",
    "code": "OG",
    "kind": "state"
  },
  {
    "id": "ng-ondo",
    "name": "Ondo",
    "code": "ON",
    "kind": "state"
  },
  {
    "id": "ng-osun",
    "name": "Osun",
    "code": "OS",
    "kind": "state"
  },
  {
    "id": "ng-oyo",
    "name": "Oyo",
    "code": "OY",
    "kind": "state"
  },
  {
    "id": "ng-plateau",
    "name": "Plateau",
    "code": "PL",
    "kind": "state"
  },
  {
    "id": "ng-rivers",
    "name": "Rivers",
    "code": "RI",
    "kind": "state"
  },
  {
    "id": "ng-sokoto",
    "name": "Sokoto",
    "code": "SO",
    "kind": "state"
  },
  {
    "id": "ng-taraba",
    "name": "Taraba",
    "code": "TA",
    "kind": "state"
  },
  {
    "id": "ng-yobe",
    "name": "Yobe",
    "code": "YO",
    "kind": "state"
  },
  {
    "id": "ng-zamfara",
    "name": "Zamfara",
    "code": "ZA",
    "kind": "state"
  }
];

export const NIGERIAN_ADMINISTRATIVE_AREAS: readonly AdministrativeAreaOption[] = [
  {
    "id": "ng-abia-aba-north",
    "stateId": "ng-abia",
    "name": "Aba North",
    "kind": "lga"
  },
  {
    "id": "ng-abia-aba-south",
    "stateId": "ng-abia",
    "name": "Aba South",
    "kind": "lga"
  },
  {
    "id": "ng-abia-arochukwu",
    "stateId": "ng-abia",
    "name": "Arochukwu",
    "kind": "lga"
  },
  {
    "id": "ng-abia-bende",
    "stateId": "ng-abia",
    "name": "Bende",
    "kind": "lga"
  },
  {
    "id": "ng-abia-ikwuano",
    "stateId": "ng-abia",
    "name": "Ikwuano",
    "kind": "lga"
  },
  {
    "id": "ng-abia-isiala-ngwa-north",
    "stateId": "ng-abia",
    "name": "Isiala Ngwa North",
    "kind": "lga"
  },
  {
    "id": "ng-abia-isiala-ngwa-south",
    "stateId": "ng-abia",
    "name": "Isiala Ngwa South",
    "kind": "lga"
  },
  {
    "id": "ng-abia-isuikwuato",
    "stateId": "ng-abia",
    "name": "Isuikwuato",
    "kind": "lga"
  },
  {
    "id": "ng-abia-obi-ngwa",
    "stateId": "ng-abia",
    "name": "Obi Ngwa",
    "kind": "lga"
  },
  {
    "id": "ng-abia-ohafia",
    "stateId": "ng-abia",
    "name": "Ohafia",
    "kind": "lga"
  },
  {
    "id": "ng-abia-osisioma",
    "stateId": "ng-abia",
    "name": "Osisioma",
    "kind": "lga"
  },
  {
    "id": "ng-abia-ugwunagbo",
    "stateId": "ng-abia",
    "name": "Ugwunagbo",
    "kind": "lga"
  },
  {
    "id": "ng-abia-ukwa-east",
    "stateId": "ng-abia",
    "name": "Ukwa East",
    "kind": "lga"
  },
  {
    "id": "ng-abia-ukwa-west",
    "stateId": "ng-abia",
    "name": "Ukwa West",
    "kind": "lga"
  },
  {
    "id": "ng-abia-umu-nneochi",
    "stateId": "ng-abia",
    "name": "Umu-Nneochi",
    "kind": "lga"
  },
  {
    "id": "ng-abia-umuahia-north",
    "stateId": "ng-abia",
    "name": "Umuahia North",
    "kind": "lga"
  },
  {
    "id": "ng-abia-umuahia-south",
    "stateId": "ng-abia",
    "name": "Umuahia South",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-demsa",
    "stateId": "ng-adamawa",
    "name": "Demsa",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-fufore",
    "stateId": "ng-adamawa",
    "name": "Fufore",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-ganye",
    "stateId": "ng-adamawa",
    "name": "Ganye",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-girei",
    "stateId": "ng-adamawa",
    "name": "Girei",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-gombi",
    "stateId": "ng-adamawa",
    "name": "Gombi",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-guyuk",
    "stateId": "ng-adamawa",
    "name": "Guyuk",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-hong",
    "stateId": "ng-adamawa",
    "name": "Hong",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-jada",
    "stateId": "ng-adamawa",
    "name": "Jada",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-lamurde",
    "stateId": "ng-adamawa",
    "name": "Lamurde",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-madagali",
    "stateId": "ng-adamawa",
    "name": "Madagali",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-maiha",
    "stateId": "ng-adamawa",
    "name": "Maiha",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-mayo-belwa",
    "stateId": "ng-adamawa",
    "name": "Mayo Belwa",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-michika",
    "stateId": "ng-adamawa",
    "name": "Michika",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-mubi-north",
    "stateId": "ng-adamawa",
    "name": "Mubi North",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-mubi-south",
    "stateId": "ng-adamawa",
    "name": "Mubi South",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-numan",
    "stateId": "ng-adamawa",
    "name": "Numan",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-shelleng",
    "stateId": "ng-adamawa",
    "name": "Shelleng",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-song",
    "stateId": "ng-adamawa",
    "name": "Song",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-toungo",
    "stateId": "ng-adamawa",
    "name": "Toungo",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-yola-north",
    "stateId": "ng-adamawa",
    "name": "Yola North",
    "kind": "lga"
  },
  {
    "id": "ng-adamawa-yola-south",
    "stateId": "ng-adamawa",
    "name": "Yola South",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-abak",
    "stateId": "ng-akwa-ibom",
    "name": "Abak",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-eastern-obolo",
    "stateId": "ng-akwa-ibom",
    "name": "Eastern Obolo",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-eket",
    "stateId": "ng-akwa-ibom",
    "name": "Eket",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-esit-eket",
    "stateId": "ng-akwa-ibom",
    "name": "Esit Eket",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-essien-udim",
    "stateId": "ng-akwa-ibom",
    "name": "Essien Udim",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-etim-ekpo",
    "stateId": "ng-akwa-ibom",
    "name": "Etim Ekpo",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-etinan",
    "stateId": "ng-akwa-ibom",
    "name": "Etinan",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-ibeno",
    "stateId": "ng-akwa-ibom",
    "name": "Ibeno",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-ibesikpo-asutan",
    "stateId": "ng-akwa-ibom",
    "name": "Ibesikpo Asutan",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-ibiono-ibom",
    "stateId": "ng-akwa-ibom",
    "name": "Ibiono Ibom",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-ika",
    "stateId": "ng-akwa-ibom",
    "name": "Ika",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-ikono",
    "stateId": "ng-akwa-ibom",
    "name": "Ikono",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-ikot-abasi",
    "stateId": "ng-akwa-ibom",
    "name": "Ikot Abasi",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-ikot-ekpene",
    "stateId": "ng-akwa-ibom",
    "name": "Ikot Ekpene",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-ini",
    "stateId": "ng-akwa-ibom",
    "name": "Ini",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-itu",
    "stateId": "ng-akwa-ibom",
    "name": "Itu",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-mbo",
    "stateId": "ng-akwa-ibom",
    "name": "Mbo",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-mkpat-enin",
    "stateId": "ng-akwa-ibom",
    "name": "Mkpat Enin",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-nsit-atai",
    "stateId": "ng-akwa-ibom",
    "name": "Nsit Atai",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-nsit-ibom",
    "stateId": "ng-akwa-ibom",
    "name": "Nsit Ibom",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-nsit-ubium",
    "stateId": "ng-akwa-ibom",
    "name": "Nsit Ubium",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-obot-akara",
    "stateId": "ng-akwa-ibom",
    "name": "Obot Akara",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-okobo",
    "stateId": "ng-akwa-ibom",
    "name": "Okobo",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-onna",
    "stateId": "ng-akwa-ibom",
    "name": "Onna",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-oron",
    "stateId": "ng-akwa-ibom",
    "name": "Oron",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-oruk-anam",
    "stateId": "ng-akwa-ibom",
    "name": "Oruk Anam",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-udung-uko",
    "stateId": "ng-akwa-ibom",
    "name": "Udung Uko",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-ukanafun",
    "stateId": "ng-akwa-ibom",
    "name": "Ukanafun",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-uruan",
    "stateId": "ng-akwa-ibom",
    "name": "Uruan",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-urue-offong-oruko",
    "stateId": "ng-akwa-ibom",
    "name": "Urue Offong/Oruko",
    "kind": "lga"
  },
  {
    "id": "ng-akwa-ibom-uyo",
    "stateId": "ng-akwa-ibom",
    "name": "Uyo",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-aguata",
    "stateId": "ng-anambra",
    "name": "Aguata",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-anambra-east",
    "stateId": "ng-anambra",
    "name": "Anambra East",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-anambra-west",
    "stateId": "ng-anambra",
    "name": "Anambra West",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-anaocha",
    "stateId": "ng-anambra",
    "name": "Anaocha",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-awka-north",
    "stateId": "ng-anambra",
    "name": "Awka North",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-awka-south",
    "stateId": "ng-anambra",
    "name": "Awka South",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-ayamelum",
    "stateId": "ng-anambra",
    "name": "Ayamelum",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-dunukofia",
    "stateId": "ng-anambra",
    "name": "Dunukofia",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-ekwusigo",
    "stateId": "ng-anambra",
    "name": "Ekwusigo",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-idemili-north",
    "stateId": "ng-anambra",
    "name": "Idemili North",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-idemili-south",
    "stateId": "ng-anambra",
    "name": "Idemili South",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-ihiala",
    "stateId": "ng-anambra",
    "name": "Ihiala",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-njikoka",
    "stateId": "ng-anambra",
    "name": "Njikoka",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-nnewi-north",
    "stateId": "ng-anambra",
    "name": "Nnewi North",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-nnewi-south",
    "stateId": "ng-anambra",
    "name": "Nnewi South",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-ogbaru",
    "stateId": "ng-anambra",
    "name": "Ogbaru",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-onitsha-north",
    "stateId": "ng-anambra",
    "name": "Onitsha North",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-onitsha-south",
    "stateId": "ng-anambra",
    "name": "Onitsha South",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-orumba-north",
    "stateId": "ng-anambra",
    "name": "Orumba North",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-orumba-south",
    "stateId": "ng-anambra",
    "name": "Orumba South",
    "kind": "lga"
  },
  {
    "id": "ng-anambra-oyi",
    "stateId": "ng-anambra",
    "name": "Oyi",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-alkaleri",
    "stateId": "ng-bauchi",
    "name": "Alkaleri",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-bauchi",
    "stateId": "ng-bauchi",
    "name": "Bauchi",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-bogoro",
    "stateId": "ng-bauchi",
    "name": "Bogoro",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-damban",
    "stateId": "ng-bauchi",
    "name": "Damban",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-darazo",
    "stateId": "ng-bauchi",
    "name": "Darazo",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-dass",
    "stateId": "ng-bauchi",
    "name": "Dass",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-gamawa",
    "stateId": "ng-bauchi",
    "name": "Gamawa",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-ganjuwa",
    "stateId": "ng-bauchi",
    "name": "Ganjuwa",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-giade",
    "stateId": "ng-bauchi",
    "name": "Giade",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-itas-gadau",
    "stateId": "ng-bauchi",
    "name": "Itas/Gadau",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-jama-are",
    "stateId": "ng-bauchi",
    "name": "Jama'are",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-katagum",
    "stateId": "ng-bauchi",
    "name": "Katagum",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-kirfi",
    "stateId": "ng-bauchi",
    "name": "Kirfi",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-misau",
    "stateId": "ng-bauchi",
    "name": "Misau",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-ningi",
    "stateId": "ng-bauchi",
    "name": "Ningi",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-shira",
    "stateId": "ng-bauchi",
    "name": "Shira",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-tafawa-balewa",
    "stateId": "ng-bauchi",
    "name": "Tafawa Balewa",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-toro",
    "stateId": "ng-bauchi",
    "name": "Toro",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-warji",
    "stateId": "ng-bauchi",
    "name": "Warji",
    "kind": "lga"
  },
  {
    "id": "ng-bauchi-zaki",
    "stateId": "ng-bauchi",
    "name": "Zaki",
    "kind": "lga"
  },
  {
    "id": "ng-bayelsa-brass",
    "stateId": "ng-bayelsa",
    "name": "Brass",
    "kind": "lga"
  },
  {
    "id": "ng-bayelsa-ekeremor",
    "stateId": "ng-bayelsa",
    "name": "Ekeremor",
    "kind": "lga"
  },
  {
    "id": "ng-bayelsa-kolokuma-opokuma",
    "stateId": "ng-bayelsa",
    "name": "Kolokuma/Opokuma",
    "kind": "lga"
  },
  {
    "id": "ng-bayelsa-nembe",
    "stateId": "ng-bayelsa",
    "name": "Nembe",
    "kind": "lga"
  },
  {
    "id": "ng-bayelsa-ogbia",
    "stateId": "ng-bayelsa",
    "name": "Ogbia",
    "kind": "lga"
  },
  {
    "id": "ng-bayelsa-sagbama",
    "stateId": "ng-bayelsa",
    "name": "Sagbama",
    "kind": "lga"
  },
  {
    "id": "ng-bayelsa-southern-ijaw",
    "stateId": "ng-bayelsa",
    "name": "Southern Ijaw",
    "kind": "lga"
  },
  {
    "id": "ng-bayelsa-yenagoa",
    "stateId": "ng-bayelsa",
    "name": "Yenagoa",
    "kind": "lga"
  },
  {
    "id": "ng-benue-ado",
    "stateId": "ng-benue",
    "name": "Ado",
    "kind": "lga"
  },
  {
    "id": "ng-benue-agatu",
    "stateId": "ng-benue",
    "name": "Agatu",
    "kind": "lga"
  },
  {
    "id": "ng-benue-apa",
    "stateId": "ng-benue",
    "name": "Apa",
    "kind": "lga"
  },
  {
    "id": "ng-benue-buruku",
    "stateId": "ng-benue",
    "name": "Buruku",
    "kind": "lga"
  },
  {
    "id": "ng-benue-gboko",
    "stateId": "ng-benue",
    "name": "Gboko",
    "kind": "lga"
  },
  {
    "id": "ng-benue-guma",
    "stateId": "ng-benue",
    "name": "Guma",
    "kind": "lga"
  },
  {
    "id": "ng-benue-gwer-east",
    "stateId": "ng-benue",
    "name": "Gwer East",
    "kind": "lga"
  },
  {
    "id": "ng-benue-gwer-west",
    "stateId": "ng-benue",
    "name": "Gwer West",
    "kind": "lga"
  },
  {
    "id": "ng-benue-katsina-ala",
    "stateId": "ng-benue",
    "name": "Katsina Ala",
    "kind": "lga"
  },
  {
    "id": "ng-benue-konshisha",
    "stateId": "ng-benue",
    "name": "Konshisha",
    "kind": "lga"
  },
  {
    "id": "ng-benue-kwande",
    "stateId": "ng-benue",
    "name": "Kwande",
    "kind": "lga"
  },
  {
    "id": "ng-benue-logo",
    "stateId": "ng-benue",
    "name": "Logo",
    "kind": "lga"
  },
  {
    "id": "ng-benue-makurdi",
    "stateId": "ng-benue",
    "name": "Makurdi",
    "kind": "lga"
  },
  {
    "id": "ng-benue-obi",
    "stateId": "ng-benue",
    "name": "Obi",
    "kind": "lga"
  },
  {
    "id": "ng-benue-ogbadibo",
    "stateId": "ng-benue",
    "name": "Ogbadibo",
    "kind": "lga"
  },
  {
    "id": "ng-benue-ohimini",
    "stateId": "ng-benue",
    "name": "Ohimini",
    "kind": "lga"
  },
  {
    "id": "ng-benue-oju",
    "stateId": "ng-benue",
    "name": "Oju",
    "kind": "lga"
  },
  {
    "id": "ng-benue-okpokwu",
    "stateId": "ng-benue",
    "name": "Okpokwu",
    "kind": "lga"
  },
  {
    "id": "ng-benue-otukpo",
    "stateId": "ng-benue",
    "name": "Otukpo",
    "kind": "lga"
  },
  {
    "id": "ng-benue-tarka",
    "stateId": "ng-benue",
    "name": "Tarka",
    "kind": "lga"
  },
  {
    "id": "ng-benue-ukum",
    "stateId": "ng-benue",
    "name": "Ukum",
    "kind": "lga"
  },
  {
    "id": "ng-benue-ushongo",
    "stateId": "ng-benue",
    "name": "Ushongo",
    "kind": "lga"
  },
  {
    "id": "ng-benue-vandeikya",
    "stateId": "ng-benue",
    "name": "Vandeikya",
    "kind": "lga"
  },
  {
    "id": "ng-borno-abadam",
    "stateId": "ng-borno",
    "name": "Abadam",
    "kind": "lga"
  },
  {
    "id": "ng-borno-askira-uba",
    "stateId": "ng-borno",
    "name": "Askira/Uba",
    "kind": "lga"
  },
  {
    "id": "ng-borno-bama",
    "stateId": "ng-borno",
    "name": "Bama",
    "kind": "lga"
  },
  {
    "id": "ng-borno-bayo",
    "stateId": "ng-borno",
    "name": "Bayo",
    "kind": "lga"
  },
  {
    "id": "ng-borno-biu",
    "stateId": "ng-borno",
    "name": "Biu",
    "kind": "lga"
  },
  {
    "id": "ng-borno-chibok",
    "stateId": "ng-borno",
    "name": "Chibok",
    "kind": "lga"
  },
  {
    "id": "ng-borno-damboa",
    "stateId": "ng-borno",
    "name": "Damboa",
    "kind": "lga"
  },
  {
    "id": "ng-borno-dikwa",
    "stateId": "ng-borno",
    "name": "Dikwa",
    "kind": "lga"
  },
  {
    "id": "ng-borno-gubio",
    "stateId": "ng-borno",
    "name": "Gubio",
    "kind": "lga"
  },
  {
    "id": "ng-borno-guzamala",
    "stateId": "ng-borno",
    "name": "Guzamala",
    "kind": "lga"
  },
  {
    "id": "ng-borno-gwoza",
    "stateId": "ng-borno",
    "name": "Gwoza",
    "kind": "lga"
  },
  {
    "id": "ng-borno-hawul",
    "stateId": "ng-borno",
    "name": "Hawul",
    "kind": "lga"
  },
  {
    "id": "ng-borno-jere",
    "stateId": "ng-borno",
    "name": "Jere",
    "kind": "lga"
  },
  {
    "id": "ng-borno-kaga",
    "stateId": "ng-borno",
    "name": "Kaga",
    "kind": "lga"
  },
  {
    "id": "ng-borno-kala-balge",
    "stateId": "ng-borno",
    "name": "Kala/Balge",
    "kind": "lga"
  },
  {
    "id": "ng-borno-konduga",
    "stateId": "ng-borno",
    "name": "Konduga",
    "kind": "lga"
  },
  {
    "id": "ng-borno-kukawa",
    "stateId": "ng-borno",
    "name": "Kukawa",
    "kind": "lga"
  },
  {
    "id": "ng-borno-kwaya-kusar",
    "stateId": "ng-borno",
    "name": "Kwaya Kusar",
    "kind": "lga"
  },
  {
    "id": "ng-borno-mafa",
    "stateId": "ng-borno",
    "name": "Mafa",
    "kind": "lga"
  },
  {
    "id": "ng-borno-magumeri",
    "stateId": "ng-borno",
    "name": "Magumeri",
    "kind": "lga"
  },
  {
    "id": "ng-borno-maiduguri",
    "stateId": "ng-borno",
    "name": "Maiduguri",
    "kind": "lga"
  },
  {
    "id": "ng-borno-marte",
    "stateId": "ng-borno",
    "name": "Marte",
    "kind": "lga"
  },
  {
    "id": "ng-borno-mobbar",
    "stateId": "ng-borno",
    "name": "Mobbar",
    "kind": "lga"
  },
  {
    "id": "ng-borno-monguno",
    "stateId": "ng-borno",
    "name": "Monguno",
    "kind": "lga"
  },
  {
    "id": "ng-borno-ngala",
    "stateId": "ng-borno",
    "name": "Ngala",
    "kind": "lga"
  },
  {
    "id": "ng-borno-nganzai",
    "stateId": "ng-borno",
    "name": "Nganzai",
    "kind": "lga"
  },
  {
    "id": "ng-borno-shani",
    "stateId": "ng-borno",
    "name": "Shani",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-abi",
    "stateId": "ng-cross-river",
    "name": "Abi",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-akamkpa",
    "stateId": "ng-cross-river",
    "name": "Akamkpa",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-akpabuyo",
    "stateId": "ng-cross-river",
    "name": "Akpabuyo",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-bakassi",
    "stateId": "ng-cross-river",
    "name": "Bakassi",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-bekwarra",
    "stateId": "ng-cross-river",
    "name": "Bekwarra",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-biase",
    "stateId": "ng-cross-river",
    "name": "Biase",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-boki",
    "stateId": "ng-cross-river",
    "name": "Boki",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-calabar-municipal",
    "stateId": "ng-cross-river",
    "name": "Calabar Municipal",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-calabar-south",
    "stateId": "ng-cross-river",
    "name": "Calabar South",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-etung",
    "stateId": "ng-cross-river",
    "name": "Etung",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-ikom",
    "stateId": "ng-cross-river",
    "name": "Ikom",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-obanliku",
    "stateId": "ng-cross-river",
    "name": "Obanliku",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-obubra",
    "stateId": "ng-cross-river",
    "name": "Obubra",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-obudu",
    "stateId": "ng-cross-river",
    "name": "Obudu",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-odukpani",
    "stateId": "ng-cross-river",
    "name": "Odukpani",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-ogoja",
    "stateId": "ng-cross-river",
    "name": "Ogoja",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-yakurr",
    "stateId": "ng-cross-river",
    "name": "Yakurr",
    "kind": "lga"
  },
  {
    "id": "ng-cross-river-yala",
    "stateId": "ng-cross-river",
    "name": "Yala",
    "kind": "lga"
  },
  {
    "id": "ng-delta-aniocha-north",
    "stateId": "ng-delta",
    "name": "Aniocha North",
    "kind": "lga"
  },
  {
    "id": "ng-delta-aniocha-south",
    "stateId": "ng-delta",
    "name": "Aniocha South",
    "kind": "lga"
  },
  {
    "id": "ng-delta-bomadi",
    "stateId": "ng-delta",
    "name": "Bomadi",
    "kind": "lga"
  },
  {
    "id": "ng-delta-burutu",
    "stateId": "ng-delta",
    "name": "Burutu",
    "kind": "lga"
  },
  {
    "id": "ng-delta-ethiope-east",
    "stateId": "ng-delta",
    "name": "Ethiope East",
    "kind": "lga"
  },
  {
    "id": "ng-delta-ethiope-west",
    "stateId": "ng-delta",
    "name": "Ethiope West",
    "kind": "lga"
  },
  {
    "id": "ng-delta-ika-north-east",
    "stateId": "ng-delta",
    "name": "Ika North East",
    "kind": "lga"
  },
  {
    "id": "ng-delta-ika-south",
    "stateId": "ng-delta",
    "name": "Ika South",
    "kind": "lga"
  },
  {
    "id": "ng-delta-isoko-north",
    "stateId": "ng-delta",
    "name": "Isoko North",
    "kind": "lga"
  },
  {
    "id": "ng-delta-isoko-south",
    "stateId": "ng-delta",
    "name": "Isoko South",
    "kind": "lga"
  },
  {
    "id": "ng-delta-ndokwa-east",
    "stateId": "ng-delta",
    "name": "Ndokwa East",
    "kind": "lga"
  },
  {
    "id": "ng-delta-ndokwa-west",
    "stateId": "ng-delta",
    "name": "Ndokwa West",
    "kind": "lga"
  },
  {
    "id": "ng-delta-okpe",
    "stateId": "ng-delta",
    "name": "Okpe",
    "kind": "lga"
  },
  {
    "id": "ng-delta-oshimili-north",
    "stateId": "ng-delta",
    "name": "Oshimili North",
    "kind": "lga"
  },
  {
    "id": "ng-delta-oshimili-south",
    "stateId": "ng-delta",
    "name": "Oshimili South",
    "kind": "lga"
  },
  {
    "id": "ng-delta-patani",
    "stateId": "ng-delta",
    "name": "Patani",
    "kind": "lga"
  },
  {
    "id": "ng-delta-sapele",
    "stateId": "ng-delta",
    "name": "Sapele",
    "kind": "lga"
  },
  {
    "id": "ng-delta-udu",
    "stateId": "ng-delta",
    "name": "Udu",
    "kind": "lga"
  },
  {
    "id": "ng-delta-ughelli-north",
    "stateId": "ng-delta",
    "name": "Ughelli North",
    "kind": "lga"
  },
  {
    "id": "ng-delta-ughelli-south",
    "stateId": "ng-delta",
    "name": "Ughelli South",
    "kind": "lga"
  },
  {
    "id": "ng-delta-ukwuani",
    "stateId": "ng-delta",
    "name": "Ukwuani",
    "kind": "lga"
  },
  {
    "id": "ng-delta-uvwie",
    "stateId": "ng-delta",
    "name": "Uvwie",
    "kind": "lga"
  },
  {
    "id": "ng-delta-warri-north",
    "stateId": "ng-delta",
    "name": "Warri North",
    "kind": "lga"
  },
  {
    "id": "ng-delta-warri-south",
    "stateId": "ng-delta",
    "name": "Warri South",
    "kind": "lga"
  },
  {
    "id": "ng-delta-warri-south-west",
    "stateId": "ng-delta",
    "name": "Warri South West",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-abakaliki",
    "stateId": "ng-ebonyi",
    "name": "Abakaliki",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-afikpo-north",
    "stateId": "ng-ebonyi",
    "name": "Afikpo North",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-afikpo-south",
    "stateId": "ng-ebonyi",
    "name": "Afikpo South",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-ebonyi",
    "stateId": "ng-ebonyi",
    "name": "Ebonyi",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-ezza-north",
    "stateId": "ng-ebonyi",
    "name": "Ezza North",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-ezza-south",
    "stateId": "ng-ebonyi",
    "name": "Ezza South",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-ikwo",
    "stateId": "ng-ebonyi",
    "name": "Ikwo",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-ishielu",
    "stateId": "ng-ebonyi",
    "name": "Ishielu",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-ivo",
    "stateId": "ng-ebonyi",
    "name": "Ivo",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-izzi",
    "stateId": "ng-ebonyi",
    "name": "Izzi",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-ohaozara",
    "stateId": "ng-ebonyi",
    "name": "Ohaozara",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-ohaukwu",
    "stateId": "ng-ebonyi",
    "name": "Ohaukwu",
    "kind": "lga"
  },
  {
    "id": "ng-ebonyi-onicha",
    "stateId": "ng-ebonyi",
    "name": "Onicha",
    "kind": "lga"
  },
  {
    "id": "ng-edo-akoko-edo",
    "stateId": "ng-edo",
    "name": "Akoko Edo",
    "kind": "lga"
  },
  {
    "id": "ng-edo-egor",
    "stateId": "ng-edo",
    "name": "Egor",
    "kind": "lga"
  },
  {
    "id": "ng-edo-esan-central",
    "stateId": "ng-edo",
    "name": "Esan Central",
    "kind": "lga"
  },
  {
    "id": "ng-edo-esan-north-east",
    "stateId": "ng-edo",
    "name": "Esan North East",
    "kind": "lga"
  },
  {
    "id": "ng-edo-esan-south-east",
    "stateId": "ng-edo",
    "name": "Esan South East",
    "kind": "lga"
  },
  {
    "id": "ng-edo-esan-west",
    "stateId": "ng-edo",
    "name": "Esan West",
    "kind": "lga"
  },
  {
    "id": "ng-edo-etsako-central",
    "stateId": "ng-edo",
    "name": "Etsako Central",
    "kind": "lga"
  },
  {
    "id": "ng-edo-etsako-east",
    "stateId": "ng-edo",
    "name": "Etsako East",
    "kind": "lga"
  },
  {
    "id": "ng-edo-etsako-west",
    "stateId": "ng-edo",
    "name": "Etsako West",
    "kind": "lga"
  },
  {
    "id": "ng-edo-igueben",
    "stateId": "ng-edo",
    "name": "Igueben",
    "kind": "lga"
  },
  {
    "id": "ng-edo-ikpoba-okha",
    "stateId": "ng-edo",
    "name": "Ikpoba Okha",
    "kind": "lga"
  },
  {
    "id": "ng-edo-oredo",
    "stateId": "ng-edo",
    "name": "Oredo",
    "kind": "lga"
  },
  {
    "id": "ng-edo-orhionmwon",
    "stateId": "ng-edo",
    "name": "Orhionmwon",
    "kind": "lga"
  },
  {
    "id": "ng-edo-ovia-north-east",
    "stateId": "ng-edo",
    "name": "Ovia North East",
    "kind": "lga"
  },
  {
    "id": "ng-edo-ovia-south-west",
    "stateId": "ng-edo",
    "name": "Ovia South West",
    "kind": "lga"
  },
  {
    "id": "ng-edo-owan-east",
    "stateId": "ng-edo",
    "name": "Owan East",
    "kind": "lga"
  },
  {
    "id": "ng-edo-owan-west",
    "stateId": "ng-edo",
    "name": "Owan West",
    "kind": "lga"
  },
  {
    "id": "ng-edo-uhunmwonde",
    "stateId": "ng-edo",
    "name": "Uhunmwonde",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ado-ekiti",
    "stateId": "ng-ekiti",
    "name": "Ado-Ekiti",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-efon",
    "stateId": "ng-ekiti",
    "name": "Efon",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ekiti-east",
    "stateId": "ng-ekiti",
    "name": "Ekiti East",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ekiti-south-west",
    "stateId": "ng-ekiti",
    "name": "Ekiti South West",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ekiti-west",
    "stateId": "ng-ekiti",
    "name": "Ekiti West",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-emure",
    "stateId": "ng-ekiti",
    "name": "Emure",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-gbonyin",
    "stateId": "ng-ekiti",
    "name": "Gbonyin",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ido-osi",
    "stateId": "ng-ekiti",
    "name": "Ido-Osi",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ijero",
    "stateId": "ng-ekiti",
    "name": "Ijero",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ikere",
    "stateId": "ng-ekiti",
    "name": "Ikere",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ikole",
    "stateId": "ng-ekiti",
    "name": "Ikole",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ilejemeje",
    "stateId": "ng-ekiti",
    "name": "Ilejemeje",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-irepodun-ifelodun",
    "stateId": "ng-ekiti",
    "name": "Irepodun/Ifelodun",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-ise-orun",
    "stateId": "ng-ekiti",
    "name": "Ise/Orun",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-moba",
    "stateId": "ng-ekiti",
    "name": "Moba",
    "kind": "lga"
  },
  {
    "id": "ng-ekiti-oye",
    "stateId": "ng-ekiti",
    "name": "Oye",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-aninri",
    "stateId": "ng-enugu",
    "name": "Aninri",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-awgu",
    "stateId": "ng-enugu",
    "name": "Awgu",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-enugu-east",
    "stateId": "ng-enugu",
    "name": "Enugu East",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-enugu-north",
    "stateId": "ng-enugu",
    "name": "Enugu North",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-enugu-south",
    "stateId": "ng-enugu",
    "name": "Enugu South",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-ezeagu",
    "stateId": "ng-enugu",
    "name": "Ezeagu",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-igbo-etiti",
    "stateId": "ng-enugu",
    "name": "Igbo Etiti",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-igbo-eze-north",
    "stateId": "ng-enugu",
    "name": "Igbo Eze North",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-igbo-eze-south",
    "stateId": "ng-enugu",
    "name": "Igbo Eze South",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-isi-uzo",
    "stateId": "ng-enugu",
    "name": "Isi-Uzo",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-nkanu-east",
    "stateId": "ng-enugu",
    "name": "Nkanu East",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-nkanu-west",
    "stateId": "ng-enugu",
    "name": "Nkanu West",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-nsukka",
    "stateId": "ng-enugu",
    "name": "Nsukka",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-oji-river",
    "stateId": "ng-enugu",
    "name": "Oji-River",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-udenu",
    "stateId": "ng-enugu",
    "name": "Udenu",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-udi",
    "stateId": "ng-enugu",
    "name": "Udi",
    "kind": "lga"
  },
  {
    "id": "ng-enugu-uzo-uwani",
    "stateId": "ng-enugu",
    "name": "Uzo-Uwani",
    "kind": "lga"
  },
  {
    "id": "ng-federal-capital-territory-abaji",
    "stateId": "ng-federal-capital-territory",
    "name": "Abaji",
    "kind": "area_council"
  },
  {
    "id": "ng-federal-capital-territory-abuja-municipal-area-council",
    "stateId": "ng-federal-capital-territory",
    "name": "Abuja Municipal Area Council",
    "kind": "area_council"
  },
  {
    "id": "ng-federal-capital-territory-bwari",
    "stateId": "ng-federal-capital-territory",
    "name": "Bwari",
    "kind": "area_council"
  },
  {
    "id": "ng-federal-capital-territory-gwagwalada",
    "stateId": "ng-federal-capital-territory",
    "name": "Gwagwalada",
    "kind": "area_council"
  },
  {
    "id": "ng-federal-capital-territory-kuje",
    "stateId": "ng-federal-capital-territory",
    "name": "Kuje",
    "kind": "area_council"
  },
  {
    "id": "ng-federal-capital-territory-kwali",
    "stateId": "ng-federal-capital-territory",
    "name": "Kwali",
    "kind": "area_council"
  },
  {
    "id": "ng-gombe-akko",
    "stateId": "ng-gombe",
    "name": "Akko",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-balanga",
    "stateId": "ng-gombe",
    "name": "Balanga",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-billiri",
    "stateId": "ng-gombe",
    "name": "Billiri",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-dukku",
    "stateId": "ng-gombe",
    "name": "Dukku",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-funakaye",
    "stateId": "ng-gombe",
    "name": "Funakaye",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-gombe",
    "stateId": "ng-gombe",
    "name": "Gombe",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-kaltungo",
    "stateId": "ng-gombe",
    "name": "Kaltungo",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-kwami",
    "stateId": "ng-gombe",
    "name": "Kwami",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-nafada",
    "stateId": "ng-gombe",
    "name": "Nafada",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-shongom",
    "stateId": "ng-gombe",
    "name": "Shongom",
    "kind": "lga"
  },
  {
    "id": "ng-gombe-yamaltu-deba",
    "stateId": "ng-gombe",
    "name": "Yamaltu/Deba",
    "kind": "lga"
  },
  {
    "id": "ng-imo-aboh-mbaise",
    "stateId": "ng-imo",
    "name": "Aboh Mbaise",
    "kind": "lga"
  },
  {
    "id": "ng-imo-ahiazu-mbaise",
    "stateId": "ng-imo",
    "name": "Ahiazu Mbaise",
    "kind": "lga"
  },
  {
    "id": "ng-imo-ehime-mbano",
    "stateId": "ng-imo",
    "name": "Ehime Mbano",
    "kind": "lga"
  },
  {
    "id": "ng-imo-ezinihitte-mbaise",
    "stateId": "ng-imo",
    "name": "Ezinihitte Mbaise",
    "kind": "lga"
  },
  {
    "id": "ng-imo-ideato-north",
    "stateId": "ng-imo",
    "name": "Ideato North",
    "kind": "lga"
  },
  {
    "id": "ng-imo-ideato-south",
    "stateId": "ng-imo",
    "name": "Ideato South",
    "kind": "lga"
  },
  {
    "id": "ng-imo-ihitte-uboma",
    "stateId": "ng-imo",
    "name": "Ihitte/Uboma",
    "kind": "lga"
  },
  {
    "id": "ng-imo-ikeduru",
    "stateId": "ng-imo",
    "name": "Ikeduru",
    "kind": "lga"
  },
  {
    "id": "ng-imo-isiala-mbano",
    "stateId": "ng-imo",
    "name": "Isiala Mbano",
    "kind": "lga"
  },
  {
    "id": "ng-imo-isu",
    "stateId": "ng-imo",
    "name": "Isu",
    "kind": "lga"
  },
  {
    "id": "ng-imo-mbaitoli",
    "stateId": "ng-imo",
    "name": "Mbaitoli",
    "kind": "lga"
  },
  {
    "id": "ng-imo-ngor-okpala",
    "stateId": "ng-imo",
    "name": "Ngor Okpala",
    "kind": "lga"
  },
  {
    "id": "ng-imo-njaba",
    "stateId": "ng-imo",
    "name": "Njaba",
    "kind": "lga"
  },
  {
    "id": "ng-imo-nkwerre",
    "stateId": "ng-imo",
    "name": "Nkwerre",
    "kind": "lga"
  },
  {
    "id": "ng-imo-nwangele",
    "stateId": "ng-imo",
    "name": "Nwangele",
    "kind": "lga"
  },
  {
    "id": "ng-imo-obowo",
    "stateId": "ng-imo",
    "name": "Obowo",
    "kind": "lga"
  },
  {
    "id": "ng-imo-oguta",
    "stateId": "ng-imo",
    "name": "Oguta",
    "kind": "lga"
  },
  {
    "id": "ng-imo-ohaji-egbema",
    "stateId": "ng-imo",
    "name": "Ohaji/Egbema",
    "kind": "lga"
  },
  {
    "id": "ng-imo-okigwe",
    "stateId": "ng-imo",
    "name": "Okigwe",
    "kind": "lga"
  },
  {
    "id": "ng-imo-onuimo",
    "stateId": "ng-imo",
    "name": "Onuimo",
    "kind": "lga"
  },
  {
    "id": "ng-imo-orlu",
    "stateId": "ng-imo",
    "name": "Orlu",
    "kind": "lga"
  },
  {
    "id": "ng-imo-orsu",
    "stateId": "ng-imo",
    "name": "Orsu",
    "kind": "lga"
  },
  {
    "id": "ng-imo-oru-east",
    "stateId": "ng-imo",
    "name": "Oru East",
    "kind": "lga"
  },
  {
    "id": "ng-imo-oru-west",
    "stateId": "ng-imo",
    "name": "Oru West",
    "kind": "lga"
  },
  {
    "id": "ng-imo-owerri-municipal",
    "stateId": "ng-imo",
    "name": "Owerri Municipal",
    "kind": "lga"
  },
  {
    "id": "ng-imo-owerri-north",
    "stateId": "ng-imo",
    "name": "Owerri North",
    "kind": "lga"
  },
  {
    "id": "ng-imo-owerri-west",
    "stateId": "ng-imo",
    "name": "Owerri West",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-auyo",
    "stateId": "ng-jigawa",
    "name": "Auyo",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-babura",
    "stateId": "ng-jigawa",
    "name": "Babura",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-biriniwa",
    "stateId": "ng-jigawa",
    "name": "Biriniwa",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-birnin-kudu",
    "stateId": "ng-jigawa",
    "name": "Birnin Kudu",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-buji",
    "stateId": "ng-jigawa",
    "name": "Buji",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-dutse",
    "stateId": "ng-jigawa",
    "name": "Dutse",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-gagarawa",
    "stateId": "ng-jigawa",
    "name": "Gagarawa",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-garki",
    "stateId": "ng-jigawa",
    "name": "Garki",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-gumel",
    "stateId": "ng-jigawa",
    "name": "Gumel",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-guri",
    "stateId": "ng-jigawa",
    "name": "Guri",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-gwaram",
    "stateId": "ng-jigawa",
    "name": "Gwaram",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-gwiwa",
    "stateId": "ng-jigawa",
    "name": "Gwiwa",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-hadejia",
    "stateId": "ng-jigawa",
    "name": "Hadejia",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-jahun",
    "stateId": "ng-jigawa",
    "name": "Jahun",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-kafin-hausa",
    "stateId": "ng-jigawa",
    "name": "Kafin Hausa",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-kaugama",
    "stateId": "ng-jigawa",
    "name": "Kaugama",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-kazaure",
    "stateId": "ng-jigawa",
    "name": "Kazaure",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-kiri-kasama",
    "stateId": "ng-jigawa",
    "name": "Kiri Kasama",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-kiyawa",
    "stateId": "ng-jigawa",
    "name": "Kiyawa",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-maigatari",
    "stateId": "ng-jigawa",
    "name": "Maigatari",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-malam-madori",
    "stateId": "ng-jigawa",
    "name": "Malam Madori",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-miga",
    "stateId": "ng-jigawa",
    "name": "Miga",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-ringim",
    "stateId": "ng-jigawa",
    "name": "Ringim",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-roni",
    "stateId": "ng-jigawa",
    "name": "Roni",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-sule-tankarkar",
    "stateId": "ng-jigawa",
    "name": "Sule Tankarkar",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-taura",
    "stateId": "ng-jigawa",
    "name": "Taura",
    "kind": "lga"
  },
  {
    "id": "ng-jigawa-yankwashi",
    "stateId": "ng-jigawa",
    "name": "Yankwashi",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-birnin-gwari",
    "stateId": "ng-kaduna",
    "name": "Birnin Gwari",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-chikun",
    "stateId": "ng-kaduna",
    "name": "Chikun",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-giwa",
    "stateId": "ng-kaduna",
    "name": "Giwa",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-igabi",
    "stateId": "ng-kaduna",
    "name": "Igabi",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-ikara",
    "stateId": "ng-kaduna",
    "name": "Ikara",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-jaba",
    "stateId": "ng-kaduna",
    "name": "Jaba",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-jema-a",
    "stateId": "ng-kaduna",
    "name": "Jema'a",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-kachia",
    "stateId": "ng-kaduna",
    "name": "Kachia",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-kaduna-north",
    "stateId": "ng-kaduna",
    "name": "Kaduna North",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-kaduna-south",
    "stateId": "ng-kaduna",
    "name": "Kaduna South",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-kagarko",
    "stateId": "ng-kaduna",
    "name": "Kagarko",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-kajuru",
    "stateId": "ng-kaduna",
    "name": "Kajuru",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-kaura",
    "stateId": "ng-kaduna",
    "name": "Kaura",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-kauru",
    "stateId": "ng-kaduna",
    "name": "Kauru",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-kubau",
    "stateId": "ng-kaduna",
    "name": "Kubau",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-kudan",
    "stateId": "ng-kaduna",
    "name": "Kudan",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-lere",
    "stateId": "ng-kaduna",
    "name": "Lere",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-makarfi",
    "stateId": "ng-kaduna",
    "name": "Makarfi",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-sabon-gari",
    "stateId": "ng-kaduna",
    "name": "Sabon Gari",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-sanga",
    "stateId": "ng-kaduna",
    "name": "Sanga",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-soba",
    "stateId": "ng-kaduna",
    "name": "Soba",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-zangon-kataf",
    "stateId": "ng-kaduna",
    "name": "Zangon Kataf",
    "kind": "lga"
  },
  {
    "id": "ng-kaduna-zaria",
    "stateId": "ng-kaduna",
    "name": "Zaria",
    "kind": "lga"
  },
  {
    "id": "ng-kano-ajingi",
    "stateId": "ng-kano",
    "name": "Ajingi",
    "kind": "lga"
  },
  {
    "id": "ng-kano-albasu",
    "stateId": "ng-kano",
    "name": "Albasu",
    "kind": "lga"
  },
  {
    "id": "ng-kano-bagwai",
    "stateId": "ng-kano",
    "name": "Bagwai",
    "kind": "lga"
  },
  {
    "id": "ng-kano-bebeji",
    "stateId": "ng-kano",
    "name": "Bebeji",
    "kind": "lga"
  },
  {
    "id": "ng-kano-bichi",
    "stateId": "ng-kano",
    "name": "Bichi",
    "kind": "lga"
  },
  {
    "id": "ng-kano-bunkure",
    "stateId": "ng-kano",
    "name": "Bunkure",
    "kind": "lga"
  },
  {
    "id": "ng-kano-dala",
    "stateId": "ng-kano",
    "name": "Dala",
    "kind": "lga"
  },
  {
    "id": "ng-kano-dambatta",
    "stateId": "ng-kano",
    "name": "Dambatta",
    "kind": "lga"
  },
  {
    "id": "ng-kano-dawakin-kudu",
    "stateId": "ng-kano",
    "name": "Dawakin Kudu",
    "kind": "lga"
  },
  {
    "id": "ng-kano-dawakin-tofa",
    "stateId": "ng-kano",
    "name": "Dawakin Tofa",
    "kind": "lga"
  },
  {
    "id": "ng-kano-doguwa",
    "stateId": "ng-kano",
    "name": "Doguwa",
    "kind": "lga"
  },
  {
    "id": "ng-kano-fagge",
    "stateId": "ng-kano",
    "name": "Fagge",
    "kind": "lga"
  },
  {
    "id": "ng-kano-gabasawa",
    "stateId": "ng-kano",
    "name": "Gabasawa",
    "kind": "lga"
  },
  {
    "id": "ng-kano-garko",
    "stateId": "ng-kano",
    "name": "Garko",
    "kind": "lga"
  },
  {
    "id": "ng-kano-garun-malam",
    "stateId": "ng-kano",
    "name": "Garun Malam",
    "kind": "lga"
  },
  {
    "id": "ng-kano-gaya",
    "stateId": "ng-kano",
    "name": "Gaya",
    "kind": "lga"
  },
  {
    "id": "ng-kano-gezawa",
    "stateId": "ng-kano",
    "name": "Gezawa",
    "kind": "lga"
  },
  {
    "id": "ng-kano-gwale",
    "stateId": "ng-kano",
    "name": "Gwale",
    "kind": "lga"
  },
  {
    "id": "ng-kano-gwarzo",
    "stateId": "ng-kano",
    "name": "Gwarzo",
    "kind": "lga"
  },
  {
    "id": "ng-kano-kabo",
    "stateId": "ng-kano",
    "name": "Kabo",
    "kind": "lga"
  },
  {
    "id": "ng-kano-kano-municipal",
    "stateId": "ng-kano",
    "name": "Kano Municipal",
    "kind": "lga"
  },
  {
    "id": "ng-kano-karaye",
    "stateId": "ng-kano",
    "name": "Karaye",
    "kind": "lga"
  },
  {
    "id": "ng-kano-kibiya",
    "stateId": "ng-kano",
    "name": "Kibiya",
    "kind": "lga"
  },
  {
    "id": "ng-kano-kiru",
    "stateId": "ng-kano",
    "name": "Kiru",
    "kind": "lga"
  },
  {
    "id": "ng-kano-kumbotso",
    "stateId": "ng-kano",
    "name": "kumbotso",
    "kind": "lga"
  },
  {
    "id": "ng-kano-kunchi",
    "stateId": "ng-kano",
    "name": "Kunchi",
    "kind": "lga"
  },
  {
    "id": "ng-kano-kura",
    "stateId": "ng-kano",
    "name": "Kura",
    "kind": "lga"
  },
  {
    "id": "ng-kano-madobi",
    "stateId": "ng-kano",
    "name": "Madobi",
    "kind": "lga"
  },
  {
    "id": "ng-kano-makoda",
    "stateId": "ng-kano",
    "name": "Makoda",
    "kind": "lga"
  },
  {
    "id": "ng-kano-minjibir",
    "stateId": "ng-kano",
    "name": "Minjibir",
    "kind": "lga"
  },
  {
    "id": "ng-kano-nasarawa",
    "stateId": "ng-kano",
    "name": "Nasarawa",
    "kind": "lga"
  },
  {
    "id": "ng-kano-rano",
    "stateId": "ng-kano",
    "name": "Rano",
    "kind": "lga"
  },
  {
    "id": "ng-kano-rimin-gado",
    "stateId": "ng-kano",
    "name": "Rimin Gado",
    "kind": "lga"
  },
  {
    "id": "ng-kano-rogo",
    "stateId": "ng-kano",
    "name": "Rogo",
    "kind": "lga"
  },
  {
    "id": "ng-kano-shanono",
    "stateId": "ng-kano",
    "name": "Shanono",
    "kind": "lga"
  },
  {
    "id": "ng-kano-sumaila",
    "stateId": "ng-kano",
    "name": "Sumaila",
    "kind": "lga"
  },
  {
    "id": "ng-kano-takai",
    "stateId": "ng-kano",
    "name": "Takai",
    "kind": "lga"
  },
  {
    "id": "ng-kano-tarauni",
    "stateId": "ng-kano",
    "name": "Tarauni",
    "kind": "lga"
  },
  {
    "id": "ng-kano-tofa",
    "stateId": "ng-kano",
    "name": "Tofa",
    "kind": "lga"
  },
  {
    "id": "ng-kano-tsanyawa",
    "stateId": "ng-kano",
    "name": "Tsanyawa",
    "kind": "lga"
  },
  {
    "id": "ng-kano-tudun-wada",
    "stateId": "ng-kano",
    "name": "Tudun Wada",
    "kind": "lga"
  },
  {
    "id": "ng-kano-ungogo",
    "stateId": "ng-kano",
    "name": "Ungogo",
    "kind": "lga"
  },
  {
    "id": "ng-kano-warawa",
    "stateId": "ng-kano",
    "name": "Warawa",
    "kind": "lga"
  },
  {
    "id": "ng-kano-wudil",
    "stateId": "ng-kano",
    "name": "Wudil",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-bakori",
    "stateId": "ng-katsina",
    "name": "Bakori",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-batagarawa",
    "stateId": "ng-katsina",
    "name": "Batagarawa",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-batsari",
    "stateId": "ng-katsina",
    "name": "Batsari",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-baure",
    "stateId": "ng-katsina",
    "name": "Baure",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-bindawa",
    "stateId": "ng-katsina",
    "name": "Bindawa",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-charanchi",
    "stateId": "ng-katsina",
    "name": "Charanchi",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-dan-musa",
    "stateId": "ng-katsina",
    "name": "Dan Musa",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-dandume",
    "stateId": "ng-katsina",
    "name": "DanDume",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-danja",
    "stateId": "ng-katsina",
    "name": "Danja",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-daura",
    "stateId": "ng-katsina",
    "name": "Daura",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-dutsi",
    "stateId": "ng-katsina",
    "name": "Dutsi",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-dutsin-ma",
    "stateId": "ng-katsina",
    "name": "Dutsin-Ma",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-faskari",
    "stateId": "ng-katsina",
    "name": "Faskari",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-funtua",
    "stateId": "ng-katsina",
    "name": "Funtua",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-ingawa",
    "stateId": "ng-katsina",
    "name": "Ingawa",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-jibia",
    "stateId": "ng-katsina",
    "name": "Jibia",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-kafur",
    "stateId": "ng-katsina",
    "name": "Kafur",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-kaita",
    "stateId": "ng-katsina",
    "name": "Kaita",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-kankara",
    "stateId": "ng-katsina",
    "name": "Kankara",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-kankia",
    "stateId": "ng-katsina",
    "name": "Kankia",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-katsina",
    "stateId": "ng-katsina",
    "name": "Katsina",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-kurfi",
    "stateId": "ng-katsina",
    "name": "Kurfi",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-kusada",
    "stateId": "ng-katsina",
    "name": "Kusada",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-mai-adua",
    "stateId": "ng-katsina",
    "name": "Mai'Adua",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-malumfashi",
    "stateId": "ng-katsina",
    "name": "Malumfashi",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-mani",
    "stateId": "ng-katsina",
    "name": "Mani",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-mashi",
    "stateId": "ng-katsina",
    "name": "Mashi",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-matazu",
    "stateId": "ng-katsina",
    "name": "Matazu",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-musawa",
    "stateId": "ng-katsina",
    "name": "Musawa",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-rimi",
    "stateId": "ng-katsina",
    "name": "Rimi",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-sabuwa",
    "stateId": "ng-katsina",
    "name": "Sabuwa",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-safana",
    "stateId": "ng-katsina",
    "name": "Safana",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-sandamu",
    "stateId": "ng-katsina",
    "name": "Sandamu",
    "kind": "lga"
  },
  {
    "id": "ng-katsina-zango",
    "stateId": "ng-katsina",
    "name": "Zango",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-aliero",
    "stateId": "ng-kebbi",
    "name": "Aliero",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-arewa-dandi",
    "stateId": "ng-kebbi",
    "name": "Arewa Dandi",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-argungu",
    "stateId": "ng-kebbi",
    "name": "Argungu",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-augie",
    "stateId": "ng-kebbi",
    "name": "Augie",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-bagudo",
    "stateId": "ng-kebbi",
    "name": "Bagudo",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-birnin-kebbi",
    "stateId": "ng-kebbi",
    "name": "Birnin Kebbi",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-bunza",
    "stateId": "ng-kebbi",
    "name": "Bunza",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-dandi",
    "stateId": "ng-kebbi",
    "name": "Dandi",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-danko-wasagu",
    "stateId": "ng-kebbi",
    "name": "Danko-Wasagu",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-fakai",
    "stateId": "ng-kebbi",
    "name": "Fakai",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-gwandu",
    "stateId": "ng-kebbi",
    "name": "Gwandu",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-jega",
    "stateId": "ng-kebbi",
    "name": "Jega",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-kalgo",
    "stateId": "ng-kebbi",
    "name": "Kalgo",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-koko-besse",
    "stateId": "ng-kebbi",
    "name": "Koko/Besse",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-maiyama",
    "stateId": "ng-kebbi",
    "name": "Maiyama",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-ngaski",
    "stateId": "ng-kebbi",
    "name": "Ngaski",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-sakaba",
    "stateId": "ng-kebbi",
    "name": "Sakaba",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-shanga",
    "stateId": "ng-kebbi",
    "name": "Shanga",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-suru",
    "stateId": "ng-kebbi",
    "name": "Suru",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-yauri",
    "stateId": "ng-kebbi",
    "name": "Yauri",
    "kind": "lga"
  },
  {
    "id": "ng-kebbi-zuru",
    "stateId": "ng-kebbi",
    "name": "Zuru",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-adavi",
    "stateId": "ng-kogi",
    "name": "Adavi",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-ajaokuta",
    "stateId": "ng-kogi",
    "name": "Ajaokuta",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-ankpa",
    "stateId": "ng-kogi",
    "name": "Ankpa",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-bassa",
    "stateId": "ng-kogi",
    "name": "Bassa",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-dekina",
    "stateId": "ng-kogi",
    "name": "Dekina",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-ibaji",
    "stateId": "ng-kogi",
    "name": "Ibaji",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-idah",
    "stateId": "ng-kogi",
    "name": "Idah",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-igalamela-odolu",
    "stateId": "ng-kogi",
    "name": "Igalamela Odolu",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-ijumu",
    "stateId": "ng-kogi",
    "name": "Ijumu",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-kabba-bunu",
    "stateId": "ng-kogi",
    "name": "Kabba/Bunu",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-kogi",
    "stateId": "ng-kogi",
    "name": "Kogi",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-lokoja",
    "stateId": "ng-kogi",
    "name": "Lokoja",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-mopa-muro",
    "stateId": "ng-kogi",
    "name": "Mopa-Muro",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-ofu",
    "stateId": "ng-kogi",
    "name": "Ofu",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-ogori-magongo",
    "stateId": "ng-kogi",
    "name": "Ogori/Magongo",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-okehi",
    "stateId": "ng-kogi",
    "name": "Okehi",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-okene",
    "stateId": "ng-kogi",
    "name": "Okene",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-olamaboro",
    "stateId": "ng-kogi",
    "name": "Olamaboro",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-omala",
    "stateId": "ng-kogi",
    "name": "Omala",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-yagba-east",
    "stateId": "ng-kogi",
    "name": "Yagba East",
    "kind": "lga"
  },
  {
    "id": "ng-kogi-yagba-west",
    "stateId": "ng-kogi",
    "name": "Yagba West",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-asa",
    "stateId": "ng-kwara",
    "name": "Asa",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-baruten",
    "stateId": "ng-kwara",
    "name": "Baruten",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-edu",
    "stateId": "ng-kwara",
    "name": "Edu",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-ekiti",
    "stateId": "ng-kwara",
    "name": "Ekiti",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-ifelodun",
    "stateId": "ng-kwara",
    "name": "Ifelodun",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-ilorin-east",
    "stateId": "ng-kwara",
    "name": "Ilorin East",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-ilorin-south",
    "stateId": "ng-kwara",
    "name": "Ilorin South",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-ilorin-west",
    "stateId": "ng-kwara",
    "name": "Ilorin West",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-irepodun",
    "stateId": "ng-kwara",
    "name": "Irepodun",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-isin",
    "stateId": "ng-kwara",
    "name": "Isin",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-kaiama",
    "stateId": "ng-kwara",
    "name": "Kaiama",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-moro",
    "stateId": "ng-kwara",
    "name": "Moro",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-offa",
    "stateId": "ng-kwara",
    "name": "Offa",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-oke-ero",
    "stateId": "ng-kwara",
    "name": "Oke-Ero",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-oyun",
    "stateId": "ng-kwara",
    "name": "Oyun",
    "kind": "lga"
  },
  {
    "id": "ng-kwara-pategi",
    "stateId": "ng-kwara",
    "name": "Pategi",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-agege",
    "stateId": "ng-lagos",
    "name": "Agege",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-ajeromi-ifelodun",
    "stateId": "ng-lagos",
    "name": "Ajeromi-Ifelodun",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-alimosho",
    "stateId": "ng-lagos",
    "name": "Alimosho",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-amuwo-odofin",
    "stateId": "ng-lagos",
    "name": "Amuwo-Odofin",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-apapa",
    "stateId": "ng-lagos",
    "name": "Apapa",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-badagry",
    "stateId": "ng-lagos",
    "name": "Badagry",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-epe",
    "stateId": "ng-lagos",
    "name": "Epe",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-eti-osa",
    "stateId": "ng-lagos",
    "name": "Eti-Osa",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-ibeju-lekki",
    "stateId": "ng-lagos",
    "name": "Ibeju-Lekki",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-ifako-ijaiye",
    "stateId": "ng-lagos",
    "name": "Ifako-Ijaiye",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-ikeja",
    "stateId": "ng-lagos",
    "name": "Ikeja",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-ikorodu",
    "stateId": "ng-lagos",
    "name": "Ikorodu",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-kosofe",
    "stateId": "ng-lagos",
    "name": "Kosofe",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-lagos-island",
    "stateId": "ng-lagos",
    "name": "Lagos Island",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-lagos-mainland",
    "stateId": "ng-lagos",
    "name": "Lagos Mainland",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-mushin",
    "stateId": "ng-lagos",
    "name": "Mushin",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-ojo",
    "stateId": "ng-lagos",
    "name": "Ojo",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-oshodi-isolo",
    "stateId": "ng-lagos",
    "name": "Oshodi-Isolo",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-somolu",
    "stateId": "ng-lagos",
    "name": "Somolu",
    "kind": "lga"
  },
  {
    "id": "ng-lagos-surulere",
    "stateId": "ng-lagos",
    "name": "Surulere",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-akwanga",
    "stateId": "ng-nasarawa",
    "name": "Akwanga",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-awe",
    "stateId": "ng-nasarawa",
    "name": "Awe",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-doma",
    "stateId": "ng-nasarawa",
    "name": "Doma",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-karu",
    "stateId": "ng-nasarawa",
    "name": "Karu",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-keana",
    "stateId": "ng-nasarawa",
    "name": "Keana",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-keffi",
    "stateId": "ng-nasarawa",
    "name": "Keffi",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-kokona",
    "stateId": "ng-nasarawa",
    "name": "Kokona",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-lafia",
    "stateId": "ng-nasarawa",
    "name": "Lafia",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-nasarawa",
    "stateId": "ng-nasarawa",
    "name": "Nasarawa",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-nasarawa-egon",
    "stateId": "ng-nasarawa",
    "name": "Nasarawa Egon",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-obi",
    "stateId": "ng-nasarawa",
    "name": "Obi",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-toto",
    "stateId": "ng-nasarawa",
    "name": "Toto",
    "kind": "lga"
  },
  {
    "id": "ng-nasarawa-wamba",
    "stateId": "ng-nasarawa",
    "name": "Wamba",
    "kind": "lga"
  },
  {
    "id": "ng-niger-agaie",
    "stateId": "ng-niger",
    "name": "Agaie",
    "kind": "lga"
  },
  {
    "id": "ng-niger-agwara",
    "stateId": "ng-niger",
    "name": "Agwara",
    "kind": "lga"
  },
  {
    "id": "ng-niger-bida",
    "stateId": "ng-niger",
    "name": "Bida",
    "kind": "lga"
  },
  {
    "id": "ng-niger-borgu",
    "stateId": "ng-niger",
    "name": "Borgu",
    "kind": "lga"
  },
  {
    "id": "ng-niger-bosso",
    "stateId": "ng-niger",
    "name": "Bosso",
    "kind": "lga"
  },
  {
    "id": "ng-niger-chanchaga",
    "stateId": "ng-niger",
    "name": "Chanchaga",
    "kind": "lga"
  },
  {
    "id": "ng-niger-edati",
    "stateId": "ng-niger",
    "name": "Edati",
    "kind": "lga"
  },
  {
    "id": "ng-niger-gbako",
    "stateId": "ng-niger",
    "name": "Gbako",
    "kind": "lga"
  },
  {
    "id": "ng-niger-gurara",
    "stateId": "ng-niger",
    "name": "Gurara",
    "kind": "lga"
  },
  {
    "id": "ng-niger-katcha",
    "stateId": "ng-niger",
    "name": "Katcha",
    "kind": "lga"
  },
  {
    "id": "ng-niger-kontagora",
    "stateId": "ng-niger",
    "name": "Kontagora",
    "kind": "lga"
  },
  {
    "id": "ng-niger-lapai",
    "stateId": "ng-niger",
    "name": "Lapai",
    "kind": "lga"
  },
  {
    "id": "ng-niger-lavun",
    "stateId": "ng-niger",
    "name": "Lavun",
    "kind": "lga"
  },
  {
    "id": "ng-niger-magama",
    "stateId": "ng-niger",
    "name": "Magama",
    "kind": "lga"
  },
  {
    "id": "ng-niger-mariga",
    "stateId": "ng-niger",
    "name": "Mariga",
    "kind": "lga"
  },
  {
    "id": "ng-niger-mashegu",
    "stateId": "ng-niger",
    "name": "Mashegu",
    "kind": "lga"
  },
  {
    "id": "ng-niger-mokwa",
    "stateId": "ng-niger",
    "name": "Mokwa",
    "kind": "lga"
  },
  {
    "id": "ng-niger-munya",
    "stateId": "ng-niger",
    "name": "Munya",
    "kind": "lga"
  },
  {
    "id": "ng-niger-paikoro",
    "stateId": "ng-niger",
    "name": "Paikoro",
    "kind": "lga"
  },
  {
    "id": "ng-niger-rafi",
    "stateId": "ng-niger",
    "name": "Rafi",
    "kind": "lga"
  },
  {
    "id": "ng-niger-rijau",
    "stateId": "ng-niger",
    "name": "Rijau",
    "kind": "lga"
  },
  {
    "id": "ng-niger-shiroro",
    "stateId": "ng-niger",
    "name": "Shiroro",
    "kind": "lga"
  },
  {
    "id": "ng-niger-suleja",
    "stateId": "ng-niger",
    "name": "Suleja",
    "kind": "lga"
  },
  {
    "id": "ng-niger-tafa",
    "stateId": "ng-niger",
    "name": "Tafa",
    "kind": "lga"
  },
  {
    "id": "ng-niger-wushishi",
    "stateId": "ng-niger",
    "name": "Wushishi",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-abeokuta-north",
    "stateId": "ng-ogun",
    "name": "Abeokuta North",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-abeokuta-south",
    "stateId": "ng-ogun",
    "name": "Abeokuta South",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ado-odo-ota",
    "stateId": "ng-ogun",
    "name": "Ado-Odo/Ota",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ewekoro",
    "stateId": "ng-ogun",
    "name": "Ewekoro",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ifo",
    "stateId": "ng-ogun",
    "name": "Ifo",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ijebu-east",
    "stateId": "ng-ogun",
    "name": "Ijebu East",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ijebu-north",
    "stateId": "ng-ogun",
    "name": "Ijebu North",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ijebu-north-east",
    "stateId": "ng-ogun",
    "name": "Ijebu North East",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ijebu-ode",
    "stateId": "ng-ogun",
    "name": "Ijebu Ode",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ikenne",
    "stateId": "ng-ogun",
    "name": "Ikenne",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-imeko-afon",
    "stateId": "ng-ogun",
    "name": "Imeko Afon",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ipokia",
    "stateId": "ng-ogun",
    "name": "Ipokia",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-obafemi-owode",
    "stateId": "ng-ogun",
    "name": "Obafemi Owode",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-odeda",
    "stateId": "ng-ogun",
    "name": "Odeda",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-odogbolu",
    "stateId": "ng-ogun",
    "name": "Odogbolu",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-ogun-waterside",
    "stateId": "ng-ogun",
    "name": "Ogun Waterside",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-remo-north",
    "stateId": "ng-ogun",
    "name": "Remo North",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-shagamu",
    "stateId": "ng-ogun",
    "name": "Shagamu",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-yewa-north",
    "stateId": "ng-ogun",
    "name": "Yewa North",
    "kind": "lga"
  },
  {
    "id": "ng-ogun-yewa-south",
    "stateId": "ng-ogun",
    "name": "Yewa South",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-akoko-north-east",
    "stateId": "ng-ondo",
    "name": "Akoko North East",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-akoko-north-west",
    "stateId": "ng-ondo",
    "name": "Akoko North West",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-akoko-south-east",
    "stateId": "ng-ondo",
    "name": "Akoko South East",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-akoko-south-west",
    "stateId": "ng-ondo",
    "name": "Akoko South West",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-akure-north",
    "stateId": "ng-ondo",
    "name": "Akure North",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-akure-south",
    "stateId": "ng-ondo",
    "name": "Akure South",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-ese-odo",
    "stateId": "ng-ondo",
    "name": "Ese Odo",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-idanre",
    "stateId": "ng-ondo",
    "name": "Idanre",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-ifedore",
    "stateId": "ng-ondo",
    "name": "Ifedore",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-ilaje",
    "stateId": "ng-ondo",
    "name": "Ilaje",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-ile-oluji-okeigbo",
    "stateId": "ng-ondo",
    "name": "Ile Oluji/Okeigbo",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-irele",
    "stateId": "ng-ondo",
    "name": "Irele",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-odigbo",
    "stateId": "ng-ondo",
    "name": "Odigbo",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-okitipupa",
    "stateId": "ng-ondo",
    "name": "Okitipupa",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-ondo-east",
    "stateId": "ng-ondo",
    "name": "Ondo East",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-ondo-west",
    "stateId": "ng-ondo",
    "name": "Ondo West",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-ose",
    "stateId": "ng-ondo",
    "name": "Ose",
    "kind": "lga"
  },
  {
    "id": "ng-ondo-owo",
    "stateId": "ng-ondo",
    "name": "Owo",
    "kind": "lga"
  },
  {
    "id": "ng-osun-aiyedire",
    "stateId": "ng-osun",
    "name": "Aiyedire",
    "kind": "lga"
  },
  {
    "id": "ng-osun-atakunmosa-east",
    "stateId": "ng-osun",
    "name": "Atakunmosa East",
    "kind": "lga"
  },
  {
    "id": "ng-osun-atakunmosa-west",
    "stateId": "ng-osun",
    "name": "Atakunmosa West",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ayedaade",
    "stateId": "ng-osun",
    "name": "Ayedaade",
    "kind": "lga"
  },
  {
    "id": "ng-osun-boluwaduro",
    "stateId": "ng-osun",
    "name": "Boluwaduro",
    "kind": "lga"
  },
  {
    "id": "ng-osun-boripe",
    "stateId": "ng-osun",
    "name": "Boripe",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ede-north",
    "stateId": "ng-osun",
    "name": "Ede North",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ede-south",
    "stateId": "ng-osun",
    "name": "Ede South",
    "kind": "lga"
  },
  {
    "id": "ng-osun-egbedore",
    "stateId": "ng-osun",
    "name": "Egbedore",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ejigbo",
    "stateId": "ng-osun",
    "name": "Ejigbo",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ife-central",
    "stateId": "ng-osun",
    "name": "Ife Central",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ife-east",
    "stateId": "ng-osun",
    "name": "Ife East",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ife-north",
    "stateId": "ng-osun",
    "name": "Ife North",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ife-south",
    "stateId": "ng-osun",
    "name": "Ife South",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ifedayo",
    "stateId": "ng-osun",
    "name": "Ifedayo",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ifelodun",
    "stateId": "ng-osun",
    "name": "Ifelodun",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ila",
    "stateId": "ng-osun",
    "name": "Ila",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ilesa-east",
    "stateId": "ng-osun",
    "name": "Ilesa East",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ilesa-west",
    "stateId": "ng-osun",
    "name": "Ilesa West",
    "kind": "lga"
  },
  {
    "id": "ng-osun-irepodun",
    "stateId": "ng-osun",
    "name": "Irepodun",
    "kind": "lga"
  },
  {
    "id": "ng-osun-irewole",
    "stateId": "ng-osun",
    "name": "Irewole",
    "kind": "lga"
  },
  {
    "id": "ng-osun-isokan",
    "stateId": "ng-osun",
    "name": "Isokan",
    "kind": "lga"
  },
  {
    "id": "ng-osun-iwo",
    "stateId": "ng-osun",
    "name": "Iwo",
    "kind": "lga"
  },
  {
    "id": "ng-osun-obokun",
    "stateId": "ng-osun",
    "name": "Obokun",
    "kind": "lga"
  },
  {
    "id": "ng-osun-odo-otin",
    "stateId": "ng-osun",
    "name": "Odo-Otin",
    "kind": "lga"
  },
  {
    "id": "ng-osun-ola-oluwa",
    "stateId": "ng-osun",
    "name": "Ola-Oluwa",
    "kind": "lga"
  },
  {
    "id": "ng-osun-olorunda",
    "stateId": "ng-osun",
    "name": "Olorunda",
    "kind": "lga"
  },
  {
    "id": "ng-osun-oriade",
    "stateId": "ng-osun",
    "name": "Oriade",
    "kind": "lga"
  },
  {
    "id": "ng-osun-orolu",
    "stateId": "ng-osun",
    "name": "Orolu",
    "kind": "lga"
  },
  {
    "id": "ng-osun-osogbo",
    "stateId": "ng-osun",
    "name": "Osogbo",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-afijio",
    "stateId": "ng-oyo",
    "name": "Afijio",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-akinyele",
    "stateId": "ng-oyo",
    "name": "Akinyele",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-atiba",
    "stateId": "ng-oyo",
    "name": "Atiba",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-atisbo",
    "stateId": "ng-oyo",
    "name": "Atisbo",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-egbeda",
    "stateId": "ng-oyo",
    "name": "Egbeda",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ibadan-north",
    "stateId": "ng-oyo",
    "name": "Ibadan North",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ibadan-north-east",
    "stateId": "ng-oyo",
    "name": "Ibadan North East",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ibadan-north-west",
    "stateId": "ng-oyo",
    "name": "Ibadan North West",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ibadan-south-east",
    "stateId": "ng-oyo",
    "name": "Ibadan South East",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ibadan-south-west",
    "stateId": "ng-oyo",
    "name": "Ibadan South West",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ibarapa-central",
    "stateId": "ng-oyo",
    "name": "Ibarapa Central",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ibarapa-east",
    "stateId": "ng-oyo",
    "name": "Ibarapa East",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ibarapa-north",
    "stateId": "ng-oyo",
    "name": "Ibarapa North",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ido",
    "stateId": "ng-oyo",
    "name": "Ido",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-irepo",
    "stateId": "ng-oyo",
    "name": "Irepo",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-iseyin",
    "stateId": "ng-oyo",
    "name": "Iseyin",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-itesiwaju",
    "stateId": "ng-oyo",
    "name": "Itesiwaju",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-iwajowa",
    "stateId": "ng-oyo",
    "name": "Iwajowa",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-kajola",
    "stateId": "ng-oyo",
    "name": "Kajola",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-lagelu",
    "stateId": "ng-oyo",
    "name": "Lagelu",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ogbomosho-north",
    "stateId": "ng-oyo",
    "name": "Ogbomosho North",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ogbomosho-south",
    "stateId": "ng-oyo",
    "name": "Ogbomosho South",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ogo-oluwa",
    "stateId": "ng-oyo",
    "name": "Ogo Oluwa",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-olorunsogo",
    "stateId": "ng-oyo",
    "name": "Olorunsogo",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-oluyole",
    "stateId": "ng-oyo",
    "name": "Oluyole",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ona-ara",
    "stateId": "ng-oyo",
    "name": "Ona Ara",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-oorelope",
    "stateId": "ng-oyo",
    "name": "Oorelope",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-ori-ire",
    "stateId": "ng-oyo",
    "name": "Ori Ire",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-oyo-east",
    "stateId": "ng-oyo",
    "name": "Oyo East",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-oyo-west",
    "stateId": "ng-oyo",
    "name": "Oyo West",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-saki-east",
    "stateId": "ng-oyo",
    "name": "Saki East",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-saki-west",
    "stateId": "ng-oyo",
    "name": "Saki West",
    "kind": "lga"
  },
  {
    "id": "ng-oyo-surulere",
    "stateId": "ng-oyo",
    "name": "Surulere",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-barkin-ladi",
    "stateId": "ng-plateau",
    "name": "Barkin Ladi",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-bassa",
    "stateId": "ng-plateau",
    "name": "Bassa",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-bokkos",
    "stateId": "ng-plateau",
    "name": "Bokkos",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-jos-east",
    "stateId": "ng-plateau",
    "name": "Jos East",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-jos-north",
    "stateId": "ng-plateau",
    "name": "Jos North",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-jos-south",
    "stateId": "ng-plateau",
    "name": "Jos South",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-kanam",
    "stateId": "ng-plateau",
    "name": "Kanam",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-kanke",
    "stateId": "ng-plateau",
    "name": "Kanke",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-langtang-north",
    "stateId": "ng-plateau",
    "name": "Langtang North",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-langtang-south",
    "stateId": "ng-plateau",
    "name": "Langtang South",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-mangu",
    "stateId": "ng-plateau",
    "name": "Mangu",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-mikang",
    "stateId": "ng-plateau",
    "name": "Mikang",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-pankshin",
    "stateId": "ng-plateau",
    "name": "Pankshin",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-qua-an-pan",
    "stateId": "ng-plateau",
    "name": "Qua'an Pan",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-riyom",
    "stateId": "ng-plateau",
    "name": "Riyom",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-shendam",
    "stateId": "ng-plateau",
    "name": "Shendam",
    "kind": "lga"
  },
  {
    "id": "ng-plateau-wase",
    "stateId": "ng-plateau",
    "name": "Wase",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-abua-odual",
    "stateId": "ng-rivers",
    "name": "Abua-Odual",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-ahoada-east",
    "stateId": "ng-rivers",
    "name": "Ahoada East",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-ahoada-west",
    "stateId": "ng-rivers",
    "name": "Ahoada West",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-akuku-toru",
    "stateId": "ng-rivers",
    "name": "Akuku-Toru",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-andoni",
    "stateId": "ng-rivers",
    "name": "Andoni",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-asari-toru",
    "stateId": "ng-rivers",
    "name": "Asari-Toru",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-bonny",
    "stateId": "ng-rivers",
    "name": "Bonny",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-degema",
    "stateId": "ng-rivers",
    "name": "Degema",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-eleme",
    "stateId": "ng-rivers",
    "name": "Eleme",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-emohua",
    "stateId": "ng-rivers",
    "name": "Emohua",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-etche",
    "stateId": "ng-rivers",
    "name": "Etche",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-gokana",
    "stateId": "ng-rivers",
    "name": "Gokana",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-ikwerre",
    "stateId": "ng-rivers",
    "name": "Ikwerre",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-khana",
    "stateId": "ng-rivers",
    "name": "Khana",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-obio-akpor",
    "stateId": "ng-rivers",
    "name": "Obio/Akpor",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-ogba-egbema-ndoni",
    "stateId": "ng-rivers",
    "name": "Ogba/Egbema/Ndoni",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-ogu-bolo",
    "stateId": "ng-rivers",
    "name": "Ogu/Bolo",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-okrika",
    "stateId": "ng-rivers",
    "name": "Okrika",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-omuma",
    "stateId": "ng-rivers",
    "name": "Omuma",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-opobo-nkoro",
    "stateId": "ng-rivers",
    "name": "Opobo/Nkoro",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-oyigbo",
    "stateId": "ng-rivers",
    "name": "Oyigbo",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-port-harcourt",
    "stateId": "ng-rivers",
    "name": "Port Harcourt",
    "kind": "lga"
  },
  {
    "id": "ng-rivers-tai",
    "stateId": "ng-rivers",
    "name": "Tai",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-binji",
    "stateId": "ng-sokoto",
    "name": "Binji",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-bodinga",
    "stateId": "ng-sokoto",
    "name": "Bodinga",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-dange-shuni",
    "stateId": "ng-sokoto",
    "name": "Dange/Shuni",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-gada",
    "stateId": "ng-sokoto",
    "name": "Gada",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-goronyo",
    "stateId": "ng-sokoto",
    "name": "Goronyo",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-gudu",
    "stateId": "ng-sokoto",
    "name": "Gudu",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-gwadabawa",
    "stateId": "ng-sokoto",
    "name": "Gwadabawa",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-illela",
    "stateId": "ng-sokoto",
    "name": "Illela",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-isa",
    "stateId": "ng-sokoto",
    "name": "Isa",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-kebbe",
    "stateId": "ng-sokoto",
    "name": "Kebbe",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-kware",
    "stateId": "ng-sokoto",
    "name": "Kware",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-rabah",
    "stateId": "ng-sokoto",
    "name": "Rabah",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-sabon-birni",
    "stateId": "ng-sokoto",
    "name": "Sabon Birni",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-shagari",
    "stateId": "ng-sokoto",
    "name": "Shagari",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-silame",
    "stateId": "ng-sokoto",
    "name": "Silame",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-sokoto-north",
    "stateId": "ng-sokoto",
    "name": "Sokoto North",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-sokoto-south",
    "stateId": "ng-sokoto",
    "name": "Sokoto South",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-tambuwal",
    "stateId": "ng-sokoto",
    "name": "Tambuwal",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-tangaza",
    "stateId": "ng-sokoto",
    "name": "Tangaza",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-tureta",
    "stateId": "ng-sokoto",
    "name": "Tureta",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-wamako",
    "stateId": "ng-sokoto",
    "name": "Wamako",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-wurno",
    "stateId": "ng-sokoto",
    "name": "Wurno",
    "kind": "lga"
  },
  {
    "id": "ng-sokoto-yabo",
    "stateId": "ng-sokoto",
    "name": "Yabo",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-ardo-kola",
    "stateId": "ng-taraba",
    "name": "Ardo Kola",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-bali",
    "stateId": "ng-taraba",
    "name": "Bali",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-donga",
    "stateId": "ng-taraba",
    "name": "Donga",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-gashaka",
    "stateId": "ng-taraba",
    "name": "Gashaka",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-gassol",
    "stateId": "ng-taraba",
    "name": "Gassol",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-ibi",
    "stateId": "ng-taraba",
    "name": "Ibi",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-jalingo",
    "stateId": "ng-taraba",
    "name": "Jalingo",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-karim-lamido",
    "stateId": "ng-taraba",
    "name": "Karim Lamido",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-kurmi",
    "stateId": "ng-taraba",
    "name": "Kurmi",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-lau",
    "stateId": "ng-taraba",
    "name": "Lau",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-sardauna",
    "stateId": "ng-taraba",
    "name": "Sardauna",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-takum",
    "stateId": "ng-taraba",
    "name": "Takum",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-ussa",
    "stateId": "ng-taraba",
    "name": "Ussa",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-wukari",
    "stateId": "ng-taraba",
    "name": "Wukari",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-yorro",
    "stateId": "ng-taraba",
    "name": "Yorro",
    "kind": "lga"
  },
  {
    "id": "ng-taraba-zing",
    "stateId": "ng-taraba",
    "name": "Zing",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-bade",
    "stateId": "ng-yobe",
    "name": "Bade",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-bursari",
    "stateId": "ng-yobe",
    "name": "Bursari",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-damaturu",
    "stateId": "ng-yobe",
    "name": "Damaturu",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-fika",
    "stateId": "ng-yobe",
    "name": "Fika",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-fune",
    "stateId": "ng-yobe",
    "name": "Fune",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-geidam",
    "stateId": "ng-yobe",
    "name": "Geidam",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-gujba",
    "stateId": "ng-yobe",
    "name": "Gujba",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-gulani",
    "stateId": "ng-yobe",
    "name": "Gulani",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-jakusko",
    "stateId": "ng-yobe",
    "name": "Jakusko",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-karasuwa",
    "stateId": "ng-yobe",
    "name": "Karasuwa",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-machina",
    "stateId": "ng-yobe",
    "name": "Machina",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-nangere",
    "stateId": "ng-yobe",
    "name": "Nangere",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-nguru",
    "stateId": "ng-yobe",
    "name": "Nguru",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-potiskum",
    "stateId": "ng-yobe",
    "name": "Potiskum",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-tarmuwa",
    "stateId": "ng-yobe",
    "name": "Tarmuwa",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-yunusari",
    "stateId": "ng-yobe",
    "name": "Yunusari",
    "kind": "lga"
  },
  {
    "id": "ng-yobe-yusufari",
    "stateId": "ng-yobe",
    "name": "Yusufari",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-anka",
    "stateId": "ng-zamfara",
    "name": "Anka",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-bakura",
    "stateId": "ng-zamfara",
    "name": "Bakura",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-birnin-magaji-kiyaw",
    "stateId": "ng-zamfara",
    "name": "Birnin Magaji/Kiyaw",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-bukkuyum",
    "stateId": "ng-zamfara",
    "name": "Bukkuyum",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-bungudu",
    "stateId": "ng-zamfara",
    "name": "Bungudu",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-gummi",
    "stateId": "ng-zamfara",
    "name": "Gummi",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-gusau",
    "stateId": "ng-zamfara",
    "name": "Gusau",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-kaura-namoda",
    "stateId": "ng-zamfara",
    "name": "Kaura Namoda",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-maradun",
    "stateId": "ng-zamfara",
    "name": "Maradun",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-maru",
    "stateId": "ng-zamfara",
    "name": "Maru",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-shinkafi",
    "stateId": "ng-zamfara",
    "name": "Shinkafi",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-talata-mafara",
    "stateId": "ng-zamfara",
    "name": "Talata Mafara",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-tsafe",
    "stateId": "ng-zamfara",
    "name": "Tsafe",
    "kind": "lga"
  },
  {
    "id": "ng-zamfara-zurmi",
    "stateId": "ng-zamfara",
    "name": "Zurmi",
    "kind": "lga"
  }
];
