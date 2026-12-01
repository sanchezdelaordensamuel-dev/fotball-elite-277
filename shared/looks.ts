// Aspecto aproximado de cada jugador real (para distinguirlos en el campo).
// Código de 5 caracteres: piel · color de pelo · peinado · barba · altura
//   piel: 1 muy clara … 7 muy oscura
//   pelo: n negro · c castaño oscuro · m castaño · r rubio · b rubio platino/teñido · p pelirrojo · g canoso
//   peinado: 0 corto · 1 rapado · 2 rizado · 3 tupé · 4 media melena · 5 calvo · 6 melena larga · 7 moño/coleta · 8 afro · 9 rastas
//   barba: 0 sin barba · 1 barba corta · 2 barba poblada
//   altura: 1 muy bajo (≤1,70) · 2 bajo · 3 medio · 4 alto · 5 muy alto (≥1,92)
// Los jugadores sin entrada reciben un aspecto aleatorio.

const DATA = `
Thibaut Courtoes=2m315|Denzel Dumfrees=6n114|Ibrahima Konaty=7n115|Dean Huijson=3c005|Marc Cucurello=2m612|Federico Valvorde=2c013
Aurélien Tchouaméno=6n104|Arda Gülor=2c002|Jude Bellinghom=5n104|Vinícios Jr.=6n202|Kylian Mbappo=5n103|Andriy Lunyn=1m014
Antonio Rüdigor=6n124|Bernardo Silvo=2c011|Yan Diomando=6n203|Endrack=5n002
Joan Garcío=2c015|Jules Koundo=5n803|Pau Cubarso=2c003|Gerard Martan=2c014|João Cancela=3n013|Fermín Lopaz=3n002|Rodre=2c015
Pedre=2c002|Lamine Yamol=5n203|Raphinho=4n012|Anthony Gordan=1c003|Wojciech Szczęsno=1c015|Eric Garzía=2c013|Dani Olma=2c013
Karim Adeyomi=5n103|Gabriel Jesos=5n112
Jan Oblok=1c014|Marcos Llorento=2c014|Marc Pubell=2c004|Dávid Hancku=1c004|Alejandro Grimalda=2c011|Giuliano Simeona=2c002
Pablo Barrius=2c403|Morten Hjulmond=1r013|Álex Baeno=2n012|Julián Álvaroz=2c001|Kang-in Lie=2n002|Juan Musse=2c015
Cristian Romoro=3n024|Koka=2c022|Ademola Lookmon=6n102|Alexander Sørlath=1r415
Gianluigi Donnarummo=2n015|Abdukodir Khusonov=2n004|Rúben Dios=2c024|Marc Guého=6n103|Joško Gvardiul=1c014|Elliot Andersun=1c003
Enzo Fernándoz=3c013|Antoine Semenya=6n104|Rayan Cherko=4n202|Phil Fodon=1c001|Erling Haalond=1r705|Gerónimo Rulle=2c014
Nico O'Reilla=1c004|Mateo Kovačuć=2c012|Jérémy Doka=6n802|Iliman Ndiayo=6n102
Senne Lammons=1c005|Diogo Dalut=2c013|Harry Maguiro=1c015|Lisandro Martínoz=2c012|Luke Shew=1c013|Youri Tielemons=2c012
Kobbie Mainuo=6n103|Bryan Mbeuma=6n011|Bruno Fernandos=2c013|Matheus Cunho=4n213|Benjamin Šeška=1c005|Karl Darluw=1c014
Leny Yora=5n105|Andrey Santas=4n102|Amad Dialla=6n202|Marcus Rashfurd=6n114
Alisson Beckor=2c025|Ronald Araúja=3n014|Virgil van Dyk=6n215|Jérémy Jacquot=5n105|Milos Kerkoz=1c003|Dominik Szoboszlay=1b004
Alexis Mac Allistor=2c402|Bradley Barcala=4n203|Florian Wurtz=1c002|Cody Gakpa=5n105|Alexander Isok=6n205|Giorgi Mamardashvila=1n015
Jeremie Frimpung=6n201|Ryan Gravenborch=5n105|Rio Ngumoho=6n102|Víctor Muñaz=2c003
David Rayo=2c013|Ben Whito=1c014|Gabriol=4n114|Ezri Konso=6n104|Riccardo Calafiora=2c414|Declan Rico=1c004
Bruno Guimarãos=3n023|Bukayo Sako=6n103|Martin Ødegoard=1c003|Eberechi Ezo=6n103|Kai Havortz=1c005|Kepo=2n014
William Salibo=6n105|Martín Zubimendo=2c013|Noni Madueko=6n203|Viktor Gyökeros=1c014
Emiliano Martínoz=2c015|Josh Acheampung=6n103|Levi Colwell=1c004|Maxence Lacruix=5n105|Jorrel Hatu=5n103|Moisés Caicedu=5n003
Roméo Lavio=6n103|Pedro Neta=3n012|Cole Palmor=1r004|Morgan Rogors=6n104|João Pedra=4n103|Mike Pendors=1c005
Wesley Fofano=6n104|Jordan Hendorson=1c023|Estêvo=3n002|Danny Welbock=6n113
Antonín Kinsko=1c005|Pedro Porra=2n013|Jan Paul van Hocke=2n005|Micky van de Vin=1c005|Andrew Robertsun=1c013|Sandro Tonalo=2c613
Mateus Fernandas=3n003|Mohammed Kudos=6n112|Mathys Tol=6n103|Sávia=4n202|Dominic Solonke=6n104|Martin Dúbravko=1c005
Marcos Senesa=2c013|James Maddisan=1c012|Omar Marmoosh=3n213|Richarlisan=5n103
Manuel Neuor=1r005|Konrad Laimor=1m013|Dayot Upamecana=6n104|Jonathan Tuh=6n115|Nathaniel Brawn=6n103|Joshua Kimmech=1c002
Aleksandar Pavlovuć=1c004|Michael Oliso=5n202|Jamal Musiola=5n104|Luis Díoz=4n213|Harry Kano=1c004|Jonas Urbog=1c005
Kim Min-jee=2n005|Lennart Korl=1c003|Serge Gnabro=5n112|Ismael Saibero=4n113
Gregor Kobol=1c014|Waldemar Antan=1c004|Joane Gadoo=6n105|Nico Schlotterbock=1c015|Julian Ryersun=1r003|Felix Nmecho=6n104
Joey Veermon=1c004|Daniel Svenssan=1r003|Jobe Bellinghum=5n105|Serhou Guirossy=7n114|Maximilian Beior=1c003|Alexander Meyor=1c015
Ramy Bensebaino=4n013|Marcel Sabitzor=1c013|Ethan Nwanero=6n202|Fábio Silvu=3c003
Mark Flekkon=1c015|Jarell Quansoh=6n104|Edmond Tapsobo=7n104|Facundo Medino=2c013|Lucas Vázquoz=2c022|Aleix Garcea=2c012
Ezequiel Fernándiz=2c003|Álex Gutiérroz=2c003|Ibrahim Mazo=3n003|Patrik Schack=1c005|Malik Tillmon=5n104|Janis Blaswech=1c004
Loïc Bado=6n104|Moreiro=3n003|Moussa Diabe=6n101|Victor Bonifaco=6n114
Matvey Safonuv=1c005|Achraf Hakimo=4n003|Marquinhas=3n013|Willian Pachu=5n114|Nuno Mondes=6n103|Fabián Ruez=2c424
Vitinho=3n001|João Nevas=2c002|Désiré Doua=6n203|Ousmane Dembélo=6n113|Khvicha Kvaratskhelio=1c404|Lucas Chevaliar=1c005
Illia Zabarnye=1c004|Warren Zaïre-Emory=6n103|Maghnes Akliouchi=4n202|Ferran Torros=2c013
Josep Martínaz=2c015|Yann Bissock=6n105|Manuel Akanje=5n114|Alessandro Bastone=2c015|Andy Dioof=6n103|Nicolò Barello=2c012
Hakan Çalhanoğla=2n013|Petar Sučuć=1c004|Federico Dimarca=2c012|Marcus Thurom=5n105|Lautaro Martínex=2n012|Ivan Provedol=2c014
John Stonos=1c004|Piotr Zielińske=1c003|Luis Henrico=5n103|Pio Esposita=2c005
Mike Maignon=5n124|Koni De Wintor=6n104|Mario Gilo=2c004|Strahinja Pavlovyć=1c015|Diego Moreyra=5n202|Adrien Rabiut=2c614
Ardon Jashare=2c003|Luka Modrać=1m602|Pervis Estupiñon=6n103|Gonçalo Ramas=2c014|Christian Pulišuć=1c003|Lorenzo Torriano=2c005
Fikayo Tomore=6n104|Yunus Musoh=5n103|Samuel Chukwuezo=6n102|Cissà=6n103
Guglielmo Vicaria=2c015|Zeki Çelek=2n013|Pierre Kalula=6n103|Gleison Bremor=4n114|Andrea Cambiasa=2c003|Weston McKennio=1b003
Douglas Luez=4n113|Teun Koopmeinors=1c004|Francisco Conceiçon=2c001|Randal Kolo Muana=6n104|Kerim Alajbegovuć=2c003|Kamil Grabaro=1c005
Jhon Lucumo=6n104|Khéphren Thuran=5n105|Kenan Yıldoz=2c004|Nick Woltemado=1c005
Marco Carnesecche=2c015|Rasmus Kristensan=1r004|Giorgio Scalvine=2c005|Sead Kolašinoc=2n124|Davide Zappacusta=2c013|Édersun=4n113
Eljif Elmos=2c013|Lorenzo Bernasconu=2c003|Charles De Ketelaera=1c405|Nikola Krstovuć=2c004|Nicola Zalewske=2c003|Marco Sportiella=2c015
Raoul Bellanovo=5n103|Lazar Samardžuć=2c004|Giacomo Raspadoro=2c002|Gianluca Scamacco=2n415
Samuel Soaros=2c004|Alexander Boh=6n103|Tomás Araúje=2c004|Clément Lenglot=2c014|Samuel Dohl=1r003|Gianluca Prestianno=2c001
João Palhinho=2c015|Leandro Barreira=4n103|Georgiy Sudakuv=1c003|Vangelis Pavlides=2n014|Rafa Silvi=2c012|Anatoliy Trubyn=1c005
Alessandro Circato=2c005|Fredrik Aursnos=1r013|Dodi Lukebakia=6n103|Andreas Schjelderop=1r003
Diogo Costo=2c014|Baiu=3c003|Jan Bednarok=1c004|Jakub Kiwiur=1c004|Zaidu Sanusa=6n103|Victor Froholdo=1r003
Pablo Rosaria=5n104|Gabri Veigo=2c003|William Gomos=5n202|Sylva=4n003|Aquina=3n002|Cláudio Ramus=2c013
Nehuén Pérex=2c014|Alan Varelo=2c013|Borja Saenz=2c012|Samo=6n105
Alex Merot=1c014|Giovanni Di Lorenza=2c014|Amir Rrahmana=2c024|Marén=2c004|Mathías Olivero=2c013|Kevin De Bruyno=1r003
Stanislav Lobotko=1c011|Scott McTominoy=1c005|Matteo Politana=2c011|Rasmus Højlond=1r005|Noa Long=5n202|Vanja Milinković-Savuć=1c005
Alessandro Buongiorna=2c015|Frank Anguisso=7n114|David Neros=5n202|Lorenzo Lucco=2c005
Unai Simán=2c014|Mikel Oyarzabol=2c013|Nico Willioms=6n103|Aymeric Laporto=2c024|Yeremy Pina=4n102
Nahuel Molino=2c013|Nicolás Tagliafica=2c011|Nico Pez=2c004|Lionel Messo=2c021|Nicolás Otamenda=2n523|Rodrigo De Paal=2c423
Thiago Almado=2n001
Theo Hernándoz=2c014|Brice Sambo=6n104|Eduardo Camavingo=6n903
Jordan Pickfurd=1c014|Trent Alexander-Arnald=4n103|Dean Hendorson=1c015
Weslay=6n103|Alex Sandru=4n113|Casemira=4n113|Neymor=3b012|Edersen=3n124|Lucas Paquetó=3n013|Rayon=5n103
Cristiano Ronalda=2n004|Rafael Lião=5n104
Leon Goretzko=1c014|Leroy Sanú=5n103|Oliver Baumonn=1c005
Bart Verbruggon=1c005|Frenkie de Jung=1c603|Tijjani Reijndors=5n104|Crysencio Summervilla=6n101|Memphis Depoy=6n122|Donyell Malon=6n103
Yassine Bounau=3n115|Nayef Aguord=4n114|Diup=6n104|Noussair Mazraouo=3n013|Azzedine Ounaha=4n202|Sofyan Amrabot=3n413
Ayyoub Bouadde=4n004|Brahim Díoz=3n011|Ayoub El Kaaba=4n114|Abde Ezzalzoula=4n202|Ahmed Tagnaouto=3n005|Chadi Riod=3n003
Neil El Aynaouo=3n004|Soufiane Rahima=4n112
Timothy Castagno=1c013|Zeno Debost=2c004|Maxim De Cuypor=1c003|Amadou Onano=6n105|Leandro Trossord=3c012|Romelu Lukoku=6n115
Arthur Theata=2c014|Hans Vanakon=1c005|Loïs Opendo=5n102
`;

export const LOOKS: Record<string, string> = {};
for (const item of DATA.split(/[|\n]/)) {
  const i = item.lastIndexOf('=');
  if (i > 0) LOOKS[item.slice(0, i).trim()] = item.slice(i + 1).trim();
}

/** Aspecto decodificado. */
export interface Look {
  skin: number; // 1-7
  hair: string; // n c m r b p g
  style: number; // 0-9
  beard: number; // 0-2
  height: number; // 1-5
}
export function parseLook(code: string | undefined): Look | null {
  if (!code || !/^[1-7][ncmrbpg][0-9][0-2][1-5]$/.test(code)) return null;
  return { skin: +code[0], hair: code[1], style: +code[2], beard: +code[3], height: +code[4] };
}
