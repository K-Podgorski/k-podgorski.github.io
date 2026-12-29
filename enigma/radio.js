/* Karol Podgorski | www.k-podgorski.com · Enigma M3 teaching simulator */
Object.assign(locales.pl,{
 "Easy":"Prosty","Historical":"Historyczny","Expert":"Ekspercki",
 "Shared passphrase":"Wspólne hasło","Show passphrase":"Pokaż hasło",
 "Choose a game passphrase and give it to the receiver separately. Use up to 400 UTF-8 bytes for the message.":"Wymyśl hasło do zabawy i przekaż je odbiorcy osobno. Wiadomość może mieć do 400 bajtów UTF-8.",
 "Enter the sender’s passphrase. Upper and lower case matter.":"Wpisz hasło nadawcy. Wielkość liter ma znaczenie.",
 "Daily key":"Klucz dzienny","A museum simulation. Both operators use the same book code and date. The code recreates the monthly sheet on either device.":"Symulacja muzealna. Oboje operatorzy używają tego samego kodu książki i daty. Kod pozwala odtworzyć miesięczną tabelę na obu urządzeniach.",
 "Book code":"Kod książki","Service date":"Data depeszy","New code":"Nowy kod","Open key book":"Otwórz książkę kluczy",
 "Mechanical sound":"Dźwięk maszyny","Reveal letter by letter":"Odsłaniaj litera po literze","Show all":"Pokaż całość",
 "Copy decoded text":"Kopiuj odczytany tekst","Quick reply":"Szybka odpowiedź","Reveal machine":"Pokaż ustawienia maszyny",
 "Scan with a phone to open the receiver.":"Zeskanuj telefonem, aby otworzyć ekran odbiorcy.",
 "Print / Save PDF":"Drukuj / Zapisz PDF","Close":"Zamknij","Day":"Dzień","Key book":"Książka kluczy",
 "Training sheet · Reflector B. For a paper copy, use Expert mode and enter the four settings from the correct day.":"Tabela szkoleniowa · Reflektor B. Jeśli masz wydruk, wybierz tryb ekspercki i przepisz cztery ustawienia z odpowiedniego dnia.",
 "Enter the book code.":"Wpisz kod książki.","Choose a valid date.":"Wybierz prawidłową datę.",
 "Enter a passphrase.":"Wpisz hasło.","Check the passphrase and ciphertext.":"Sprawdź hasło i szyfrogram.",
 "Use HTTPS to generate settings.":"Do wygenerowania ustawień użyj strony HTTPS.",
 "The link and QR omit the passphrase. Share it separately.":"Link i kod QR nie zawierają hasła. Przekaż je osobno.",
 "The link and QR include the date. Send the book code separately.":"Link i kod QR zawierają datę. Kod książki przekaż osobno.",
 "Send the four settings separately from the link or QR.":"Cztery ustawienia przekaż osobno od linku lub kodu QR.",
 "Show ciphertext":"Pokaż szyfrogram","Hide ciphertext":"Ukryj szyfrogram","Working…":"Przetwarzanie…",
 "Reply with the same settings":"Odpowiedz z tymi samymi ustawieniami",
 "Sound unavailable":"Dźwięk niedostępny","None":"Brak"
});
const Radio=(()=>{
 const bytes=s=>new TextEncoder().encode(s);
 const letters="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
 function valid(date){
  return /^\d{4}-\d\d-\d\d$/.test(date)&&!date.startsWith("0000")&&
   Number.isFinite(Date.parse(date))&&new Date(date).toISOString().slice(0,10)===date;
 }
 // Reproducible simulator settings only. Enigma is not modern secure messaging.
 async function prepare(mode,secret,date){
  if(!crypto.subtle)throw Error("Use HTTPS to generate settings.");
  const book=mode==="history";
  if(book&&!valid(date))throw Error("Choose a valid date.");
  let word=secret.trim().normalize("NFC");
  if(book)word=word.toUpperCase().replace(/\s/g,"");
  if(!word)throw Error(book?"Enter the book code.":"Enter a passphrase.");
  const key=await crypto.subtle.importKey("raw",bytes(word),"PBKDF2",false,["deriveBits"]);
  const salt=bytes("enigma-m3/v1/"+(book?"book/"+date.slice(0,7):"easy"));
  const seed=await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",iterations:210000,salt},key,256);
  const master=await crypto.subtle.importKey("raw",seed,{name:"HMAC",hash:"SHA-256"},false,["sign"]);
  return async day=>{
   const b=new Uint8Array(await crypto.subtle.sign("HMAC",master,bytes(book?day:"machine")));
   let i=0;
   const take=pool=>pool.splice(b[i++]%pool.length,1)[0];
   const wheels=["I","II","III","IV","V"],pool=[...letters];
   const order=Array.from({length:3},()=>take(wheels)).join(" ");
   const triple=()=>Array.from({length:3},()=>letters[b[i++]%26]).join("");
   return [order,triple(),triple(),Array.from({length:10},()=>take(pool)+take(pool)).join(" ")];
  };
 }
 async function month(secret,date){
  const make=await prepare("history",secret,date),prefix=date.slice(0,8);
  const last=new Date(prefix+"01T00:00:00Z");
  last.setUTCMonth(last.getUTCMonth()+1,0);
  return Promise.all(Array.from({length:last.getUTCDate()},async(_,i)=>{
   const day=prefix+String(i+1).padStart(2,"0");return [day,...await make(day)];
  }));
 }
 return {prepare,valid,month};
})();
