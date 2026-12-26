const countries = [
    {
      name: "Türkiye",
      continent: "Asya",
      population: 85000000,
      area: 783000,
      currency: "Türk Lirası",
      language: "Türkçe",
      borders: ["Yunanistan", "Bulgaristan", "Gürcistan", "Ermenistan", "Azerbaycan", "İran", "Irak", "Suriye"]
    },
    {
      name: "Almanya",
      continent: "Avrupa",
      population: 83000000,
      area: 357000,
      currency: "Euro",
      language: "Almanca",
      borders: ["Fransa", "Polonya", "Çekya", "Avusturya", "İsviçre", "Belçika", "Hollanda", "Danimarka", "Lüksemburg"]
    },
    {
      name: "Fransa",
      continent: "Avrupa",
      population: 67000000,
      area: 643000,
      currency: "Euro",
      language: "Fransızca",
      borders: ["Almanya", "İspanya", "İtalya", "Belçika", "Lüksemburg", "İsviçre", "Andorra", "Monako"]
    },
    {
      name: "İtalya",
      continent: "Avrupa",
      population: 60000000,
      area: 301000,
      currency: "Euro",
      language: "İtalyanca",
      borders: ["Fransa", "İsviçre", "Avusturya", "Slovenya", "San Marino", "Vatikan"]
    },
    {
      name: "İspanya",
      continent: "Avrupa",
      population: 47000000,
      area: 505000,
      currency: "Euro",
      language: "İspanyolca",
      borders: ["Fransa", "Portekiz", "Andorra", "Cebelitarık", "Fas"]
    },
    {
      name: "Amerika Birleşik Devletleri",
      continent: "Amerika",
      population: 331000000,
      area: 9834000,
      currency: "Amerikan Doları",
      language: "İngilizce",
      borders: ["Kanada", "Meksika"]
    },
    {
      name: "Kanada",
      continent: "Amerika",
      population: 38000000,
      area: 9985000,
      currency: "Kanada Doları",
      language: "İngilizce",
      borders: ["Amerika Birleşik Devletleri"]
    },
    {
      name: "Brezilya",
      continent: "Amerika",
      population: 213000000,
      area: 8516000,
      currency: "Brezilya Reali",
      language: "Portekizce",
      borders: ["Arjantin", "Bolivya", "Kolombiya", "Fransa", "Guyana", "Paraguay", "Peru", "Surinam", "Uruguay", "Venezuela"]
    },
    {
      name: "Arjantin",
      continent: "Amerika",
      population: 45000000,
      area: 2780000,
      currency: "Arjantin Pesosu",
      language: "İspanyolca",
      borders: ["Şili", "Bolivya", "Paraguay", "Brezilya", "Uruguay"]
    },
    {
      name: "Çin",
      continent: "Asya",
      population: 1410000000,
      area: 9597000,
      currency: "Yuan",
      language: "Çince",
      borders: ["Rusya", "Hindistan", "Pakistan", "Afganistan", "Nepal", "Bhutan", "Vietnam", "Laos", "Myanmar", "Kazakistan", "Kırgızistan", "Tacikistan", "Moğolistan", "Kuzey Kore"]
    },
    {
      name: "Japonya",
      continent: "Asya",
      population: 125000000,
      area: 378000,
      currency: "Yen",
      language: "Japonca",
      borders: []
    },
    {
      name: "Hindistan",
      continent: "Asya",
      population: 1390000000,
      area: 3287000,
      currency: "Rupi",
      language: "Hintçe",
      borders: ["Pakistan", "Çin", "Nepal", "Bhutan", "Bangladeş", "Myanmar"]
    },
    {
      name: "Rusya",
      continent: "Asya",
      population: 146000000,
      area: 17098200,
      currency: "Ruble",
      language: "Rusça",
      borders: ["Çin", "Kazakistan", "Ukrayna", "Letonya", "Litvanya", "Estonya", "Finlandiya", "Norveç", "Gürcistan", "Azerbaycan", "Moğolistan", "Kuzey Kore", "Polonya", "Belarus"]
    },
    {
      name: "Avustralya",
      continent: "Okyanusya",
      population: 26000000,
      area: 7692000,
      currency: "Avustralya Doları",
      language: "İngilizce",
      borders: []
    },
    {
      name: "Mısır",
      continent: "Afrika",
      population: 104000000,
      area: 1002000,
      currency: "Mısır Lirası",
      language: "Arapça",
      borders: ["Libya", "Sudan", "İsrail", "Filistin"]
    },
    {
    name: "Afganistan",
    continent: "Asya",
    population: 38928346,
    area: 652230,
    currency: "Afgan Afğanisi",
    language: "Peştuca, Darice",
    borders: ["Pakistan", "İran", "Türkmenistan", "Özbekistan", "Tacikistan", "Çin"]
    },
  {
    name: "Arnavutluk",
    continent: "Avrupa",
    population: 2877797,
    area: 28748,
    currency: "Lek",
    language: "Arnavutça",
    borders: ["Karadağ", "Kosova", "Kuzey Makedonya", "Yunanistan"]
  },
  {
    name: "Cezayir",
    continent: "Afrika",
    population: 43851044,
    area: 2381741,
    currency: "Cezayir Dinarı",
    language: "Arapça, Berberice",
    borders: ["Tunus", "Libya", "Nijer", "Mali", "Moritanya", "Batı Sahra", "Fas"]
  },
  {
    name: "Angola",
    continent: "Afrika",
    population: 32866272,
    area: 1246700,
    currency: "Kwanza",
    language: "Portekizce",
    borders: ["Namibya", "Zambiya", "Kongo Demokratik Cumhuriyeti", "Kongo Cumhuriyeti"]
  },
  {
    name: "Ermenistan",
    continent: "Asya",
    population: 2963243,
    area: 29743,
    currency: "Ermeni Dramı",
    language: "Ermenice",
    borders: ["Türkiye", "Gürcistan", "Azerbaycan", "İran"]
  },
  {
    name: "Avusturya",
    continent: "Avrupa",
    population: 9006398,
    area: 83879,
    currency: "Euro",
    language: "Almanca",
    borders: ["Çekya", "Almanya", "Macaristan", "İtalya", "Lihtenştayn", "Slovakya", "Slovenya", "İsviçre"]
  },
  {
    name: "Azerbaycan",
    continent: "Asya",
    population: 10139177,
    area: 86600,
    currency: "Azerbaycan Manatı",
    language: "Azerice",
    borders: ["Ermenistan", "Gürcistan", "İran", "Rusya", "Türkiye"]
  },
  {
    name: "Bangladeş",
    continent: "Asya",
    population: 164689383,
    area: 147570,
    currency: "Taka",
    language: "Bengalce",
    borders: ["Hindistan", "Myanmar"]
  },
  {
    name: "Belçika",
    continent: "Avrupa",
    population: 11589623,
    area: 30528,
    currency: "Euro",
    language: "Felemenkçe, Fransızca, Almanca",
    borders: ["Fransa", "Almanya", "Lüksemburg", "Hollanda"]
  },
  {
    name: "Bolivya",
    continent: "Amerika",
    population: 11673021,
    area: 1098581,
    currency: "Boliviano",
    language: "İspanyolca, Keçuva, Aymara",
    borders: ["Arjantin", "Brezilya", "Şili", "Paraguay", "Peru"]
  },
  {
    name: "Bosna-Hersek",
    continent: "Avrupa",
    population: 3280819,
    area: 51197,
    currency: "Konvertibl Mark",
    language: "Boşnakça, Hırvatça, Sırpça",
    borders: ["Hırvatistan", "Karadağ", "Sırbistan"]
  },
  {
    name: "Botsvana",
    continent: "Afrika",
    population: 2351627,
    area: 581730,
    currency: "Pula",
    language: "İngilizce, Setsvana",
    borders: ["Namibya", "Güney Afrika", "Zimbabve", "Zambiya"]
  },
  {
    name: "Bulgaristan",
    continent: "Avrupa",
    population: 6951482,
    area: 110879,
    currency: "Bulgar Levası",
    language: "Bulgarca",
    borders: ["Yunanistan", "Kuzey Makedonya", "Romanya", "Sırbistan", "Türkiye"]
  },
  {
    name: "Burkina Faso",
    continent: "Afrika",
    population: 20903273,
    area: 272967,
    currency: "Batı Afrika CFA Frangı",
    language: "Fransızca",
    borders: ["Benin", "Fildişi Sahili", "Gana", "Mali", "Nijer", "Togo"]
  },
  {
    name: "Burundi",
    continent: "Afrika",
    population: 11890784,
    area: 27834,
    currency: "Burundi Frangı",
    language: "Kirundi, Fransızca, İngilizce",
    borders: ["Kongo Demokratik Cumhuriyeti", "Ruanda", "Tanzanya"]
  },
  {
    name: "Kamboçya",
    continent: "Asya",
    population: 16718965,
    area: 181035,
    currency: "Riel",
    language: "Khmerce",
    borders: ["Laos", "Tayland", "Vietnam"]
  },
  {
    name: "Kamerun",
    continent: "Afrika",
    population: 26545863,
    area: 475442,
    currency: "Orta Afrika CFA Frangı",
    language: "Fransızca, İngilizce",
    borders: ["Orta Afrika Cumhuriyeti", "Çad", "Kongo Cumhuriyeti", "Ekvator Ginesi", "Gabon", "Nijerya"]
  },
  {
    name: "Çekya",
    continent: "Avrupa",
    population: 10708981,
    area: 78865,
    currency: "Çek Korunası",
    language: "Çekçe",
    borders: ["Avusturya", "Almanya", "Polonya", "Slovakya"]
  },
  {
  name: "Güney Kore",
  continent: "Asya",
  population: 51780579,
  area: 100210,
  currency: "Güney Kore Wonu",
  language: "Korece",
  borders: ["Kuzey Kore"]
  },
  {
    name: "Danimarka",
    continent: "Avrupa",
    population: 5792202,
    area: 43094,
    currency: "Danimarka Kronu",
    language: "Danca",
    borders: ["Almanya"]
  },
  {
    name: "Dominik Cumhuriyeti",
    continent: "Amerika",
    population: 10847904,
    area: 48671,
    currency: "Dominik Pesosu",
    language: "İspanyolca",
    borders: ["Haiti"]
  },
  {
  name: "Meksika",
  continent: "Amerika",
  population: 128932753,
  area: 1964375,
  currency: "Meksika Pesosu",
  language: "İspanyolca",
  borders: ["Amerika Birleşik Devletleri", "Guatemala", "Belize"]
  },
  {
    name: "El Salvador",
    continent: "Amerika",
    population: 6486205,
    area: 21041,
    currency: "Amerikan Doları",
    language: "İspanyolca",
    borders: ["Guatemala", "Honduras"]
  },
  {
  name: "Norveç",
  continent: "Avrupa",
  population: 5421241,
  area: 385207,
  currency: "Norveç Kronu",
  language: "Norveççe",
  borders: ["İsveç", "Finlandiya", "Rusya"]
  },
  {
  name: "Suudi Arabistan",
  continent: "Asya",
  population: 35340680,
  area: 2149690,
  currency: "Suudi Riyali",
  language: "Arapça",
  borders: ["Ürdün", "Irak", "Kuveyt", "Katar", "Birleşik Arap Emirlikleri", "Umman", "Yemen"]
},
{
  name: "İsviçre",
  continent: "Avrupa",
  population: 8700000,
  area: 41285,
  currency: "İsviçre Frangı",
  language: "Almanca, Fransızca, İtalyanca, Romanşça",
  borders: ["Fransa", "İtalya", "Almanya", "Avusturya", "Lihtenştayn"]
},
{
  name: "İsveç",
  continent: "Avrupa",
  population: 10400000,
  area: 450295,
  currency: "İsveç Kronu",
  language: "İsveççe",
  borders: ["Norveç", "Finlandiya"]
},

];
  