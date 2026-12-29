/* Enigma M3 | Karol Podgorski | www.k-podgorski.com */
"use strict";
// English source strings serve as stable identifiers. Add a locale dictionary + select option for each new language.
const locales = {en: {}, pl: {
  "Portfolio / Projects": "Portfolio / Projekty",
  "Historical Cryptography Laboratory": "Laboratorium kryptografii historycznej",
  "Browser edition · All messages and searches are processed on your device. Historical cipher for education, not modern secure communication.": "Wersja przeglądarkowa · Wiadomości i wyszukiwanie są przetwarzane na Twoim urządzeniu. Szyfr historyczny do nauki, nie do współczesnej bezpiecznej komunikacji.",
  "Language": "Język",
  "Start here — no cryptography knowledge needed": "Zacznij tutaj — nie potrzebujesz wiedzy o kryptografii",
  "What is Enigma?": "Czym jest Enigma?",
  "Enigma was an electromechanical cipher machine. Each key press changes the electrical path through rotating wheels, so the same letter can produce different results. This simulator uses three rotors from I–V and reflector B.": "Enigma była elektromechaniczną maszyną szyfrującą. Każde naciśnięcie klawisza zmienia drogę sygnału przez obracające się wirniki, więc ta sama litera może dawać różne wyniki. Ten symulator używa trzech wirników z zestawu I–V oraz reflektora B.",
  "Try it in three steps": "Wypróbuj w trzech krokach",
  "Load the example below. It sets rotors I II III, positions AAA, rings AAA, and no plugboard connections.": "Wczytaj przykład poniżej. Ustawi wirniki I II III, pozycje AAA, pierścienie AAA i brak połączeń łącznicy.",
  "Press Encrypt / Decrypt. AAAAA becomes BDZGO. Watch the right rotor move, the signal path change and the lamps light up.": "Naciśnij Szyfruj / Odszyfruj. AAAAA zmieni się w BDZGO. Obserwuj ruch prawego wirnika, zmianę drogi sygnału i zapalające się lampki.",
  "To decrypt, put BDZGO in the input field and press the same button without changing the starting settings. You recover AAAAA.": "Aby odszyfrować, wpisz BDZGO w polu wiadomości i naciśnij ten sam przycisk bez zmiany ustawień początkowych. Otrzymasz AAAAA.",
  "Load example": "Wczytaj przykład",
  "Learn the parts of the machine": "Poznaj elementy maszyny",
  "Rotor order": "Kolejność wirników",
  "Rotor positions": "Pozycje początkowe wirników",
  "Ring settings": "Ustawienia pierścieni",
  "Plugboard": "Łącznica kablowa",
  "Choose three different wheels; each contains different internal wiring.": "Wybierz trzy różne wirniki; każdy ma inne wewnętrzne okablowanie.",
  "Starting letters visible in the windows before the first key press.": "Litery widoczne w okienkach przed pierwszym naciśnięciem klawisza.",
  "Adjust the internal wiring relative to the alphabet ring. This is different from the starting position.": "Przesuwają wewnętrzne okablowanie względem pierścienia z alfabetem. To nie to samo co pozycja początkowa.",
  "Swap pairs of letters before and after the rotors; click two sockets to connect them, or either connected socket to remove a pair.": "Zamienia pary liter przed i po przejściu przez wirniki. Kliknij dwa gniazda, aby je połączyć, lub jedno połączone, aby usunąć parę.",
  "Machine Configuration": "Konfiguracja maszyny",
  "Rotor Assembly": "Zespół wirników",
  "Lampboard": "Tablica lampek",
  "Keyboard": "Klawiatura",
  "Signal Path": "Droga sygnału",
  "Message Processing": "Przetwarzanie wiadomości",
  "Input message": "Wiadomość wejściowa",
  "Result": "Wynik",
  "ENCRYPT / DECRYPT": "SZYFRUJ / ODSZYFRUJ",
  "With each letter, the right rotor steps first; the other rotors advance at specific positions. The windows show the current state, while the fields above retain the starting settings.": "Przed szyfrowaniem każdej litery obraca się prawy wirnik; pozostałe obracają się w określonych pozycjach. Okienka pokazują stan bieżący, a pola powyżej zachowują ustawienia początkowe.",
  "The illuminated lamp is the output letter for the latest processed key.": "Zapalona lampka wskazuje literę wyjściową ostatnio przetworzonego klawisza.",
  "Click letters on the keyboard or enter a whole message below.": "Klikaj litery na klawiaturze lub wpisz całą wiadomość poniżej.",
  "Follow the actual electrical path of the last processed letter. Select any stage for an explanation.": "Śledź rzeczywistą drogę sygnału ostatnio przetworzonej litery. Wybierz dowolny etap, aby zobaczyć objaśnienie.",
  "Waiting for the first letter.": "Oczekiwanie na pierwszą literę.",
  "Letter {input} → {output} · Rotor windows: {positions}": "Litera {input} → {output} · Okienka wirników: {positions}",
  "At this stage: {before} → {after}.": "Na tym etapie: {before} → {after}.",
  "Input": "Wejście",
  "Plugboard IN": "Łącznica (wejście)",
  "Right →": "Prawy →",
  "Middle →": "Środkowy →",
  "Left →": "Lewy →",
  "Reflector": "Reflektor",
  "Left ←": "Lewy ←",
  "Middle ←": "Środkowy ←",
  "Right ←": "Prawy ←",
  "Plugboard OUT": "Łącznica (wyjście)",
  "The pressed letter enters the machine. The rotors have already stepped.": "Naciśnięta litera trafia do maszyny. Wirniki wykonały już krok.",
  "The plugboard swaps the letter if a cable connects it to another letter. Otherwise it remains unchanged.": "Łącznica zamienia literę, jeśli kabel łączy ją z inną. W przeciwnym razie pozostaje bez zmian.",
  "The right rotor substitutes the letter according to its wiring, position and ring setting.": "Prawy wirnik zamienia literę zgodnie z okablowaniem, pozycją i ustawieniem pierścienia.",
  "The middle rotor performs another substitution.": "Środkowy wirnik wykonuje kolejną zamianę.",
  "The left rotor performs the third forward substitution.": "Lewy wirnik wykonuje trzecią zamianę w kierunku do reflektora.",
  "Reflector B pairs letters and sends the signal back through the rotors. This makes encryption and decryption reciprocal.": "Reflektor B łączy litery w pary i kieruje sygnał z powrotem przez wirniki. Dzięki temu szyfrowanie i odszyfrowywanie są wzajemnie odwracalne.",
  "The signal passes through the left rotor in the reverse direction using inverse wiring.": "Sygnał przechodzi przez lewy wirnik w odwrotną stronę, korzystając z odwrotnego połączenia.",
  "The middle rotor reverses its mapping at the current position.": "Środkowy wirnik wykonuje odwrotną zamianę przy bieżącej pozycji.",
  "The right rotor applies its inverse mapping.": "Prawy wirnik wykonuje odwrotną zamianę.",
  "The plugboard swaps the letter again if connected. The resulting letter lights up on the lampboard.": "Łącznica ponownie zamienia literę, jeśli jest połączona. Wynik zapala odpowiednią lampkę.",
  "Only A–Z is encoded; spaces, punctuation and Polish diacritics are removed. The same initial settings decode the ciphertext. Long messages show the final signal rather than animating every letter.": "Kodowane są tylko litery A–Z; spacje, interpunkcja i polskie znaki są usuwane. Te same ustawienia początkowe odszyfrują tekst. Przy długich wiadomościach pokazujemy końcowy sygnał zamiast animować każdą literę.",
  "Cryptanalysis Laboratory": "Laboratorium kryptoanalizy",
  "Ciphertext": "Szyfrogram",
  "Known or suspected plaintext (Crib)": "Znany lub przypuszczalny fragment tekstu (crib)",
  "ANALYZE CRIB": "ANALIZUJ CRIB",
  "RECOVER KEY": "ODZYSKAJ KLUCZ",
  "Known crib position (zero-based)": "Znana pozycja fragmentu (od zera)",
  "EXPORT JSON REPORT": "EKSPORTUJ RAPORT JSON",
  "PARALLEL KEY RECOVERY": "RÓWNOLEGŁE ODZYSKIWANIE KLUCZA",
  "How do you break a cipher?": "Jak złamać szyfr?",
  "Cryptanalysis looks for the secret settings using clues. A crib is a guessed part of the original message. Enigma never encrypts a letter as itself, so some crib positions can be ruled out immediately.": "Kryptoanaliza szuka tajnych ustawień za pomocą wskazówek. Crib to przypuszczalny fragment oryginalnej wiadomości. Enigma nigdy nie szyfruje litery na nią samą, dlatego część pozycji fragmentu można od razu odrzucić.",
  "Analyze crib tests possible alignments. Recover key tries 26³ starting positions with the selected rotor order, looking for the crib anywhere in the decoded message. Parallel recovery tries all 60 rotor orders and 26³ positions (1,054,560 configurations) at the given crib offset.": "Analiza crib sprawdza możliwe położenia fragmentu. Odzyskiwanie klucza sprawdza 26³ pozycji początkowych z wybraną kolejnością wirników, szukając fragmentu w całej odszyfrowanej wiadomości. Tryb równoległy sprawdza wszystkie 60 kolejności i 26³ pozycji (1 054 560 konfiguracji) dla podanego położenia fragmentu.",
  "Try BDZGO with crib AAAAA and offset 0. Parallel recovery should find I II III / AAA. Several matches may be possible with other inputs. This is a simplified modern search, not a simulation of the historical Bombe.": "Wypróbuj BDZGO z fragmentem AAAAA i pozycją 0. Tryb równoległy powinien znaleźć I II III / AAA. Dla innych danych może istnieć wiele trafień. To uproszczone współczesne wyszukiwanie, nie symulacja historycznej bomby kryptologicznej ani Bombe.",
  "Load recovery example": "Wczytaj przykład kryptoanalizy",
  "Recovery supports up to 100 ciphertext letters, a crib of at least 4 letters, rings AAA and no plugboard. Up to 20 matching examples are displayed.": "Odzyskiwanie obsługuje maksymalnie 100 liter szyfrogramu, fragment od 4 liter, pierścienie AAA i brak łącznicy. Wyświetlanych jest do 20 przykładowych dopasowań.",
  "Performance Dashboard": "Panel wydajności",
  "KEYS TESTED": "SPRAWDZONE KLUCZE",
  "EXECUTION TIME": "CZAS WYKONANIA",
  "KEYS / SECOND": "KLUCZE / SEKUNDĘ",
  "CPU WORKERS": "WĄTKI ROBOCZE",
  "Live results from this browser. Performance depends on your device. Recovery assumes ring settings AAA and no plugboard.": "Wyniki na żywo z tej przeglądarki. Wydajność zależy od Twojego urządzenia. Odzyskiwanie zakłada pierścienie AAA i brak łącznicy.",
  "Processing...": "Przetwarzanie…",
  "Message processed successfully.": "Wiadomość przetworzona pomyślnie.",
  "Key processed.": "Klawisz przetworzony.",
  "{count}/10 connections": "{count}/10 połączeń",
  "Select two letters to connect them.": "Wybierz dwie litery, aby je połączyć.",
  "Selected {letter}; choose another letter.": "Wybrano {letter}; wybierz drugą literę.",
  "Searching 17,576 keys...": "Wyszukiwanie wśród 17 576 kluczy…",
  "Searching 1,054,560 configurations...": "Sprawdzanie 1 054 560 konfiguracji…",
  "=== CRIB ANALYSIS ===": "=== ANALIZA CRIB ===",
  "Positions tested: ": "Sprawdzone pozycje: ",
  "Candidates: ": "Kandydaci: ",
  "Rejected: ": "Odrzucone: ",
  "Search reduction: ": "Redukcja wyszukiwania: ",
  "Possible positions: ": "Możliwe pozycje: ",
  "=== KEY RECOVERY ===": "=== ODZYSKIWANIE KLUCZA ===",
  "=== PARALLEL KEY RECOVERY ===": "=== RÓWNOLEGŁE ODZYSKIWANIE KLUCZA ===",
  "Keys tested: ": "Sprawdzone klucze: ",
  "Time: ": "Czas: ",
  " seconds": " s",
  "Keys/s: ": "Klucze/s: ",
  "Matches: ": "Dopasowania: ",
  "KEY: ": "KLUCZ: ",
  "MESSAGE: ": "WIADOMOŚĆ: ",
  "Workers: ": "Wątki: ",
  "ROTORS: ": "WIRNIKI: ",
  "Invalid input type": "Nieprawidłowy typ danych",
  "Message too long (maximum 10,000 characters)": "Wiadomość zbyt długa (maks. 10 000 znaków)",
  "Invalid rotor order": "Nieprawidłowa kolejność wirników",
  "Choose three different rotors I–V": "Wybierz trzy różne wirniki I–V",
  "Key must contain three A-Z letters": "Klucz musi mieć trzy litery A–Z",
  "Invalid plugboard": "Nieprawidłowa łącznica",
  "Maximum 10 plugboard pairs": "Maksymalnie 10 par w łącznicy",
  "Invalid or repeated plugboard connection": "Nieprawidłowe lub powtórzone połączenie łącznicy",
  "Invalid crib length": "Nieprawidłowa długość fragmentu",
  "Maximum 100 ciphertext letters": "Maksymalnie 100 liter szyfrogramu",
  "Crib must contain at least 4 letters and fit the ciphertext": "Fragment musi mieć co najmniej 4 litery i mieścić się w szyfrogramie",
  "Invalid crib position": "Nieprawidłowa pozycja fragmentu",
  "A recovery experiment is already running": "Trwa już odzyskiwanie klucza",
  "Browser worker failed": "Błąd wątku przeglądarki",
  "Browser worker message failed": "Błąd komunikacji z wątkiem",
  "Unknown local operation": "Nieznana operacja lokalna",
  "Maximum 10 pairs": "Maksymalnie 10 par",
  "Invalid plugboard configuration": "Nieprawidłowa konfiguracja łącznicy",
  "Maximum 10 connections": "Maksymalnie 10 połączeń",
  "Request failed": "Operacja nie powiodła się",
  "Historical context": "Kontekst historyczny",
  "Polish mathematicians Marian Rejewski, Jerzy Różycki and Henryk Zygalski achieved a breakthrough against Enigma before the war. In 1939 Poland shared its discoveries with British and French allies; the work continued at Bletchley Park. This independent educational project is not affiliated with either museum.": "Polscy matematycy Marian Rejewski, Jerzy Różycki i Henryk Zygalski osiągnęli przełom w łamaniu Enigmy przed wojną. W 1939 r. Polska przekazała swoje odkrycia aliantom brytyjskim i francuskim; prace kontynuowano w Bletchley Park. Ten niezależny projekt edukacyjny nie jest powiązany z żadnym z muzeów.",
  "Learn more:": "Dowiedz się więcej:",
  "Enigma M3 Laboratory": "Laboratorium Enigmy M3"
}};

let language = "en";
const languageListeners = [];
function t(key, values = {}) {
    const pattern = Object.hasOwn(locales[language],key) ? locales[language][key] : key;
    return pattern.replace(/\{(\w+)\}/g, (match, name) => Object.hasOwn(values,name) ? String(values[name]) : match);
}
function onLanguageChange(fn) { languageListeners.push(fn); }
function setLanguage(next) {
    language = Object.hasOwn(locales,next) ? next : "en";
    document.documentElement.lang = language;
    document.title = t("Enigma M3 Laboratory");
    document.getElementById("language-select").value = language;
    document.querySelectorAll("[data-i18n]").forEach(el => {el.textContent = t(el.dataset.i18n);});
    languageListeners.forEach(fn=>fn());
    try {localStorage.setItem("enigma-language",language);} catch (_) {}
}
function localizedStatus(element, key, values={}) {
    element.dataset.dynamicKey=key; element.dataset.dynamicValues=JSON.stringify(values);
    element.textContent=t(key,values);
}
onLanguageChange(()=>document.querySelectorAll("[data-dynamic-key]").forEach(el=>{
    el.textContent=t(el.dataset.dynamicKey,JSON.parse(el.dataset.dynamicValues));
}));

const exhibitCopy={
"Guided":"Z instrukcją","Museum":"Muzeum","Clean":"Tryb czysty","View":"Widok",
"Full screen":"Pełny ekran","Exit full screen":"Zamknij pełny ekran","New visit":"Nowa wizyta",
"Full screen unavailable here.":"Pełny ekran jest tutaj niedostępny.",
"Historical missions":"Misje historyczne","Completed":"Ukończono",
"Modern exercises inspired by history. The messages are fictional.":"Współczesne ćwiczenia inspirowane historią. Wiadomości są fikcyjne.",
"Rotors":"Wirniki","Input tape":"Wejście","Output tape":"Wyjście","Step back":"Cofnij krok","Next letter":"Następna litera","Next mission":"Następna misja","Try again":"Powtórz","Finish visit":"Zakończ wizytę",
"Poznań · Before the war":"Poznań · Przed wojną","Pyry · July 1939":"Pyry · Lipiec 1939","Bletchley Park · Wartime":"Bletchley Park · W czasie wojny",
"One key, three lamps":"Jeden klawisz, trzy lampki",
"Marian Rejewski, Jerzy Różycki and Henryk Zygalski began their work in Poznań. They brought mathematics to the study of Enigma.":"Marian Rejewski, Jerzy Różycki i Henryk Zygalski rozpoczęli pracę w Poznaniu. Wykorzystali matematykę do badania Enigmy.",
"Press A three times. Watch the right window and compare the lamps.":"Naciśnij A trzy razy. Obserwuj prawe okienko i porównaj lampki.",
"Each press moved the rotor before the signal passed through. Three identical letters produced three different outputs.":"Przed przejściem sygnału wirnik za każdym razem się obracał. Trzy takie same litery dały trzy różne wyniki.",
"A shared starting point":"Wspólny punkt startowy",
"In Pyry near Warsaw, Polish specialists shared their discoveries about Enigma with French and British representatives.":"W Pyrach pod Warszawą polscy specjaliści przekazali przedstawicielom Francji i Wielkiej Brytanii swoje odkrycia dotyczące Enigmy.",
"Use the arrows to set the three windows to P Y R, then send PYRY one letter at a time.":"Strzałkami ustaw w okienkach P Y R. Następnie nadaj PYRY, litera po literze.",
"The windows now show the end of the message. The recipient needs the original P Y R setting.":"Okienka pokazują teraz stan końcowy. Odbiorca potrzebuje początkowego ustawienia P Y R.",
"Receive a message":"Odbierz wiadomość",
"At Bletchley Park, British teams built on pre-war Polish work. Here you can try the job of a recipient who already has the settings.":"W Bletchley Park brytyjskie zespoły kontynuowały przedwojenne prace Polaków. Wciel się w rolę odbiorcy, który zna ustawienia maszyny.",
"The sender used B L E. The machine is ready. Press the highlighted keys to read the message.":"Nadawca użył ustawienia B L E. Maszyna jest gotowa. Naciskaj podświetlone klawisze, aby odczytać wiadomość.",
"RADIO! With identical starting settings, the same machine reverses the transformation.":"RADIO! Przy identycznych ustawieniach początkowych ta sama maszyna odwraca przekształcenie.",
"Set the windows to P Y R.":"Ustaw okienka na P Y R.","Press":"Naciśnij","All three missions complete":"Wszystkie trzy misje ukończone",
"Continue to the lab":"Przejdź do laboratorium","Previous":"Wstecz","Next":"Dalej","Historical sources":"Źródła historyczne",
"Rings AAA · No cables":"Pierścienie AAA · Bez kabli","Current lamp":"Zapalona lampka"
};
Object.assign(locales.pl,exhibitCopy);
Object.assign(locales.pl,{
"Timeline":"Oś czasu","Play":"Odtwórz","Pause":"Pauza","Replay":"Powtórz","Previous stage":"Poprzedni etap","Next stage":"Następny etap","Download offline museum":"Pobierz muzeum offline","New visit in {n} s":"Nowa wizyta za {n} s","Keep going":"Kontynuuj","Automatic reset after 2 minutes of inactivity":"Automatyczny reset po 2 minutach bezczynności","Offline exhibition":"Wystawa offline"
});
Object.assign(locales.pl,{
"Secret Messages":"Tajne depesze","Polish biographies":"Sylwetki polskich kryptologów","Laboratory":"Laboratorium",
"For historical play only. Never send sensitive information.":"Symulacja edukacyjna. Nie wysyłaj poufnych informacji.",
"Write":"Nadaj","Receive":"Odbierz","Format":"Format","Modern · exact text":"Współczesny · pełny tekst","Classic · A–Z":"Klasyczny · A–Z",
"Machine settings":"Ustawienia maszyny","Generate key":"Losuj klucz","Starting positions":"Pozycje początkowe",
"Clear everything":"Wyczyść wszystko","Radiogram":"Depesza radiowa","Send the telegram":"Wyślij depeszę",
"The link and QR carry only the format and ciphertext. Send the settings separately.":"Link i kod QR zawierają tylko format i szyfrogram. Ustawienia wyślij osobno.",
"Copy ciphertext":"Kopiuj szyfrogram","Copy link":"Kopiuj link","Share link":"Udostępnij link","Scan to receive":"Zeskanuj, aby odebrać",
"Open the link on a second device and enter the starting settings.":"Otwórz link na drugim urządzeniu i wpisz ustawienia początkowe.",
"Save QR":"Zapisz kod QR","QR unavailable. Copy the link instead.":"Kod QR niedostępny. Skopiuj link.",
"Incoming telegram":"Odbiór depeszy","New telegram":"Nowa depesza","Your message":"Twoja wiadomość",
"Decrypt message":"Odszyfruj wiadomość","Encrypt message":"Zaszyfruj wiadomość",
"Enter the sender’s settings, including the initial windows. Leave the plugboard blank if unused.":"Wpisz ustawienia nadawcy, w tym początkowe litery w okienkach. Jeśli nie było przewodów, zostaw łącznicę pustą.",
"Use the random settings below or enter your own. Keep a separate note of all four fields.":"Skorzystaj z wylosowanych ustawień lub wpisz własne. Zapisz osobno wszystkie cztery pola.",
"Modern encoding preserves spaces, accents and numbers. Up to 400 UTF-8 bytes.":"Współczesny zapis zachowuje spacje, polskie znaki i liczby. Limit wynosi 400 bajtów UTF-8.",
"Classic mode keeps letters only, without accents or spaces. Up to 800 letters. It cannot detect a wrong key.":"Tryb klasyczny zachowuje tylko litery bez spacji i znaków diakrytycznych. Limit to 800 liter. Ten tryb nie rozpoznaje błędnego klucza.",
"Message too long":"Wiadomość jest za długa","Enter a message":"Wpisz wiadomość","Check the format, ciphertext and settings.":"Sprawdź format, szyfrogram i ustawienia.",
"Invalid telegram link":"Nieprawidłowy link do depeszy","Copied":"Skopiowano","Copy the selected text manually.":"Skopiuj zaznaczony tekst ręcznie.",
"Decoded text":"Odczytany tekst","New key ready":"Nowy klucz jest gotowy","Please select the same format as the sender.":"Wybierz taki sam format jak nadawca."
});
